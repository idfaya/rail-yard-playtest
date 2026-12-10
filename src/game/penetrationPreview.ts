import { Euler, Quaternion, Vector3 } from 'three';
import { blastTargets, tankPoseFromState, type ArmorModel, type ArmorPoseState } from '../sim/armor.ts';
import type { HitEvent } from '../sim/damage.ts';

type Point = readonly [number, number, number];

export interface PenetrationPreview {
  readonly entry: Point;
  readonly direction: Point;
  readonly turretYaw: number;
  readonly gunPitch: number;
  readonly markers: readonly {
    name: string;
    kind: 'module' | 'crew';
    point: Point;
    state: 'intact' | 'damaged' | 'disabled';
  }[];
}

const internalModules = new Set(['ammoRack', 'engine', 'transmission', 'fuelTank', 'gun']);

export function capturePenetrationPreview(
  event: HitEvent,
  state: ArmorPoseState,
  armor: ArmorModel,
): PenetrationPreview | null {
  if ((event.kind !== 'pen' && event.kind !== 'he_pen') || !event.localPos || !event.localDir) return null;

  const inverse = new Quaternion().setFromEuler(
    new Euler(-state.visualPitch, state.yaw, state.visualRoll, 'YXZ'),
  ).invert();
  const entry = new Vector3().fromArray(event.localPos);
  const direction = new Vector3().fromArray(event.localDir);
  const delta = new Vector3();
  const damage = new Map(event.modulesHit.map(hit => [hit.module as string, hit.newState]));
  const damagedRacks = new Map(event.modulesHit.filter(hit => hit.ammoRackIndex !== undefined)
    .map(hit => [hit.ammoRackIndex, hit.newState]));
  const casualties = new Set(event.crewHit);
  const markers = new Map<string, { marker: PenetrationPreview['markers'][number]; distance: number }>();
  for (const target of blastTargets(tankPoseFromState(state), armor)) {
    const indexedRack = target.ammoRackIndex !== undefined && damagedRacks.size > 0;
    const status = target.kind === 'module'
      ? indexedRack ? damagedRacks.get(target.ammoRackIndex) : damage.get(target.name)
      : casualties.has(target.name) ? 'red'
      : event.crewWounded?.includes(target.name) ? 'yellow' : undefined;
    if (target.kind === 'module' && !status && !internalModules.has(target.name)) continue;
    const point = target.point.sub(state.pos).applyQuaternion(inverse);
    delta.copy(point).sub(entry);
    const along = Math.max(0, delta.dot(direction));
    const distance = delta.addScaledVector(direction, -along).lengthSq();
    const key = indexedRack ? `ammoRack:${target.ammoRackIndex}` : `${target.kind}:${target.name}`;
    if ((markers.get(key)?.distance ?? Infinity) <= distance) continue;

    markers.set(key, {
      distance,
      marker: {
        name: target.name, kind: target.kind, point: point.toArray(),
        state: status === 'red' ? 'disabled'
          : status === 'yellow' ? 'damaged' : 'intact',
      },
    });
  }
  return {
    entry: event.localPos, direction: event.localDir,
    turretYaw: state.turretYaw, gunPitch: state.gunPitch,
    markers: [...markers.values()].map(({ marker }) => marker),
  };
}
