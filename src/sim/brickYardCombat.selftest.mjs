import assert from 'node:assert/strict';
import { Vector3 } from 'three';
import { createMatchModeController } from './matchModes.ts';
import { applyRulesetToCombat, brickYardRuleset, rulesetUnlimitedFor } from './matchRuleset.ts';
import { createCombatState, resolveHeBurst, resolveShellHit, startPostShotReload, tickFire, tickModuleRepairs } from './damage.ts';
import { consumeAmmunition, replenishAmmunition, roundsInAmmoRack } from './ammunition.ts';
import { tankPoseFromState, traceTank } from './armor.ts';
import { brickYardCombatSpec } from './brickYardCombatSpec.ts';
import { YARD_ROADBLOCK, planYardRoute } from './brickYardLayout.ts';
import { ensureAuthorityFleet } from '../vehicles/authorityFleet.ts';
import { getSpec } from '../vehicles/specs.ts';
import { createShell } from './ballistics.ts';
import { capturePenetrationPreview } from '../game/penetrationPreview.ts';
import { penetrationCameraOffset } from '../ui/penetrationCutaway.ts';

const ruleset = brickYardRuleset();
const { yardDefense: yard } = ruleset;

function battle() {
  const tank = (id, team) => ({
    id, team, bot: team === 'enemy',
    state: { pos: new Vector3(), yaw: 0, speed: 0 },
    combat: { hp: 1, maxHp: 1, destroyed: false, ammo: [1], ammoCapacity: [1] },
  });
  const player = tank('player', 'player');
  const enemies = Array.from({ length: ruleset.enemies }, (_, slot) => tank('enemy:' + slot, 'enemy'));
  const mode = createMatchModeController({
    mode: ruleset.mode, ruleset, entities: [player, ...enemies],
    revive(entity, spawn) {
      entity.state.pos.set(spawn.x, 0, spawn.z);
      entity.combat = { hp: 1000, maxHp: 1000, destroyed: false, ammo: [1], ammoCapacity: [1] };
    },
  });
  return { player, enemies, mode };
}

const { player, enemies, mode } = battle();
const status = mode.state.horde;
assert.equal(status.total, 20);
assert.equal(status.remaining, 20);
assert.equal(status.alive, 2);
assert.equal(status.queued, 18);
assert.equal(status.yardLives, 3);
assert.equal(mode.yardShielded(player.id, yard.spawnShieldS - .01), true);
assert.equal(mode.yardShielded(player.id, yard.spawnShieldS), false);

let kills = 0;
let time = 4;
const spawned = new Set();
const spawnedRoles = new Set();
for (; kills < 20 && time < 160; time += 5) {
  for (const enemy of enemies.filter(e => e.modeActive && !e.combat.destroyed)) {
    spawned.add(enemy.modeSpeedMultiplier);
    spawnedRoles.add(enemy.yardEnemyRole);
    enemy.combat.hp = 0;
    enemy.combat.destroyed = true;
    kills++;
  }
  const result = mode.step(1 / 60, time);
  assert.equal(status.remaining, 20 - kills);
  assert.ok(status.alive <= 3);
  if (result) assert.equal(result.result, 'alpha');
}
assert.equal(kills, 20);
assert.deepEqual([...spawnedRoles].sort(), ['guard', 'gunner', 'patrol', 'runner']);
assert.deepEqual([...spawned].sort((a, b) => a - b), [.70, .78, .88, 1.45]);
assert.equal(mode.step(1 / 60, time).result, 'alpha');

const roadblock = battle();
let encounterAt = 0;
let guard;
for (; encounterAt < 40 && !guard; encounterAt++) {
  for (const enemy of roadblock.enemies.filter(e => e.modeActive && !e.combat.destroyed)) {
    enemy.combat.hp = 0;
    enemy.combat.destroyed = true;
  }
  roadblock.mode.step(1 / 60, encounterAt);
  guard = roadblock.enemies.find(enemy => enemy.modeActive && enemy.yardEncounter === 'roadblock');
}
assert.ok(guard);
assert.equal(roadblock.mode.state.horde.queued, 15, 'the roadblock is the fifth arrival');
assert.deepEqual([guard.state.pos.x, guard.state.pos.z], [YARD_ROADBLOCK.guardArrival.x, YARD_ROADBLOCK.guardArrival.z]);
assert.deepEqual(roadblock.mode.botTarget(guard), { ...YARD_ROADBLOCK.guardPost, mission: 'assault' });
roadblock.mode.recordYardShot('other-tank');
roadblock.mode.step(1 / 60, encounterAt + 5);
assert.equal(roadblock.mode.state.horde.queued, 15, 'another shot does not release the flank');
roadblock.mode.recordYardShot(guard.id);
roadblock.mode.step(1 / 60, encounterAt + 5 + yard.roadblock.flankerDelayS - 0.1);
assert.equal(roadblock.mode.state.horde.queued, 15);
roadblock.mode.step(1 / 60, encounterAt + 5 + yard.roadblock.flankerDelayS);
const flanker = roadblock.enemies.find(enemy => enemy.modeActive && enemy.yardEncounter === 'flanker');
assert.ok(flanker);
assert.deepEqual([flanker.state.pos.x, flanker.state.pos.z], [YARD_ROADBLOCK.flankerArrival.x, YARD_ROADBLOCK.flankerArrival.z]);
assert.deepEqual(roadblock.mode.botTarget(flanker), { ...YARD_ROADBLOCK.flankerCorner, mission: 'assault' });
flanker.state.pos.set(YARD_ROADBLOCK.flankerCorner.x, 0, YARD_ROADBLOCK.flankerCorner.z);
assert.equal(roadblock.mode.botTarget(flanker).mission, 'hunt');
assert.equal(flanker.yardFlankEntered, true);
for (const [start, goal] of [
  [YARD_ROADBLOCK.guardArrival, YARD_ROADBLOCK.guardPost],
  [YARD_ROADBLOCK.flankerArrival, YARD_ROADBLOCK.flankerCorner],
]) {
  assert.deepEqual(planYardRoute(start, goal, () => false).at(-1), [goal.x, goal.z]);
}

const supplies = battle();
const shownRoles = new Set();
let ammoCollected = false;
let armorCollected = false;
for (let now = 5; now <= 95 && !armorCollected; now += 5) {
  for (const enemy of supplies.enemies.filter(e => e.modeActive && !e.combat.destroyed)) {
    shownRoles.add(enemy.yardEnemyRole);
    enemy.combat.hp = 0;
    enemy.combat.destroyed = true;
  }
  supplies.mode.step(1 / 60, now);
  for (const pickup of supplies.mode.state.pickups.filter(p => p.active)) {
    supplies.player.state.pos.set(pickup.x, 0, pickup.z);
    if (pickup.kind === 'ammo') {
      supplies.player.combat.ammo = [0, 15, 12];
      supplies.player.combat.ammoCapacity = [24, 16, 12];
      supplies.mode.step(1 / 60, now + .1);
      assert.deepEqual(supplies.player.combat.ammo, [3, 16, 12]);
      ammoCollected = true;
    } else if (pickup.kind === 'fortify') {
      supplies.mode.step(1 / 60, now + .2);
      const deadline = supplies.mode.state.horde.yardFortifiedUntilS;
      assert.equal(deadline, now + .2 + yard.headquartersFortifyS);
      supplies.mode.recordYardImpact(deadline - .1);
      assert.equal(supplies.mode.state.horde.yardBaseLost, undefined);
      supplies.mode.recordYardImpact(deadline);
      assert.equal(supplies.mode.state.horde.yardBaseLost, true);
      armorCollected = true;
    }
    assert.equal(pickup.active, false);
  }
  supplies.player.state.pos.set(0, 0, -72);
}
assert.equal(ammoCollected, true);
assert.equal(armorCollected, true);
assert.equal(new Set(yard.enemies.map(e => e.role)).size, 4);
assert.ok(shownRoles.size >= 2);

const defense = battle();
assert.equal(ruleset.respawnS, 8);
for (let lost = 1; lost <= 3; lost++) {
  const now = lost * 12;
  defense.player.combat.destroyed = true;
  defense.player.combat.hp = 0;
  const result = defense.mode.step(1 / 60, now);
  assert.equal(defense.mode.state.horde.yardLives, 3 - lost);
  if (lost === 3) {
    assert.equal(result.result, 'bravo');
  } else {
    assert.equal(result, null);
    const respawnAtS = now + 8;
    assert.equal(defense.mode.state.horde.yardRespawnAtS, respawnAtS);
    defense.mode.step(1 / 60, respawnAtS - 1 / 60);
    assert.equal(defense.player.combat.destroyed, true);
    defense.mode.step(1 / 60, respawnAtS);
    assert.equal(defense.player.combat.destroyed, false);
    assert.equal(defense.mode.state.horde.yardRespawnAtS, undefined);
    assert.equal(defense.mode.yardShielded(defense.player.id, respawnAtS), true);
  }
}

const hq = battle();
hq.mode.recordYardImpact();
assert.equal(hq.mode.state.horde.yardBaseLost, true);
assert.equal(hq.mode.step(1 / 60, 4).result, 'bravo');


const round = { type: 'AP', name: 'Test round', caliberMm: 100, velocityMps: 900,
  pen100Mm: 200, pen1000Mm: 200, dmg: 450, moduleDmg: 300, count: 2 };
const spec = { hp: 1200, gun: { reloadS: 7, shells: [round] }, armor: { turretPivot: [0, 0, 0] } };
const makeTarget = (targetSpec = spec) => {
  const combat = createCombatState(targetSpec);
  applyRulesetToCombat(combat, targetSpec.gun.shells, ruleset);
  const state = { pos: new Vector3(), yaw: 0, visualPitch: 0, visualRoll: 0, turretYaw: 0, gunPitch: 0 };
  return { id: 'target', combat, spec: targetSpec, state };
};
function impact(target, thicknessMm, component, moduleDmg = round.moduleDmg, type = round.type) {
  const shot = createShell({ ...round, moduleDmg, type }, 'player', true, new Vector3(0, 1, -5), new Vector3(0, 0, 1), 1);
  shot.pos.set(0, 1, 1);
  const plate = { kind: 'main', name: 'test_plate', physicalMm: thicknessMm, keMm: thicknessMm, ceMm: thicknessMm };
  const hits = [{ kind: 'plate', point: new Vector3(0, 1, -1), normal: new Vector3(0, 0, -1), impactAngleDeg: 0, t: 2 / 3, plate }];
  for (const [index, contact] of (Array.isArray(component) ? component : component ? [component] : []).entries()) {
    hits.push({ point: new Vector3(0, 1, -.5 + index * .1), t: .75 + index * .015,
      ...(typeof contact === 'string' ? { kind: 'module', module: contact } : { kind: 'crew', ...contact }),
    });
  }
  return resolveShellHit(shot, target, hits, () => .5);
}

const protectedRack = makeTarget();
assert.equal(impact(protectedRack, 350, 'ammoRack').kind, 'nonpen');
assert.equal(protectedRack.combat.modules.ammoRack.state, 'ok');
assert.equal(protectedRack.combat.destroyed, false);

const emptyPenetration = makeTarget();
assert.equal(impact(emptyPenetration, 35).kind, 'pen');
assert.equal(emptyPenetration.combat.hp, spec.hp);

const tracked = makeTarget();
assert.equal(impact(tracked, 35, 'trackL').destroyed, false);
assert.equal(tracked.combat.modules.trackL.state, 'red');
assert.equal(tracked.combat.hp, spec.hp);
assert.deepEqual(tickModuleRepairs(tracked.combat, yard.fieldRepairS - 1), []);
assert.deepEqual(tickModuleRepairs(tracked.combat, 1), ['trackL']);
assert.equal(tracked.combat.modules.trackL.state, 'yellow');
assert.equal(tracked.combat.hp, spec.hp);

const stranded = makeTarget();
assert.equal(impact(stranded, 35, 'engine').destroyed, false);
assert.equal(stranded.combat.modules.engine.state, 'red');
assert.equal(stranded.combat.modules.gun.state, 'ok');
assert.equal(impact(stranded, 35, 'gun').destroyed, false);
assert.equal(stranded.combat.modules.gun.state, 'red');
assert.equal(stranded.combat.hp, spec.hp);
assert.deepEqual(Object.values(stranded.combat.crew), [true, true, true, true]);
assert.ok(tickModuleRepairs(stranded.combat, yard.fieldRepairS).includes('gun'));
assert.equal(stranded.combat.modules.engine.state, 'yellow');
assert.equal(stranded.combat.modules.gun.state, 'yellow');

const crewTarget = makeTarget();
const driver = { crew: 'driver' };
const fullCrewHp = yard.crewHitPoints;
assert.equal(impact(crewTarget, 350, driver, fullCrewHp).kind, 'nonpen');
assert.equal(crewTarget.combat.crewHealth.driver.hp, fullCrewHp);
const wound = impact(crewTarget, 35, driver, fullCrewHp / 2);
assert.deepEqual(wound.crewWounded, ['driver']);
assert.deepEqual(wound.crewHit, []);
assert.equal(crewTarget.combat.crew.driver, true);
assert.equal(crewTarget.combat.crewHealth.driver.hp, fullCrewHp / 2);
assert.equal(crewTarget.combat.crewHealth.gunner.hp, fullCrewHp);
assert.equal(crewTarget.combat.hp, spec.hp);

const crewPreview = capturePenetrationPreview(wound, crewTarget.state, {
  turretPivot: [0, 0, 0],
  crew: [{ crew: 'driver', min: [-.5, .5, -.6], max: [.5, 1.5, 0] }],
});
assert.equal(crewPreview.markers.find(marker => marker.name === 'driver')?.state, 'damaged');

const knockedOut = impact(crewTarget, 35, driver, fullCrewHp / 2);
assert.deepEqual(knockedOut.crewHit, ['driver']);
assert.equal(knockedOut.destroyed, false);
assert.equal(crewTarget.combat.crewHealth.driver.hp, 0);
assert.equal(crewTarget.combat.crew.driver, false);
assert.equal(impact(crewTarget, 35, { crew: 'gunner' }).destroyed, false);
assert.equal(impact(crewTarget, 35, { crew: 'loader' }).destroyed, true);
assert.equal(crewTarget.combat.crewHealth.commander.hp, fullCrewHp);
assert.equal(makeTarget().combat.crewHealth.driver.hp, fullCrewHp);

for (const type of ['APFSDS', 'HEAT']) {
  const cleanHit = makeTarget();
  const event = impact(cleanHit, 35, driver, 105, type);
  assert.deepEqual(event.crewHit, ['driver']);
  assert.equal(cleanHit.combat.crewHealth.driver.hp, 0);
  assert.equal(cleanHit.combat.crewHealth.gunner.hp, fullCrewHp);
  assert.equal(event.destroyed, false);
}

const marginalPen = makeTarget();
const marginalImpact = impact(marginalPen, 190, driver, 105, 'APFSDS');
assert.equal(marginalImpact.kind, 'pen');
assert.deepEqual(marginalImpact.crewWounded, ['driver']);
assert.ok(marginalPen.combat.crewHealth.driver.hp > fullCrewHp / 2);

function fragmentTarget(shielded = false) {
  const target = makeTarget();
  target.spec = { ...spec, armor: {
    ...spec.armor,
    crew: [
      { crew: 'driver', min: [.08, .95, -.05], max: [.18, 1.05, .05] },
      { crew: 'gunner', min: [.49, .95, -.05], max: [.59, 1.05, .05] },
    ],
    modules: shielded
      ? [{ module: 'engine', min: [.04, .9, -.58], max: [.11, 1.1, -.42] }]
      : [],
  }};
  return target;
}

const fragmentPen = fragmentTarget();
const fragmentImpact = impact(fragmentPen, 35, null, round.moduleDmg);
assert.equal(fragmentImpact.kind, 'pen');
assert.deepEqual(fragmentImpact.crewWounded, ['driver', 'gunner']);

const jetPen = fragmentTarget();
const jetImpact = impact(jetPen, 35, null, round.moduleDmg, 'HEAT');
assert.deepEqual(jetImpact.crewWounded, ['driver']);
assert.ok(jetPen.combat.crewHealth.driver.hp > fragmentPen.combat.crewHealth.driver.hp);

const screenedCrew = fragmentTarget(true);
const screenedImpact = impact(screenedCrew, 35, null, round.moduleDmg);
assert.deepEqual(screenedImpact.crewWounded, ['gunner']);
assert.equal(screenedCrew.combat.crewHealth.driver.hp, fullCrewHp);

function blastImpact(thicknessMm, module, type = 'HE') {
  const target = makeTarget();
  target.spec = { ...spec, armor: { ...spec.armor, crew: [
    { crew: 'driver', min: [.25, .95, -.7], max: [.35, 1.05, -.6] },
    { crew: 'gunner', min: [-.35, .95, -.7], max: [-.25, 1.05, -.6] },
    { crew: 'loader', turretLocal: true, min: [.25, .95, -.7], max: [.35, 1.05, -.6] },
  ] } };
  const shot = createShell({ ...round, type }, 'player', true,
    new Vector3(0, 1, -5), new Vector3(0, 0, 1), 1);
  shot.pos.set(0, 1, 1);
  const point = new Vector3(0, 1, -1);
  const plate = { kind: 'main', name: 'blast_plate', physicalMm: thicknessMm, keMm: thicknessMm, ceMm: thicknessMm };
  const hits = [{ kind: 'plate', point, normal: new Vector3(0, 0, -1), impactAngleDeg: 0,
    t: 2 / 3, plate, impactFrame: 'hull' }];
  if (module) hits.push({ kind: 'module', point: new Vector3(0, 1, -.5), t: .75, module, impactFrame: 'hull' });
  const [event] = resolveHeBurst(shot, point, [target], target, hits, () => .5);
  return { event, combat: target.combat };
}

const pressurized = blastImpact(35, 'transmission');
assert.equal(pressurized.event.kind, 'he_pen');
assert.deepEqual(pressurized.event.crewOverpressure, ['driver', 'gunner']);
assert.deepEqual(pressurized.event.crewHit, ['driver', 'gunner']);
assert.equal(pressurized.combat.crewHealth.loader.hp, fullCrewHp);
assert.equal(pressurized.combat.destroyed, false);

const intactArmor = blastImpact(350, 'transmission');
assert.equal(intactArmor.event.kind, 'he_splash');
assert.equal(intactArmor.event.crewOverpressure, undefined);
assert.equal(intactArmor.combat.crewHealth.driver.hp, fullCrewHp);
assert.equal(blastImpact(35, 'gun').event.crewOverpressure, undefined);
assert.equal(blastImpact(35, 'transmission', 'HESH').event.crewOverpressure, undefined);

await ensureAuthorityFleet(['m48a5_patton']);
const fleetPatton = getSpec('m48a5_patton');
const yardPatton = brickYardCombatSpec(fleetPatton, yard);
assert.deepEqual(yardPatton.gun.shells.map(shell => shell.pen100Mm), [336, 400, 45]);
const yardSabot = yardPatton.gun.shells[0];
assert.deepEqual([yardSabot.name, yardSabot.pen1000Mm, yardSabot.pen2000Mm], ['DM23 APFSDS', 323, 307]);
assert.equal(yardSabot.velocityMps, fleetPatton.gun.shells[0].velocityMps);
assert.deepEqual(fleetPatton.gun.shells.map(shell => shell.pen100Mm), [580, 520, 45]);
assert.deepEqual(yardPatton.armor.gunBarrel, fleetPatton.armor.gunBarrel);

const centerPose = tankPoseFromState(makeTarget().state);
function frontTrace(tank, height) {
  return traceTank(new Vector3(0, height, 20), new Vector3(0, height, -20),
    centerPose, tank.armor);
}
for (const [height, name, oldKe, newKe] of [
  [1.25, 'lower_front', 70, 94],
  [1.45, 'upper_glacis', 70, 103],
  [2.1, 'mantlet', 120, 143],
]) {
  const oldFace = frontTrace(fleetPatton, height).find(hit => hit.kind === 'plate');
  const newFace = frontTrace(yardPatton, height).find(hit => hit.kind === 'plate');
  assert.equal(oldFace.plate.name, name);
  assert.equal(newFace.plate.name, name);
  assert.equal(oldFace.plate.keMm, oldKe);
  assert.equal(newFace.plate.keMm, newKe);
  assert.deepEqual(newFace.point.toArray(), oldFace.point.toArray());
  assert.equal(newFace.impactAngleDeg, oldFace.impactAngleDeg);
}
function frontHeatHit(tank) {
  const target = makeTarget(tank);
  const shell = createShell(tank.gun.shells[1], 'player', true,
    new Vector3(0, 1.45, 20), new Vector3(0, 0, -1), 1);
  shell.pos.set(0, 1.45, -20);
  return resolveShellHit(shell, target, frontTrace(tank, 1.45), () => .1);
}
assert.equal(frontHeatHit(fleetPatton).kind, 'pen');
assert.equal(frontHeatHit(yardPatton).kind, 'nonpen');
const guardPatton = brickYardCombatSpec(fleetPatton, yard, true);
assert.equal(frontTrace(guardPatton, 1.25).find(hit => hit.kind === 'plate').plate.keMm, 94);
assert.equal(frontTrace(guardPatton, 2.1).find(hit => hit.kind === 'plate').plate.keMm, yard.roadblock.armor.mantlet[0]);
assert.equal(frontTrace(yardPatton, 2.1).find(hit => hit.kind === 'plate').plate.keMm, 143);


const rack = makeTarget();
const lethal = impact(rack, 35, 'ammoRack', 25);
assert.equal(lethal.ammoRacked, true);
assert.equal(lethal.destroyed, true);
assert.equal(rack.combat.hp, 0);

const rackSpec = {
  ...spec,
  gun: { ...spec.gun, shells: [{ ...round, count: 10 }] },
  armor: { ...spec.armor, modules: [{
    module: 'ammoRack', min: [-1, .75, -1], max: [1, 1.25, 1],
    parts: [-.7, -.1, .5].map(z => ({ min: [-.2, .8, z], max: [.2, 1.2, z + .2] })),
  }] },
};
const rackContact = ammoRackIndex => ({ kind: 'module', module: 'ammoRack', ammoRackIndex });
const rackRounds = combat => combat.ammoRackBins.map((_, index, bins) => roundsInAmmoRack(combat, index, bins.length));
const drained = makeTarget(rackSpec);
const rackTrace = traceTank(new Vector3(0, 1, -2), new Vector3(0, 1, 2),
  tankPoseFromState(drained.state), rackSpec.armor, drained.combat.eraSpent, false, true);
assert.deepEqual(rackTrace.map(hit => hit.ammoRackIndex), [0, 1, 2]);
// These hand-authored trace contacts isolate direct damage from the fragment sweep.
drained.spec = { ...rackSpec, armor: spec.armor };
assert.deepEqual(rackRounds(drained.combat), [4, 3, 2]);
for (let count = 0; count < 5; count++) assert.equal(consumeAmmunition(drained.combat, 0), true);
assert.deepEqual(rackRounds(drained.combat), [4, 0, 0]);
const emptyRackHit = impact(drained, 35, [rackContact(2), { crew: 'driver' }], 105, 'APFSDS');
assert.equal(emptyRackHit.ammoRacked, false);
assert.deepEqual(emptyRackHit.crewHit, ['driver']);
assert.equal(drained.combat.ammoRackBins[2].state, 'ok');

replenishAmmunition(drained.combat, .3);
assert.deepEqual(rackRounds(drained.combat), [4, 3, 0]);
const throughEmptyToLoaded = impact(drained, 35, [rackContact(2), rackContact(1)]);
assert.equal(throughEmptyToLoaded.ammoRacked, true);
assert.deepEqual(throughEmptyToLoaded.modulesHit.map(hit => hit.ammoRackIndex), [1]);

const oneChambered = makeTarget(rackSpec);
oneChambered.combat.ammo[0] = 1;
assert.deepEqual(rackRounds(oneChambered.combat), [0, 0, 0]);
assert.equal(impact(oneChambered, 35, rackContact(0)).ammoRacked, false);
startPostShotReload(oneChambered.combat, rackSpec);
assert.deepEqual(rackRounds(oneChambered.combat), [1, 0, 0]);
assert.equal(impact(oneChambered, 35, rackContact(0)).ammoRacked, true);

const fragmentRackSpec = {
  ...rackSpec,
  armor: { ...rackSpec.armor, modules: [{
    module: 'ammoRack', min: [.15, .9, -.2], max: [4.2, 1.1, .2],
    parts: [3, 4, .15].map(x => ({ min: [x, .9, -.2], max: [x + .2, 1.1, 0] })),
  }] },
};
const emptyFragmentRack = makeTarget(fragmentRackSpec);
emptyFragmentRack.combat.ammo[0] = 5;
assert.equal(impact(emptyFragmentRack, 35).ammoRacked, false);
assert.equal(emptyFragmentRack.combat.ammoRackBins[2].state, 'ok');
const stockedFragmentRack = makeTarget(fragmentRackSpec);
const fragmentRackImpact = impact(stockedFragmentRack, 35);
assert.equal(fragmentRackImpact.ammoRacked, true);
assert.deepEqual(fragmentRackImpact.modulesHit.map(hit => hit.ammoRackIndex), [2]);

function burningTank(ammo) {
  const target = makeTarget(rackSpec);
  target.combat.ammo[0] = ammo;
  target.combat.fire = { burning: true, ticksLeft: 20, tickTimer: 0 };
  for (let tick = 0; tick < 14; tick++) tickFire(target, () => .99);
  return target.combat;
}
assert.equal(burningTank(0).destroyed, false);
assert.equal(burningTank(2).destroyed, true);

const previewArmor = {
  turretPivot: [0, 0, 0],
  modules: [{ module: 'ammoRack', min: [-.5, .5, -.6], max: [.5, 1.5, 0] }],
};
const preview = capturePenetrationPreview(lethal, rack.state, previewArmor);
assert.deepEqual(preview.entry, [0, 1, -1]);
assert.deepEqual(preview.direction, [0, 0, 1]);
assert.deepEqual(preview.markers, [{ name: 'ammoRack', kind: 'module', point: [0, 1, -.3], state: 'disabled' }]);
const rotated = { ...rack.state, pos: new Vector3(18, 3, 12), yaw: Math.PI / 2 };
const rotatedPreview = capturePenetrationPreview(lethal, rotated, previewArmor);
for (const [index, value] of rotatedPreview.markers[0].point.entries()) {
  assert.ok(Math.abs(value - preview.markers[0].point[index]) < 1e-10);
}
assert.equal(capturePenetrationPreview({ ...lethal, kind: 'nonpen' }, rack.state, previewArmor), null);

for (const direction of [[1, 0, 0], [-1, 0, 0], [0, 0, 1], [0, 0, -1]]) {
  const [x, y, z] = penetrationCameraOffset({ entry: [0, 1, 0], direction });
  assert.ok(x * direction[0] + z * direction[2] < -.6, 'the camera stays on the incoming side');
  assert.ok(y > 0, 'the view is elevated');
}
assert.ok(penetrationCameraOffset({ entry: [2, 1, 0], direction: [0, -1, 0] })[0] > 0);

const ammunition = makeTarget();
assert.equal(rulesetUnlimitedFor(ruleset, ammunition), false);
assert.equal(ammunition.combat.ammo[0], 2);
assert.equal(consumeAmmunition(ammunition.combat, 0), true);
startPostShotReload(ammunition.combat, spec);
assert.equal(ammunition.combat.reload.t, spec.gun.reloadS);
assert.equal(consumeAmmunition(ammunition.combat, 0), true);
assert.equal(consumeAmmunition(ammunition.combat, 0), false);
console.log('brickYardCombat.selftest: 20-tank queue, three lives, spawn shield, HQ, armor, independent module and crew durability, rack occupancy, calibrated armor, mid-lane guard and released side lane, finite ammo and regular reload');
