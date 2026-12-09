import assert from 'node:assert/strict';
import { Vector3 } from 'three';
import { createMatchModeController } from './matchModes.ts';
import { brickYardRuleset } from './matchRuleset.ts';
import { resolveYardShellHit } from './damage.ts';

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
      entity.combat.destroyed = false;
      entity.combat.hp = entity.combat.maxHp = 1;
    },
  });
  return { player, enemies, mode };
}

const { player, enemies, mode } = battle();
const status = mode.state.horde;
assert.equal(status.total, 20);
assert.equal(status.remaining, 20);
assert.equal(status.alive, 3);
assert.equal(status.queued, 17);
assert.equal(status.yardLives, 3);
assert.equal(mode.yardShielded(player.id, yard.spawnShieldS - .01), true);
assert.equal(mode.yardShielded(player.id, yard.spawnShieldS), false);

let kills = 0;
let time = 4;
const spawned = new Set();
for (; kills < 20 && time < 120; time += 2) {
  for (const enemy of enemies.filter(e => e.modeActive && !e.combat.destroyed)) {
    spawned.add(enemy.combat.maxHp);
    enemy.combat.hp = 0;
    enemy.combat.destroyed = true;
    kills++;
  }
  const result = mode.step(1 / 60, time);
  assert.equal(status.remaining, 20 - kills);
  assert.ok(status.alive <= 4);
  if (result) assert.equal(result.result, 'alpha');
}
assert.equal(kills, 20);
assert.deepEqual([...spawned].sort(), [1, 4]);
assert.equal(mode.step(1 / 60, time).result, 'alpha');

const defense = battle();
for (let lost = 1; lost <= 3; lost++) {
  const now = lost * 6;
  defense.player.combat.destroyed = true;
  defense.player.combat.hp = 0;
  const result = defense.mode.step(1 / 60, now);
  assert.equal(defense.mode.state.horde.yardLives, 3 - lost);
  if (lost === 3) {
    assert.equal(result.result, 'bravo');
  } else {
    assert.equal(result, null);
    defense.mode.step(1 / 60, now + ruleset.respawnS + .01);
    assert.equal(defense.player.combat.destroyed, false);
    assert.equal(defense.mode.yardShielded(defense.player.id, now + ruleset.respawnS + .01), true);
  }
}

const hq = battle();
hq.mode.recordYardImpact();
assert.equal(hq.mode.step(1 / 60, 4).result, 'bravo');

function impact(target, vulnerable) {
  const hit = { kind: 'plate', point: new Vector3(), normal: new Vector3(1, 0, 0), impactAngleDeg: 85 };
  const shell = {
    id: 0, shooterId: 'attacker', spec: { type: 'AP', velocityMps: 156 },
    pos: new Vector3(), distM: 10, dead: false,
  };
  const event = resolveYardShellHit(shell, target, hit, vulnerable);
  assert.equal(shell.dead, true);
  assert.deepEqual(event.modulesHit, []);
  return event;
}

const heavy = { id: 'heavy', combat: { hp: 4, maxHp: 4, destroyed: false } };
assert.equal(impact(heavy, false).damage, 0);
for (let hits = 1; hits <= 4; hits++) {
  const event = impact(heavy, true);
  assert.equal(event.damage, 1);
  assert.equal(event.targetHpAfter, 4 - hits);
  assert.equal(event.destroyed, hits === 4);
}
assert.equal(impact(heavy, true).damage, 0);
console.log('brickYardCombat.selftest: finite 20-tank queue, three lives, spawn shield, single-hit HQ and four-hit heavy');
