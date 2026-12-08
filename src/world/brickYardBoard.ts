import * as THREE from 'three';
import { mulberry32 } from '../game/stateCore.ts';
import { YARD_BOARD_HALF_M, YARD_BRICK_SECTION_HEIGHT_M, YARD_CELL_M, YARD_ROWS, yardBrickColumns, yardTileCenter } from '../sim/brickYardLayout.ts';
import { setObbShape, type CollisionRecord } from './collision.ts';

type ShadowSetup = (material: THREE.Material) => void;
interface Box { x: number; y: number; z: number; w: number; h: number; d: number; tint?: number }
type Brick = Box & { record: CollisionRecord; support?: Brick; upper?: Brick };
interface BrickInstance { mesh: THREE.InstancedMesh; index: number; box: Brick }
const SECTION_M = YARD_BRICK_SECTION_HEIGHT_M;
const LOW_WALL_M = 1.75;

function masonryTexture(widthM: number, heightM: number): THREE.DataTexture {
  const size = 512;
  const data = new Uint8Array(size * size * 4);
  const rng = mulberry32(19585);
  const columns = Math.round(widthM / .245);
  const rows = Math.round(heightM / .087);
  const variation = new Float32Array((columns + 1) * rows).map(() => rng());
  for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
    const u = x * columns / size + ((Math.floor(y * rows / size) & 1) ? .5 : 0);
    const v = y * rows / size;
    const mortar = u % 1 < .052 || v % 1 < .13;
    const slabJoint = heightM === SECTION_M && y >= size - 7;
    const tone = (rng() - .5) * 17 + (mortar ? 0 : variation[Math.floor(v) * (columns + 1) + Math.floor(u)] * 36 - 18);
    const index = (y * size + x) * 4;
    data[index] = (slabJoint ? 78 : mortar ? 133 : 148) + tone;
    data[index + 1] = (slabJoint ? 67 : mortar ? 118 : 67) + tone * .58;
    data[index + 2] = (slabJoint ? 58 : mortar ? 104 : 44) + tone * .42;
    data[index + 3] = 255;
  }
  const tex = new THREE.DataTexture(data, size, size, THREE.RGBAFormat);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.magFilter = THREE.LinearFilter;
  tex.minFilter = THREE.LinearMipmapLinearFilter;
  tex.generateMipmaps = true;
  tex.anisotropy = 4;
  tex.wrapS = THREE.RepeatWrapping;
  tex.needsUpdate = true;
  return tex;
}

function asphaltTexture(): THREE.DataTexture {
  const size = 192, data = new Uint8Array(size * size * 4), rng = mulberry32(2062);
  for (let i = 0; i < data.length; i += 4) {
    const gray = 42 + rng() * 21 + rng() * 21;
    data[i] = gray; data[i + 1] = gray + 2; data[i + 2] = gray + 4; data[i + 3] = 255;
  }
  const tex = new THREE.DataTexture(data, size, size, THREE.RGBAFormat);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.magFilter = THREE.LinearFilter;
  tex.minFilter = THREE.LinearMipmapLinearFilter;
  tex.generateMipmaps = true;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}

export function createBrickYardBoard(groundAt: (x: number, z: number) => number, setupShadow?: ShadowSetup) {
  const root = new THREE.Group();
  root.name = 'brick-yard-tile-board';
  const obstacles: CollisionRecord[] = [], colliders: CollisionRecord[] = [];
  const concealers: { x: number; z: number; r: number; add: number }[] = [];
  const stone: Brick[] = [], lowStone: Brick[] = [], steel: Box[] = [], steelBolts: Box[] = [];
  const paving: Box[] = [], water: Box[] = [], ice: Box[] = [], hedges: Box[] = [], hq: Box[] = [], lights: Box[] = [];
  const textures: THREE.Texture[] = [];
  const mats: THREE.Material[] = [];
  const geo: THREE.BufferGeometry[] = [];
  const meshes: THREE.InstancedMesh[] = [];
  const q = YARD_CELL_M / 2, rng = mulberry32(0x5033);
  const groupByTile = new Map<number, CollisionRecord[]>();
  const instanceByRecord = new Map<CollisionRecord, BrickInstance>();
  const matrix = new THREE.Matrix4();
  const paint = new THREE.Color();

  function material(parameters: THREE.MeshStandardMaterialParameters): THREE.MeshStandardMaterial {
    const mat = new THREE.MeshStandardMaterial(parameters);
    mats.push(mat);
    setupShadow?.(mat);
    return mat;
  }

  function makeRecord(b: Box, kind: string, stopsShell: boolean, breakable = false) {
    const record: CollisionRecord = {
      min: [b.x - b.w / 2, b.y - b.h / 2, b.z - b.d / 2],
      max: [b.x + b.w / 2, b.y + b.h / 2, b.z + b.d / 2],
      kind, ...(breakable ? { crushable: true, crushMin: 1000 } : {}),
    };
    setObbShape(record, b.x, b.z, b.w / 2, b.d / 2, 0);
    obstacles.push(record);
    if (stopsShell) colliders.push(record);
    return record;
  }

  function lay(x: number, z: number, base: number, w: number, h: number, d = w): Box {
    return { x, y: base + h / 2, z, w, h, d };
  }

  for (const [row, cells] of YARD_ROWS.entries()) for (const [col, type] of [...cells].entries()) {
    const { x, z } = yardTileCenter(col, row), ground = groundAt(x, z);
    const tile = row * YARD_ROWS.length + col;
    const floor = lay(x, z, ground - .22, YARD_CELL_M - .042, .19);
    if (type === 'W') {
      water.push({ ...floor, y: ground - .10 });
      makeRecord(lay(x, z, ground - .18, YARD_CELL_M, 1.6), 'yard-water', false);
    } else if (type === 'I') ice.push(floor);
    else paving.push({ ...floor, tint: .75 + rng() * .25 });
    if (type === 'B' || type === 'X' || type === 'R') {
      const records: CollisionRecord[] = [];
      function addBrick(dx: number, dz: number, base: number, height: number, depth: number, support?: Brick): Brick {
        const piece = lay(x + dx, z + dz, base, q - .10, height, depth - .10);
        const record = makeRecord({ ...piece, w: q, d: depth }, 'wallstone', true, true);
        const brick = { ...piece, tint: .77 + rng() * .23, record, support };
        (type === 'R' ? lowStone : stone).push(brick);
        records.push(record);
        return brick;
      }
      if (type === 'R') {
        for (const dz of [-q / 2, q / 2]) for (const dx of [-q / 2, q / 2]) {
          addBrick(dx, dz, ground, LOW_WALL_M, q);
        }
      } else {
        for (const [column, levels] of yardBrickColumns(col, row).entries()) {
          if (!levels) continue;
          const dx = (column - .5) * q;
          const lower = addBrick(dx, 0, ground, SECTION_M, YARD_CELL_M);
          if (levels === 2) lower.upper = addBrick(dx, 0, ground + SECTION_M, SECTION_M, YARD_CELL_M, lower);
        }
      }
      groupByTile.set(tile, records);
    } else if (type === 'S') {
      const b = lay(x, z, ground, YARD_CELL_M - .28, 3.55);
      steel.push(b);
      makeRecord(b, 'yard-steel', true);
      for (const dx of [-1,1]) for (const dz of [-1,1]) steelBolts.push(lay(x + dx * 3.92, z + dz * 3.92, ground + b.h, .20, .10));
    } else if (type === 'F') {
      concealers.push({ x, z, r: YARD_CELL_M * .52, add: .45 });
      for (let i = 0; i < 12; i++) {
        const bx = x + (rng() - .5) * 7, bz = z + (rng() - .5) * 7;
        hedges.push({ ...lay(bx, bz, ground, 1.6 + rng() * 1.4, 1.4 + rng(), 2), tint: .54 + rng() * .42 });
      }
    } else if (type === 'H') {
      const b = lay(x, z, ground, 4.5, 1.25);
      hq.push(b);
      lights.push(lay(x, z, ground + b.h, 1.30, .48));
      makeRecord(b, 'yard-hq', true);
    }
  }

  function pool(name: string, boxes: readonly Box[], material: THREE.Material | THREE.Material[],
    shape: THREE.BufferGeometry, shadow = true): THREE.InstancedMesh {
    const mesh = new THREE.InstancedMesh(shape, material, boxes.length);
    mesh.name = name;
    mesh.castShadow = shadow;
    mesh.receiveShadow = true;
    boxes.forEach((box, index) => {
      setBox(mesh, index, box);
      if (box.tint !== undefined) mesh.setColorAt(index, paint.setRGB(box.tint, box.tint, box.tint));
    });
    mesh.instanceMatrix.needsUpdate = true;
    mesh.computeBoundingSphere();
    root.add(mesh);
    meshes.push(mesh);
    return mesh;
  }

  function setBox(mesh: THREE.InstancedMesh, index: number, b: Box) {
    matrix.makeScale(b.w, b.h, b.d).setPosition(b.x, b.y, b.z);
    mesh.setMatrixAt(index, matrix);
  }

  function refreshBrick(record: CollisionRecord): void {
    const entry = instanceByRecord.get(record);
    if (!entry) return;
    const { mesh, index, box } = entry;
    const dropped = box.support?.record.dead === true;
    const centerY = box.y - (dropped ? SECTION_M : 0);
    // The obstacle index is horizontal. Updating this record updates both the
    // movement height and the shell/visibility height without a new index.
    record.min[1] = centerY - box.h / 2;
    record.max[1] = centerY + box.h / 2;
    if (record.dead) {
      const height = dropped ? 0 : .16;
      matrix.makeScale(box.w * .42, height, box.d * .42)
        .setPosition(box.x, record.min[1] + height / 2, box.z);
    } else {
      matrix.makeScale(box.w, box.h, box.d).setPosition(box.x, centerY, box.z);
    }
    mesh.setMatrixAt(index, matrix);
    mesh.instanceMatrix.needsUpdate = true;
  }

  const block = new THREE.BoxGeometry(1, 1, 1);
  const brush = new THREE.IcosahedronGeometry(.62, 1);
  const mainBrickBlock = block.clone();
  const brickUv = mainBrickBlock.getAttribute('uv');
  for (const face of [0, 1]) for (let corner = 0; corner < 4; corner++) {
    const i = face * 4 + corner;
    brickUv.setX(i, brickUv.getX(i) * 2);
  }
  geo.push(block, mainBrickBlock, brush);
  const asphalt = asphaltTexture();
  textures.push(asphalt);
  pool('tile-asphalt', paving, material({ map: asphalt, color: 0x939aa0, roughness: .98 }), block, false);
  pool('tile-water', water, material({ color: 0x173b4b, roughness: .24, metalness: .28 }), block, false);
  pool('tile-ice', ice, material({ color: 0x617f88, roughness: .28, metalness: .16 }), block, false);
  pool('tile-brush', hedges, material({ color: 0x405537, roughness: 1 }), brush, false);
  const cap = material({ color: 0x595550, roughness: .97 });
  for (const [name, pieces, h] of [['tile-brick', stone, SECTION_M], ['tile-base-brick', lowStone, LOW_WALL_M]] as const) {
    const brickMap = masonryTexture(q, h);
    textures.push(brickMap);
    const brick = material({ map: brickMap, roughness: .89, bumpMap: brickMap, bumpScale: .065 });
    const mesh = pool(name, pieces, [brick, brick, cap, brick, brick, brick], h === SECTION_M ? mainBrickBlock : block);
    pieces.forEach((box, index) => instanceByRecord.set(box.record, { mesh, index, box }));
  }
  pool('tile-steel', steel, material({ color: 0x848d96, metalness: .72, roughness: .37 }), block);
  pool('tile-steel-bolts', steelBolts, material({ color: 0xa9aeb5, metalness: .68, roughness: .35 }), block);
  pool('tile-headquarters', hq, material({ color: 0x353b3f, metalness: .64, roughness: .39 }), block);
  const beacon = new THREE.CylinderGeometry(.5, .5, 1, 12);
  geo.push(beacon);
  pool('tile-headquarters-beacon', lights, material({ color: 0xf6b64b, emissive: 0xf49321, emissiveIntensity: .65, roughness: .24 }), beacon);

  const size = 2 * YARD_BOARD_HALF_M;
  const rim = [
    lay(0, -YARD_BOARD_HALF_M - .22, -.55, size + .9, .54, .43),
    lay(0, YARD_BOARD_HALF_M + .22, -.55, size + .9, .54, .43),
    lay(-YARD_BOARD_HALF_M - .22, 0, -.55, .43, .54, size),
    lay(YARD_BOARD_HALF_M + .22, 0, -.55, .43, .54, size),
  ];
  pool('tile-board-rim', rim, cap, block);

  // The chase camera can sit outside the board at spawn. Continue the ground
  // under the rim so the sky is only visible above the horizon.
  const apronSizeM = 1400;
  const apronMap = asphalt.clone();
  apronMap.wrapS = apronMap.wrapT = THREE.RepeatWrapping;
  apronMap.repeat.setScalar(apronSizeM / YARD_CELL_M);
  apronMap.needsUpdate = true;
  textures.push(apronMap);
  const apronGeo = new THREE.PlaneGeometry(apronSizeM, apronSizeM);
  geo.push(apronGeo);
  const apron = new THREE.Mesh(apronGeo, material({ map: apronMap, color: 0x62666b, roughness: 1 }));
  apron.name = 'tile-yard-ground-apron';
  apron.rotation.x = -Math.PI / 2;
  apron.position.y = -.55;
  apron.receiveShadow = true;
  root.add(apron);


  return {
    root, obstacles, colliders, concealers,
    opened(col: number, row: number): boolean {
      return groupByTile.get(row * YARD_ROWS.length + col)?.every(record => record.dead === true) ?? false;
    },
    crush(record: CollisionRecord, cause: 'ram' | 'shell'): boolean {
      const entry = instanceByRecord.get(record);
      if (!entry || cause !== 'shell' || record.dead) return false;
      record.dead = true;
      record.crushed = true;
      refreshBrick(record);
      if (entry.box.upper) refreshBrick(entry.box.upper.record);
      return true;
    },
    reset(): void {
      for (const record of instanceByRecord.keys()) {
        record.dead = false;
        record.crushed = false;
      }
      for (const record of instanceByRecord.keys()) refreshBrick(record);
    },
    dispose(): void {
      for (const mesh of meshes) mesh.dispose();
      for (const mat of mats) mat.dispose();
      for (const geometry of geo) geometry.dispose();
      for (const texture of textures) texture.dispose();
    },
  };
}
