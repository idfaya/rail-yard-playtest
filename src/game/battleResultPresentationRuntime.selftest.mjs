import assert from 'node:assert/strict';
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
const flow = createBattleResultPresentationRuntime({
  game,
  killcam: {
    playForResult(result, timeS, done, options) {
      calls.push(['replay', result, timeS, options.freshKill, options.liveBattle ?? false]);
      finishReplay = done;
      return true;
    },
  },
  rig: { release() {}, startDeathCam() {} },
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
console.log('battleResultPresentationRuntime.selftest: each yard death replays once, final report waits for replay');
