// Browser-facing procedural fleet facade. The roster registry remains eager:
// the shared ordered registration (fleetRegistration.ts) registers every spec
// and runs the registration passes before anything else here evaluates.
// Authored visual families and canonical packs that do not participate in the
// opening vehicle are registered only when a concrete tank id requests them.
import './fleetRegistration.ts';
import {
  configureTankFactory,
  createTank as createTankCore,
  createTankSteps as createTankCoreSteps,
  registerCanonicalBuilders,
  registerProfiledBuilders,
  type DecorPlanner,
  type TankBuildStep,
} from './tankFactoryCore.ts';
import { FLEET_GROUP_BY_ID, type FleetGroup } from './fleetManifest.ts';
import {
  ensureAllVehicleMarkingSeatGroups,
  ensureVehicleMarkingSeats,
  ensureVehicleMarkingSeatsForIds,
  isVehicleMarkingSeatsReady,
} from './vehicleMarkingSeatLoader.ts';
import { ensureAllInteriorFills, ensureInteriorFills } from './interiorFills.ts';
import {
  ensureAllCombatAnatomyGroups,
  ensureCombatAnatomyCalibration,
  ensureCombatAnatomyCalibrations,
  isCombatAnatomyCalibrationReady,
} from './combatAnatomyCalibrationLoader.ts';
import { finalizeCombatAnatomy } from './combatAnatomy.ts';
import { SAVED_TANK_IDS, TANK_SPECS } from './specs.ts';
import {
  createProfileBuilders,
  type ProfileBuildFunctions,
  type VehicleProfileRecord,
} from './profileBuilderAdapter.ts';
import type { RuntimeValue } from '../runtimeTypes.ts';

type GroupLoader = () => Promise<object | void>;
type TankVisual = ReturnType<typeof createTankCore>;

export interface CreateTankOptions {
  camo?: string;
  camoPattern?: string | null;
  camoSeed?: number;
  batchStatic?: boolean;
  battleDetailLod?: boolean;
  decor?: boolean;
  /** stage 2b: where a stepped build's decoration plans (offThreadDecorPlanner); its driver awaits the yielded waits */
  decorPlanner?: DecorPlanner;
  deferStaticBatch?: boolean;
  geometryQuality?: 'high' | 'low';
  geometryReceipt?: boolean;
  eraVisualBindingReceipt?: boolean;
  materialMode?: 'rendered' | 'geometry-only';
  proceduralOnly?: boolean;
  quality?: 'high' | 'ai' | 'low' | 'preview';
  staticPreview?: boolean;
  staticDrawMerge?: 'off' | 'identity' | 'translations' | 'dual';
}

/** (perf-252, from rosterState) The geometry tier of a BATTLE build — the battle roster's and the multiplayer seats'
 * (battlePresentation seatVisualOptions); the Garage and the Studio use their own builders: the player's own tank at
 * full geometry on a desktop, every other tank and every phone build at low. */
export function battleGeometryQuality(playerActor: boolean, deviceTier: string): NonNullable<CreateTankOptions['geometryQuality']> {
  return !playerActor || deviceTier === 'mobile' ? 'low' : 'high';
}

/**
 * The P21 static merge a BATTLE build takes (the battle roster's builds and the multiplayer seats'; never the Garage,
 * Gallery or hero builds): 'dual' for every vehicle (coordinator rulings 2026-10-24, perf-250/254): the identity build
 * exactly, plus far copies of its same-key parts, drawn only past ~30 m of screen-equivalent distance (tankFactoryCore
 * FAR_MERGE_ENTER_M). The player's own hull, a spectated or ridden one, a killcam subject and anything the camera comes
 * near draw byte-for-byte as the identity build; at range the copies fold the roof stations, gun rigs and loader guns
 * (a SEPv3 bot 112 -> 50 draws, a Leopard 2A7V 100 -> 65; the CPU render pairs at 50 m moved at most 12 px).
 * `?staticmerge=` (off | identity | translations | dual) still selects one mode for every build, for the probes'
 * same-build pairs.
 */
export function battleStaticDrawMerge(_specId: string): NonNullable<CreateTankOptions['staticDrawMerge']> {
  const requested = typeof location !== 'undefined' ? new URLSearchParams(location.search).get('staticmerge') : null;
  if (requested === 'off' || requested === 'identity' || requested === 'translations' || requested === 'dual') return requested;
  return 'dual';
}

let profileKit: ProfileBuildFunctions | null = null;
let factoryReady = false;
let factoryReadyPromise: Promise<void> | null = null;

function ensureFactoryReady(): Promise<void> {
  if (factoryReady) return Promise.resolve();
  if (!factoryReadyPromise) {
    factoryReadyPromise = import('./profiles/kit.ts').then((kit) => {
      configureTankFactory({
        canonicalBuilderPacks: [],
        profiledBuilders: {},
        fittings: kit.FITTINGS,
      });
      profileKit = kit;
      factoryReady = true;
    }).catch((error) => {
      factoryReadyPromise = null;
      throw error;
    });
  }
  return factoryReadyPromise;
}

function registerProfiles(profiles: VehicleProfileRecord): void {
  if (!profileKit) throw new Error('Profile kit is not loaded');
  registerProfiledBuilders(createProfileBuilders(profiles, profileKit));
}

const GROUP_LOADERS: Readonly<Partial<Record<FleetGroup, GroupLoader>>> = {
  patton: () => import('./profiles/patton.ts').then((mod) => registerProfiles(mod.PATTON_PROFILES)),
};
const groupPromises = new Map<FleetGroup, Promise<void>>();
const readyGroups = new Set<FleetGroup>();
const tankSpecs = TANK_SPECS;

function ensureGroup(group: FleetGroup | undefined): Promise<void> {
  if (!group || readyGroups.has(group)) return ensureFactoryReady();
  const load = GROUP_LOADERS[group];
  if (!load) return Promise.reject(new Error(`Unsupported playtest vehicle group: ${group}`));
  let pending = groupPromises.get(group);
  if (!pending) {
    pending = ensureFactoryReady().then(load).then(() => {
      readyGroups.add(group);
    }).catch((error) => {
      groupPromises.delete(group);
      throw error;
    });
    groupPromises.set(group, pending);
  }
  return pending;
}

export function ensureTankBuilder(specId: string): Promise<void> {
  return Promise.all([
    ensureGroup(FLEET_GROUP_BY_ID[specId]),
    ensureVehicleMarkingSeats(specId),
    ensureCombatAnatomyCalibration(specId),
    ensureInteriorFills([specId]),
  ]).then(() => {
    finalizeCombatAnatomy(tankSpecs[specId]);
  });
}

let ridingPartsPrebuildAsked = false;

export function ensureTankBuilders(specIds: readonly string[]): Promise<void> {
  const groups = new Set<FleetGroup>();
  for (const id of specIds || []) {
    const group = FLEET_GROUP_BY_ID[id];
    if (group) groups.add(group);
  }
  return Promise.all([
    ...[...groups].map(ensureGroup),
    ensureVehicleMarkingSeatsForIds(specIds),
    ensureCombatAnatomyCalibrations(specIds),
    ensureInteriorFills(specIds),
  ]).then(() => {
    for (const id of specIds || []) finalizeCombatAnatomy(tankSpecs[id]);
    // the first ask for builders ahead of their builds starts the riding stations' off-thread prebuild, these tanks
    // first (UI-LOCKDOWN E): every such ask comes after the Garage's first tank, and its chunk loads only here
    if (!ridingPartsPrebuildAsked && typeof Worker === 'function') {
      ridingPartsPrebuildAsked = true;
      void import('./ridingPartsPrebuild.ts').then(({ startRidingPartsPrebuild }) => startRidingPartsPrebuild(specIds), () => {});
    }
  });
}

export function ensureFullFleet(): Promise<void> {
  return Promise.all([
    ...(Object.keys(GROUP_LOADERS) as FleetGroup[]).map(ensureGroup),
    ensureAllVehicleMarkingSeatGroups(),
    ensureAllCombatAnatomyGroups(),
    ensureAllInteriorFills(),
  ]).then(() => {
    for (const id of SAVED_TANK_IDS) finalizeCombatAnatomy(tankSpecs[id]);
  });
}

export function isTankBuilderReady(specId: string): boolean {
  const group = FLEET_GROUP_BY_ID[specId];
  return factoryReady
    && (!group || readyGroups.has(group))
    && isVehicleMarkingSeatsReady(specId)
    && isCombatAnatomyCalibrationReady(specId);
}

export function createTank(
  specId: string,
  engineCtx: RuntimeValue,
  opts: CreateTankOptions = {},
): TankVisual {
  if (!isTankBuilderReady(specId)) {
    throw new Error(`Tank builder '${specId}' is not loaded; await ensureTankBuilder('${specId}')`);
  }
  return createTankCore(specId, engineCtx, opts);
}

/** Demand-ready private construction; callers must close abandoned iterators. */
export function createTankSteps(
  specId: string,
  engineCtx: RuntimeValue,
  opts: CreateTankOptions = {},
): Generator<TankBuildStep, TankVisual, void> {
  if (!isTankBuilderReady(specId)) {
    throw new Error(`Tank builder '${specId}' is not loaded; await ensureTankBuilder('${specId}')`);
  }
  return createTankCoreSteps(specId, engineCtx, opts);
}

/**
 * Stage 2b pass 1 (UI-LOCKDOWN E): the decor worker's planner, for a stepped build whose driver awaits the waits it
 * yields (the Garage pedestal, the battle streamer); null where no Worker runs (the Node tools). Asking for it starts the
 * client and the worker, so they load while the core builds ahead of its decoration; a failed load or worker falls
 * back to the in-line pass for that tank.
 */
export function offThreadDecorPlanner(): DecorPlanner | null {
  if (typeof Worker !== 'function') return null;
  const client = import('./decorPlanClient.ts');
  client.then(({ startDecorWorker }) => startDecorWorker(), () => {});
  return (args) => client.then(({ planDecoration }) => planDecoration(args));
}

export { KIT } from './tankFactoryCore.ts';
