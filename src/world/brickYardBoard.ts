import * as THREE from 'three';
import { mulberry32 } from '../game/stateCore.ts';
import { YARD_BOARD_HALF_M, YARD_BRICK_SECTION_HEIGHT_M, YARD_CELL_M, YARD_ROWS, yardBrickColumns, yardTileCenter } from '../sim/brickYardLayout.ts';
import { bakeAsphalt, bakeConcrete, bakeMasonry, bakeMasonryContact, bakeRolledSteel } from './brickYardSurfaces.ts';
import { setObbShape, type CollisionRecord } from './collision.ts';

type ShadowSetup = (material: THREE.Material) => void;
interface Box { x: number; y: number; z: number; w: number; h: number; d: number; tint?: number }
type Brick = Box & { record: CollisionRecord; support?: Brick; upper?: Brick };
interface BrickInstance { mesh: THREE.InstancedMesh; coping: THREE.InstancedMesh; index: number; box: Brick; foot?: number }
const SECTION_M = YARD_BRICK_SECTION_HEIGHT_M;
const LOW_WALL_M = 1.75;
const COPING_HEIGHT_M = 0.20;
const ASPHALT_REPEAT_M = 9;
const PLINTH_HEIGHT_M = 0.28;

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
    else paving.push({ ...floor, w: YARD_CELL_M, d: YARD_CELL_M, tint: .92 + rng() * .08 });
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
      const boltOffset = b.w / 2 - 0.44;
      for (const dx of [-1, 1]) for (const dz of [-1, 1]) {
        steelBolts.push(lay(x + dx * boltOffset, z + dz * boltOffset, ground + b.h, .20, .10));
      }
    } else if (type === 'F') {
      concealers.push({ x, z, r: YARD_CELL_M * .52, add: .45 });
      const brushSpan = YARD_CELL_M - 2;
      for (let i = 0; i < 36; i++) {
        const bx = x + (rng() - .5) * brushSpan, bz = z + (rng() - .5) * brushSpan;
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
    const { mesh, coping, index, box, foot } = entry;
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
      const baseHeight = !box.support || dropped ? PLINTH_HEIGHT_M : 0;
      matrix.makeScale(box.w - 0.06, box.h - COPING_HEIGHT_M - baseHeight, box.d - 0.06)
        .setPosition(box.x, centerY + (baseHeight - COPING_HEIGHT_M) / 2, box.z);
    }
    mesh.setMatrixAt(index, matrix);
    mesh.instanceMatrix.needsUpdate = true;
    if (record.dead) matrix.makeScale(0, 0, 0);
    else matrix.makeScale(box.w + 0.075, COPING_HEIGHT_M, box.d + 0.075);
    matrix.setPosition(box.x, record.max[1] - COPING_HEIGHT_M / 2, box.z);
    coping.setMatrixAt(index, matrix);
    coping.instanceMatrix.needsUpdate = true;
    if (foot !== undefined) {
      const standing = !record.dead || (box.upper && !box.upper.record.dead);
      const baseY = box.y - box.h / 2;
      if (standing) matrix.makeScale(box.w + 0.018, PLINTH_HEIGHT_M + 0.023, box.d + 0.018);
      else matrix.makeScale(0, 0, 0);
      matrix.setPosition(box.x, baseY + (PLINTH_HEIGHT_M - 0.023) / 2, box.z);
      plinths.setMatrixAt(foot, matrix);
      plinths.instanceMatrix.needsUpdate = true;
      matrix.makeScale(standing ? box.w + 0.68 : box.w * 0.50, 1, standing ? box.d + 0.68 : box.d * 0.50)
        .setPosition(box.x, baseY - 0.026, box.z);
      feet.setMatrixAt(foot, matrix);
      feet.instanceMatrix.needsUpdate = true;
    }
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
  function addSurface({ albedo, properties }: ReturnType<typeof bakeAsphalt>, bumpScale: number, metal = false) {
    textures.push(albedo, properties);
    return material({
      map: albedo, bumpMap: properties, bumpScale, roughnessMap: properties, roughness: 1,
      ...(metal ? { metalnessMap: properties, metalness: 1 } : {}),
    });
  }

  const asphalt = bakeAsphalt();
  for (const map of [asphalt.albedo, asphalt.properties]) map.repeat.setScalar(YARD_CELL_M / ASPHALT_REPEAT_M);
  pool('tile-asphalt', paving, addSurface(asphalt, .003), block, false);
  pool('tile-water', water, material({ color: 0x173b4b, roughness: .24, metalness: .28 }), block, false);
  pool('tile-ice', ice, material({ color: 0x617f88, roughness: .28, metalness: .16 }), block, false);
  pool('tile-brush', hedges, material({ color: 0x405537, roughness: 1 }), brush, false);
  const cap = addSurface(bakeConcrete(), .020);
  cap.flatShading = true;
  const capGeometry = new THREE.BoxGeometry(1, 1, 1, 1, 3, 1);
  const capVertices = capGeometry.getAttribute('position');
  for (let i = 0; i < capVertices.count; i++) {
    if (Math.abs(capVertices.getY(i)) < 0.49) continue;
    capVertices.setX(i, capVertices.getX(i) * 0.985);
    capVertices.setZ(i, capVertices.getZ(i) * 0.985);
  }
  capGeometry.computeVertexNormals();
  geo.push(capGeometry);

  const standingBases = [...stone.filter(box => !box.support), ...lowStone];
  const footIndices = new Map(standingBases.map((box, index) => [box, index]));
  const plinthMaterial = material({
    color: 0xbeb8ad, map: cap.map, bumpMap: cap.bumpMap, bumpScale: 0.013,
    roughnessMap: cap.roughnessMap, flatShading: true,
  });
  const plinths = pool('tile-brick-plinth', standingBases, plinthMaterial, capGeometry);
  const contact = bakeMasonryContact();
  const footGeometry = new THREE.PlaneGeometry(1, 1);
  footGeometry.rotateX(-Math.PI / 2);
  const footMaterial = new THREE.MeshBasicMaterial({
    map: contact, color: 0x2a231d, opacity: 0.44, transparent: true, depthWrite: false,
  });
  const feet = pool('tile-brick-contact', standingBases, footMaterial, footGeometry, false);
  feet.receiveShadow = false;
  textures.push(contact);
  mats.push(footMaterial);
  geo.push(footGeometry);

  for (const [name, pieces, h] of [['tile-brick', stone, SECTION_M], ['tile-base-brick', lowStone, LOW_WALL_M]] as const) {
    const brick = addSurface(bakeMasonry(q, h - COPING_HEIGHT_M), .050);
    const mesh = pool(name, pieces, brick, h === SECTION_M ? mainBrickBlock : block);
    const coping = pool(`${name}-coping`, pieces, cap, capGeometry);
    pieces.forEach((box, index) => {
      instanceByRecord.set(box.record, { mesh, coping, index, box, foot: footIndices.get(box) });
      refreshBrick(box.record);
    });
    coping.computeBoundingSphere();
  }
  feet.computeBoundingSphere();
  plinths.computeBoundingSphere();
  pool('tile-steel', steel, addSurface(bakeRolledSteel(), .028, true), block);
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
  const apronMap = asphalt.albedo.clone();
  apronMap.wrapS = apronMap.wrapT = THREE.RepeatWrapping;
  apronMap.repeat.setScalar(apronSizeM / ASPHALT_REPEAT_M);
  apronMap.needsUpdate = true;
  textures.push(apronMap);
  const apronGeo = new THREE.PlaneGeometry(apronSizeM, apronSizeM);
  geo.push(apronGeo);
  const apron = new THREE.Mesh(apronGeo, material({ map: apronMap, color: 0x8a8a8a, roughness: .98 }));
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
      if (entry.box.support?.record.dead) refreshBrick(entry.box.support.record);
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
