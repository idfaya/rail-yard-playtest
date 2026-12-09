import assert from 'node:assert/strict';
import { Matrix4, Scene, Vector3 } from 'three';
import { YARD_BOARD_HALF_M, YARD_BRICK_SECTION_HEIGHT_M, YARD_CELL_M, YARD_DEPLOYMENT, YARD_HQ, YARD_ROWS, planYardRoute, yardCellAt, yardTileCenter } from '../sim/brickYardLayout.ts';
import { createMatchPlacement, matchPlacementAnchors } from '../sim/matchPlacement.ts';
import { BRICK_YARD_HALF_EXTENT_M, brickYardRuleset } from '../sim/matchRuleset.ts';
import { createBrickYardBoard } from './brickYardBoard.ts';
import { createMap, createMapAsync } from './map.ts';
import { createObstacleGrid, hullYieldingRecord, nearestColliderHitAlongRay, shellPassesThroughCollisionRecord } from './collision.ts';

assert.equal(YARD_ROWS.length, 13);
assert.ok(YARD_ROWS.every(row => row.length === 13));
assert.equal(2 * BRICK_YARD_HALF_EXTENT_M, 512);
assert.equal(YARD_CELL_M, 18);
assert.equal(2 * YARD_BOARD_HALF_M, 234);
assert.equal(brickYardRuleset().yardDefense.playableHalfExtentM, YARD_BOARD_HALF_M);
const board = createBrickYardBoard(() => 0);
const query = createObstacleGrid(board.colliders);
function hitBetween(a, b, height = 2.05) {
  const from = new Vector3(a.x, height, a.z);
  const delta = new Vector3(b.x, height, b.z).sub(from);
  return nearestColliderHitAlongRay(query, from, delta.clone().normalize(), delta.length(),
    new Vector3(), { distance: Infinity, record: null }, []).record;
}
// The opening chase points through the near intersection with a shoulder offset.
const opening = { x: YARD_DEPLOYMENT.alpha[0].x - 2, z: YARD_DEPLOYMENT.alpha[0].z };
assert.equal(hitBetween(opening, { x: opening.x, z: -YARD_CELL_M * 0.75 }), null);
assert.equal(hitBetween(opening, { x: opening.x, z: YARD_CELL_M * 1.4 })?.kind, 'wallstone', 'far cover still stops the opening sightline');
const wall = hitBetween(YARD_DEPLOYMENT.alpha[0], YARD_DEPLOYMENT.bravo[1]);
assert.equal(wall?.kind, 'wallstone', 'a standing brick block occludes the first view toward the enemy');
assert.equal(wall.max[1], 4.5, 'the lower wall section is 4.5 metres high');
const crossStart = yardTileCenter(7, 6), crossEnd = yardTileCenter(9, 6);
function tileBricks(col, row) {
  const { x, z } = yardTileCenter(col, row);
  return board.colliders.filter(r => r.kind === 'wallstone'
    && r.min[0] >= x - YARD_CELL_M / 2 && r.max[0] <= x + YARD_CELL_M / 2
    && r.min[2] >= z - YARD_CELL_M / 2 && r.max[2] <= z + YARD_CELL_M / 2);
}
const pieces = tileBricks(8, 6);
assert.equal(pieces.length, 4, 'two width segments times two height segments');
for (const record of board.obstacles.filter(record => record.kind === 'wallstone')) {
  assert.equal(record.shellBreakable, true, 'both tall and low brick walls break under shell fire');
  assert.equal(hullYieldingRecord(record), false, 'a live brick segment is solid to every driving hull');
  assert.equal(shellPassesThroughCollisionRecord(record), false, 'the shell stops on the segment it breaks');
}
assert.ok(pieces.every(r => r.max[0] - r.min[0] === YARD_CELL_M / 2
  && r.max[1] - r.min[1] === YARD_BRICK_SECTION_HEIGHT_M
  && r.max[2] - r.min[2] === YARD_CELL_M));
assert.deepEqual(pieces.map(r => r.max[1]), [4.5, 9, 4.5, 9]);
assert.equal(tileBricks(3, 11).length, 3, 'a tile may use a one-level column beside a two-level column');
assert.equal(tileBricks(10, 9).length, 2, 'one side can be left open for a half-width placement');

const nearLower = hitBetween(crossStart, crossEnd, 2.05);
const nearUpper = hitBetween(crossStart, crossEnd, 7);
const farUpper = hitBetween(crossEnd, crossStart, 7);
assert.equal(nearLower.min[1], 0);
assert.equal(nearUpper.min[1], 4.5);
assert.notEqual(nearUpper, farUpper, 'a ray enters a different width segment from the other side');
const coping = board.root.getObjectByName('tile-brick-coping');
const contact = board.root.getObjectByName('tile-brick-contact');
const plinth = board.root.getObjectByName('tile-brick-plinth');
const transform = new Matrix4();
const nearX = (nearLower.min[0] + nearLower.max[0]) / 2;
const nearZ = (nearLower.min[2] + nearLower.max[2]) / 2;
const cellInstances = (mesh) => Array.from({ length: mesh.count }, (_, index) => index).filter(index => {
  mesh.getMatrixAt(index, transform);
  return Math.abs(transform.elements[12] - nearX) < 0.001 && Math.abs(transform.elements[14] - nearZ) < 0.001;
});
const capInstances = cellInstances(coping);
const [footIndex] = cellInstances(contact);
const [plinthIndex] = cellInstances(plinth);
assert.equal(cellInstances(plinth).length, 1, 'one ground plinth for stacked wall segments');
assert.equal(capInstances.length, 2, 'one physical coping per brick section');
assert.equal(cellInstances(contact).length, 1, 'overlaid segments share one ground-contact shadow');
const visibleCopingTops = () => capInstances.flatMap(index => {
  coping.getMatrixAt(index, transform);
  const height = transform.elements[5];
  return height ? [Math.round((transform.elements[13] + height / 2) * 1000) / 1000] : [];
});
const contactWidth = () => {
  contact.getMatrixAt(footIndex, transform);
  return transform.elements[0];
};
assert.deepEqual(visibleCopingTops(), [4.5, 9]);
const fullContactWidth = contactWidth();
const plinthHeight = () => {
  plinth.getMatrixAt(plinthIndex, transform);
  return transform.elements[5];
};
assert.ok(plinthHeight() > 0.25 && plinthHeight() < 0.35);
assert.equal(board.crush(nearLower, 'ram'), false);
assert.ok(!nearLower.crushed && !nearLower.dead, 'a rejected ram leaves both collision records active');
assert.equal(board.crush(nearLower, 'shell'), true);
assert.equal(nearUpper.min[1], 0, 'the undamaged upper segment settles into its own lower section');
assert.equal(nearUpper.max[1], 4.5);
assert.deepEqual(visibleCopingTops(), [4.5], 'upper coping drops with its section');
assert.equal(contactWidth(), fullContactWidth, 'the settled wall still contacts the ground');
assert.ok(plinthHeight() > 0.25, 'a dropped upper wall sits on the ground plinth');
assert.equal(hitBetween(crossStart, crossEnd, 2.05), nearUpper, 'the settled section still blocks sight');
assert.equal(hitBetween(crossStart, crossEnd, 7), farUpper, 'high sight opens for that half only');
assert.equal(board.crush(nearUpper, 'shell'), true);
assert.deepEqual(visibleCopingTops(), [], 'fallen masonry leaves no standing coping');
assert.equal(plinthHeight(), 0, 'fully destroyed masonry removes its plinth');
assert.ok(contactWidth() < fullContactWidth, 'rubble only shades its remaining footprint');
assert.equal(board.opened(8, 6), false);
assert.equal(board.crush(farUpper, 'shell'), true, 'the far upper section can also be hit first');
const farLower = hitBetween(crossEnd, crossStart, 2.05);
assert.equal(farLower.min[1], 0);
assert.equal(board.crush(farLower, 'shell'), true);
assert.equal(board.opened(8, 6), true);
assert.equal(hitBetween(crossStart, crossEnd), null, 'destroying all four opens the same ballistic sightline');
assert.equal(planYardRoute(crossStart, crossEnd, board.opened).length, 2);
board.reset();
assert.equal(board.opened(8, 6), false);
assert.equal(hitBetween(crossStart, crossEnd, 7), nearUpper, 'rematch returns the upper section to its original height');
assert.equal(nearUpper.max[1], 9);
assert.deepEqual(visibleCopingTops(), [4.5, 9]);
assert.equal(contactWidth(), fullContactWidth);
assert.ok(plinthHeight() > 0.25);
assert.ok(board.obstacles.some(r => r.kind === 'yard-water'));
assert.ok(!board.colliders.some(r => r.kind === 'yard-water'));
assert.equal(board.crush(board.colliders.find(r => r.kind === 'yard-steel'), 'shell'), false);
assert.ok(board.obstacles.some(r => r.kind === 'yard-hq'));
assert.ok(board.concealers.length > 0);
assert.deepEqual(yardCellAt(YARD_DEPLOYMENT.alpha[0].x, YARD_DEPLOYMENT.alpha[0].z), [6, 10]);
assert.ok(planYardRoute(YARD_DEPLOYMENT.alpha[0], YARD_DEPLOYMENT.bravo[1], board.opened).length > 0);
const placement = createMatchPlacement({
  heightField: { size: 512, getHeightAt: () => 0 },
  obstacles: board.obstacles,
  queryObstacles: createObstacleGrid(board.obstacles),
  anchors: matchPlacementAnchors({ player: YARD_DEPLOYMENT.alpha[0], enemies: YARD_DEPLOYMENT.bravo }),
  mode: 'endless_horde', playableHalfExtentM: YARD_BOARD_HALF_M, authoredSlots: YARD_DEPLOYMENT,
});
const guard = placement.deploymentSlot('alpha', 0);
assert.deepEqual(placement.spawn(guard, 'guard', 4), guard);
assert.deepEqual(placement.respawn(guard, 'guard', []), guard);
for (const start of YARD_DEPLOYMENT.bravo) {
  const route = planYardRoute(start, YARD_HQ, board.opened);
  assert.ok(route.length > 9, 'each entrance has a connected route through the maze');
  assert.deepEqual(yardCellAt(...route.at(-1)), [6, 10]);
}
board.dispose();
// The paced browser build must supply exactly the same gameplay world as
// the synchronous build without bringing up parent-map terrain streaming.
const yardOptions = { mapId: 'railyard', terrainVariant: 'brick-yard' };
const syncYard = createMap({ scene: new Scene() }, yardOptions);
const stages = [];
const pacedYard = await createMapAsync({ scene: new Scene() }, yardOptions,
  (stage) => { stages.push(stage); }, { fineSlices: true });
try {
  assert.ok(stages.includes('Assembling the brick yard'));
  assert.ok(!stages.includes('Building terrain meshes'));
  assert.deepEqual(pacedYard.spawnPoints, syncYard.spawnPoints);
  assert.deepEqual(pacedYard.getMinimapFeatures().tileRows, YARD_ROWS);
  assert.equal(pacedYard.warmTerrainLookahead(new Vector3(0, 2, -72), 100), 0);
  assert.equal(pacedYard.getGrassWorkState().total, 0);
  const start = new Vector3(0, 2, -72);
  const direction = new Vector3(0, 0, 1);
  const hit = pacedYard.raycast(start, direction, 180);
  assert.equal(hit?.record?.kind, 'wallstone');
  assert.equal(hit.dist, syncYard.raycast(start, direction, 180).dist);
  assert.equal(pacedYard.raycast(start, new Vector3(0, -1, 0), 5)?.kind, 'terrain');
} finally {
  syncYard.dispose();
  pacedYard.dispose();
}
console.log('brickYard.selftest: tile navigation, shared ray occlusion, independent width and height segments, steel, water, concealment and rematch');
