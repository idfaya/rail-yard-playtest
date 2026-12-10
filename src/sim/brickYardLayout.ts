export const YARD_ROWS = [
  '.E....E....EW',
  'B.BBBB.BBBB.W',
  'B..SBI.BBBB.W',
  'SB.BBISB....B',
  'B...F...FB.BB',
  'W.BSSBB.BB.IB',
  'WFWWBB..X..IB',
  'B.BB.B.BSBS.B',
  '..F.......F.B',
  'BB...B....BBS',
  'BBBB..P....BB',
  'BBSB.RRRFBSBB',
  'BBB..RHR.....',
] as const;

export const YARD_CELL_M = 18;
export const YARD_BOARD_HALF_M = YARD_ROWS.length * YARD_CELL_M / 2;

export const YARD_BRICK_SECTION_HEIGHT_M = 4.5;
type BrickColumn = 0 | 1 | 2;
type BrickTileColumns = readonly [BrickColumn, BrickColumn];
const fullBrickTile: BrickTileColumns = [2, 2];
const brickTileOverrides: Readonly<Record<string, BrickTileColumns>> = {
  // Two examples of shorter cover that still occupy their original brick tiles.
  '3,11': [2, 1],
  '10,9': [0, 2],
};
export function yardBrickColumns(col: number, row: number): BrickTileColumns {
  return brickTileOverrides[`${col},${row}`] ?? fullBrickTile;
}

interface Point { x: number; z: number }
type Waypoint = [number, number];
const side = YARD_ROWS.length;
const mid = (side - 1) / 2;

export function yardTileCenter(col: number, row: number): Point {
  return { x: (mid - col) * YARD_CELL_M, z: (mid - row) * YARD_CELL_M };
}

const yardCellIndex = (coordinate: number): number => Math.floor((YARD_BOARD_HALF_M - coordinate) / YARD_CELL_M);

export function yardCellAt(x: number, z: number): readonly [number, number] {
  return [yardCellIndex(x), yardCellIndex(z)];
}

export function yardTileAt(x: number, z: number): string | undefined {
  return YARD_ROWS[yardCellIndex(z)]?.[yardCellIndex(x)];
}

export function yardTilePassable(tile: string | undefined): boolean {
  return tile === '.' || tile === 'P' || tile === 'E' || tile === 'I' || tile === 'F';
}

export const YARD_DEPLOYMENT = {
  alpha: [{ ...yardTileCenter(6, 10), yaw: 0 }],
  bravo: [1, 6, 11].map(col => ({ ...yardTileCenter(col, 0), yaw: Math.PI })),
} as const;

export const YARD_HQ = Object.freeze(yardTileCenter(6, 12));

export const YARD_ROADBLOCK = Object.freeze({
  guardArrival: { ...yardTileCenter(7, 5), yaw: Math.PI },
  guardPost: { ...yardTileCenter(6, 7), yaw: Math.PI },
  flankerArrival: { ...yardTileCenter(11, 7), yaw: Math.PI },
  flankerCorner: yardTileCenter(9, 8),
});

const neighbors = [[0, -1], [1, 0], [0, 1], [-1, 0]] as const;

/** Breadth-first on the actual tile lanes. If the goal is solid, stop at its nearest reachable approach. */
export function planYardRoute(start: Point, goal: Point, opened: (col: number, row: number) => boolean): Waypoint[] {
  const [startCol, startRow] = yardCellAt(start.x, start.z);
  if (startCol < 0 || startCol >= side || startRow < 0 || startRow >= side) return [];
  const startIndex = startRow * side + startCol;
  const predecessors = new Int16Array(side * side).fill(-1);
  predecessors[startIndex] = startIndex;
  const queue = [startIndex];
  let closest = startIndex, closestDistance = Infinity;
  for (let i = 0; i < queue.length; i++) {
    const index = queue[i];
    const col = index % side, row = Math.floor(index / side);
    const { x, z } = yardTileCenter(col, row);
    const distance = (goal.x - x) ** 2 + (goal.z - z) ** 2;
    if (distance < closestDistance) { closest = index; closestDistance = distance; }
    if (distance === 0) break;
    for (const [dc, dr] of neighbors) {
      const nc = col + dc, nr = row + dr;
      if (nc < 0 || nr < 0 || nc >= side || nr >= side) continue;
      const next = nr * side + nc;
      if (predecessors[next] < 0 && (yardTilePassable(YARD_ROWS[nr][nc]) || opened(nc, nr))) {
        predecessors[next] = index;
        queue.push(next);
      }
    }
  }
  const route: Waypoint[] = [];
  for (let current = closest; current !== startIndex; current = predecessors[current]) {
    const { x, z } = yardTileCenter(current % side, Math.floor(current / side));
    route.push([x, z]);
  }
  return route.reverse();
}
