import assert from 'node:assert/strict';
import { PerspectiveCamera, Vector3 } from 'three';
import { createCameraRig } from '../engine/cameraRig.ts';
import { createBattleResultPresentationRuntime } from './battleResultPresentationRuntime.ts';

const game = {
  result: null,
  resultReason: null,
  gameMode: 'endless_horde',
  timeS: 0,
  player: { combat: { destroyed: false } },
  ruleset: { respawnS: 8, yardDefense: {} },
};
const calls = [];
let finishReplay;
let deathCameraStarts = 0;
const flow = createBattleResultPresentationRuntime({
  game,
  killcam: {
    playForResult(result, timeS, done, options) {
      calls.push(['replay', result, timeS, options.freshKill, options.liveBattle ?? false]);
      finishReplay = done;
      return true;
    },
  },
  rig: { release() {}, startDeathCam() { deathCameraStarts += 1; } },
  veilHud: (veiled) => calls.push(['veil', veiled]),
  showEndOverlay: (result) => calls.push(['report', result]),
  emitPresented() {},
  exitPointerLock() {},
  recordFlow() {},
});

for (const timeS of [3, 8]) {
  game.timeS = timeS;
  game.player.combat.destroyed = true;
  flow.update();
  flow.update();
  assert.deepEqual(calls.splice(0), [['replay', 'defeat', timeS, true, true], ['veil', true]]);
  finishReplay();
  flow.update();
  assert.deepEqual(calls.splice(0), [['veil', false]]);
  game.player.combat.destroyed = false;
  flow.update();
}

// A stale replay completion must not reenter the wreck camera after the player revives.
game.timeS = 12;
game.player.combat.destroyed = true;
flow.update();
assert.deepEqual(calls.splice(0), [['replay', 'defeat', 12, true, true], ['veil', true]]);
game.player.combat.destroyed = false;
flow.update();
assert.deepEqual(calls.splice(0), [['veil', false]]);
const startsBeforeLateReplay = deathCameraStarts;
finishReplay();
assert.equal(deathCameraStarts, startsBeforeLateReplay);
calls.length = 0;

game.timeS = 15;
game.player.combat.destroyed = true;
game.result = 'defeat';
game.resultReason = 'horde_overrun';
flow.update();
flow.update();
assert.deepEqual(calls.splice(0), [['replay', 'defeat', 15, true, false], ['veil', true]]);
finishReplay();
assert.deepEqual(calls.splice(0), [['veil', false], ['report', 'defeat']]);

flow.reset();
game.result = null;
delete game.ruleset.yardDefense;
flow.update();
assert.deepEqual(calls, [], 'other respawn modes retain their live countdown');
const camera = new PerspectiveCamera(60, 16 / 9, 0.1, 1000);
const player = {
  state: { pos: new Vector3(), yaw: 0, turretYaw: 0 },
  input: { aimPoint: new Vector3() },
  combat: { destroyed: false },
};
const rig = createCameraRig(camera, {
  heightField: { getHeightAt: () => 0 },
  raycast: () => null,
  getPlayer: () => player,
});
const idle = { mouseDX: 0, mouseDY: 0, wheel: 0, rmb: false, shiftPressed: false };
rig.update(1 / 60, idle);
for (const spawn of [80, -80]) {
  player.combat.destroyed = true;
  rig.startDeathCam();
  rig.update(1 / 60, idle);
  player.combat = { destroyed: false };
  player.state = { pos: new Vector3(spawn, 0, 0), yaw: 0, turretYaw: 0 };
  rig.update(1 / 60, idle);
  const revivedAim = rig.aimPoint.clone();
  rig.update(1 / 60, { ...idle, mouseDX: -30, mouseDY: 10 });
  assert.ok(rig.aimPoint.distanceTo(revivedAim) > 1, 'the first swipe after respawn slews the live sight');
  assert.ok(Math.abs(camera.position.x - spawn) < 10, 'the chase camera follows the new spawn immediately');
}
console.log('battleResultPresentationRuntime.selftest: each yard death replays once, final report waits, touch aim resumes after each revive');
