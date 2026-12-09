import { Matrix4, PerspectiveCamera, Vector3 } from 'three';
import type { PenetrationPreview } from '../game/penetrationPreview.ts';
import type { ArmorModel } from '../sim/armor.ts';
import type { ShotDiagramSpec } from './shotDiagramProjection.ts';

type Point = readonly [number, number, number];
type ScreenPoint = [number, number, number];
type Project = (point: Point) => ScreenPoint;
type Pose = (point: Point) => Point;

interface Surface {
  vertices: Point[];
  material: 'armor' | 'track' | 'track-damaged' | 'intact' | 'damaged' | 'disabled';
}

const identity: Pose = point => point;
const boxFaces = [[0, 3, 2, 1], [4, 5, 6, 7], [0, 1, 5, 4], [1, 2, 6, 5], [2, 3, 7, 6], [3, 0, 4, 7]];
const moduleColors = {
  intact: { fill: [98, 154, 164], edge: '#8cb6be99' },
  damaged: { fill: [240, 154, 52], edge: '#ffce7c' },
  disabled: { fill: [233, 76, 49], edge: '#ffa175' },
} as const;

function appendBox(out: Surface[], min: Point, max: Point, pose: Pose, material: Surface['material']): void {
  const [x, y, z] = min, [u, v, w] = max;
  const corners: Point[] = [[x, y, z], [u, y, z], [u, v, z], [x, v, z], [x, y, w], [u, y, w], [u, v, w], [x, v, w]];
  const points = corners.map(pose);
  for (const face of boxFaces) out.push({ vertices: face.map(index => points[index]), material });
}

function appendArmor(
  out: Surface[],
  cells: NonNullable<ArmorModel['collisionShells']>['hull'],
  plates: ArmorModel['hullPlates'],
  pose: Pose,
): void {
  if (cells?.length) {
    for (const cell of cells) {
      for (const face of cell.faces) {
        if (face.internal) continue;
        out.push({ vertices: face.indices.map(index => pose(cell.vertices[index])), material: 'armor' });
      }
    }
  } else {
    for (const plate of plates ?? []) {
      out.push({ vertices: plate.verts.map(pose), material: 'armor' });
    }
  }
}

function sceneSurfaces(armor: ArmorModel, trace: PenetrationPreview): Surface[] {
  const surfaces: Surface[] = [];
  const [px, py, pz] = armor.turretPivot ?? [0, 0, 0];
  const [gx, gy, gz] = armor.gunPivot ?? [0, 0, 0];
  const yaw = trace.turretYaw, pitch = trace.gunPitch;
  const c = Math.cos(yaw), s = Math.sin(yaw);
  const ct = Math.cos(pitch), st = Math.sin(pitch);
  const turret: Pose = ([x, y, z]) => [px + x * c + z * s, py + y, pz - x * s + z * c];
  const gun: Pose = ([x, y, z]) => turret([x, gy + (y - gy) * ct + (z - gz) * st, gz - (y - gy) * st + (z - gz) * ct]);
  appendArmor(surfaces, armor.collisionShells?.hull, armor.hullPlates, identity);
  appendArmor(surfaces, armor.collisionShells?.turret, armor.turretPlates, turret);

  const status = new Map(trace.markers.map(marker => [`${marker.kind}:${marker.name}`, marker.state]));
  const shapedTracks = new Set<string>();
  for (const track of armor.trackShapes ?? []) {
    shapedTracks.add(track.module);
    const state = status.get(`module:${track.module}`);
    const material = state && state !== 'intact' ? 'track-damaged' : 'track';
    const left = track.poly.map(([z, y]): Point => [track.x0, y, z]);
    const right = track.poly.map(([z, y]): Point => [track.x1, y, z]);
    surfaces.push({ vertices: [...left].reverse(), material }, { vertices: right, material });
    for (let i = 0; i < left.length; i++) {
      const next = (i + 1) % left.length;
      surfaces.push({ vertices: [left[i], left[next], right[next], right[i]], material });
    }
  }

  const barrel = armor.gunBarrel;
  if (barrel?.lengthM) {
    const ring = Array.from({ length: 12 }, (_, index): Point => {
      const angle = index * Math.PI / 6;
      return [gx + Math.cos(angle) * barrel.radiusM, gy + Math.sin(angle) * barrel.radiusM, gz];
    });
    const breech = ring.map(gun);
    const muzzle = ring.map(([x, y, z]) => gun([x, y, z + barrel.lengthM]));
    for (let i = 0; i < breech.length; i++) {
      const next = (i + 1) % breech.length;
      surfaces.push({ vertices: [breech[i], breech[next], muzzle[next], muzzle[i]], material: 'armor' });
    }
  }

  for (const module of armor.modules ?? []) {
    if (shapedTracks.has(module.module)) continue;
    const state = status.get(`module:${module.module}`);
    if (!state) continue;
    const pose = module.gunFollow ? gun : module.turretLocal ? turret : identity;
    for (const part of module.parts ?? [module]) appendBox(surfaces, part.min, part.max, pose, state);
  }

  return surfaces;
}

export function penetrationCameraOffset(trace: Pick<PenetrationPreview, 'entry' | 'direction'>): Point {
  let x = -trace.direction[0], z = -trace.direction[2];
  if (x * x + z * z < .04) [x, z] = [trace.entry[0], trace.entry[2]];
  if (x * x + z * z < .04) z = 1;
  const a = Math.atan2(x, z);
  const quarter = Math.PI / 5;
  const sign = Math.sin(a) < 0 ? -1 : 1;
  const azimuth = a + (Math.abs(Math.sin(a)) >= Math.abs(Math.cos(a)) ? -sign : sign) * quarter;
  return [Math.sin(azimuth) * .87, .49, Math.cos(azimuth) * .87];
}

function cameraProjection(
  surfaces: Surface[],
  spec: ShotDiagramSpec,
  trace: PenetrationPreview,
  width: number,
  height: number,
): Project {
  const aim = new Vector3(0, (spec.dims.heightM ?? 3) * .5, 0);
  const camera = new PerspectiveCamera(34, width / height, .1, 80);
  camera.position.fromArray(penetrationCameraOffset(trace)).multiplyScalar((spec.dims.overallLengthM ?? 9) * 1.52).add(aim);
  camera.lookAt(aim);
  camera.updateMatrixWorld();
  const matrix = new Matrix4().multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse);
  const scratch = new Vector3();
  const coordinates = (point: Point) => scratch.fromArray(point).applyMatrix4(matrix);
  let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
  for (const { vertices } of surfaces) {
    for (const point of vertices) {
      const { x, y } = coordinates(point);
      minX = Math.min(minX, x); maxX = Math.max(maxX, x);
      minY = Math.min(minY, y); maxY = Math.max(maxY, y);
    }
  }
  const { x: entryX, y: entryY } = coordinates(trace.entry);
  minX = Math.min(minX, entryX); maxX = Math.max(maxX, entryX);
  minY = Math.min(minY, entryY); maxY = Math.max(maxY, entryY);
  const centerX = (minX + maxX) / 2, centerY = (minY + maxY) / 2;
  const scale = Math.min(.82 / Math.max(.28, maxX - minX), .82 / Math.max(.28, maxY - minY));
  return (point: Point): ScreenPoint => {
    const { x, y, z } = coordinates(point);
    return [width * (.5 + (x - centerX) * scale), height * (.5 - (y - centerY) * scale), z];
  };
}

function paint(model: CanvasRenderingContext2D, faces: Surface[], project: Project): void {
  const projected = faces.map(({ vertices, material }) => {
    const points = vertices.map(project);
    const depth = points.reduce((sum, point) => sum + point[2], 0) / points.length;
    const a = vertices[0], b = vertices[1], c = vertices[2];
    const normal = new Vector3().fromArray(b).sub(new Vector3().fromArray(a))
      .cross(new Vector3().fromArray(c).sub(new Vector3().fromArray(a))).normalize();
    const light = .60 + Math.abs(normal.dot(keyLight)) * .40;
    return { points, depth, light, material };
  }).sort((a, b) => b.depth - a.depth);
  model.lineJoin = 'round';
  for (const { points, material, light } of projected) {
    if (points.length < 3) continue;
    const palette = material === 'armor' || material === 'track' || material === 'track-damaged'
      ? null : moduleColors[material];
    const rgb = palette?.fill ?? (material === 'track-damaged' ? [220, 97, 62] : [105, 167, 179]);
    const alpha = palette ? material === 'intact' ? .38 : .73 : material === 'armor' ? .12 : .20;
    model.fillStyle = `rgba(${rgb.map(value => Math.round(value * light)).join(',')},${alpha})`;
    model.strokeStyle = palette?.edge ?? (material === 'track-damaged' ? '#de9b7566' : '#8cc0c64a');
    model.lineWidth = palette ? .7 : .37;
    model.beginPath();
    model.moveTo(points[0][0], points[0][1]);
    for (const point of points.slice(1)) model.lineTo(point[0], point[1]);
    model.closePath();
    model.fill();
    model.stroke();
  }
}

const keyLight = new Vector3(.28, .87, .4).normalize();

export function drawPenetrationCutaway(
  model: CanvasRenderingContext2D,
  spec: ShotDiagramSpec & { armor: ArmorModel },
  trace: PenetrationPreview,
  width: number,
  height: number,
): (trajectory: CanvasRenderingContext2D, elapsed: number) => void {
  const faces = sceneSurfaces(spec.armor, trace);
  const project = cameraProjection(faces, spec, trace, width, height);
  model.clearRect(0, 0, width, height);
  paint(model, faces, project);

  const travel = (meters: number): ScreenPoint => project([
    trace.entry[0] + trace.direction[0] * meters,
    trace.entry[1] + trace.direction[1] * meters,
    trace.entry[2] + trace.direction[2] * meters,
  ]);
  const entry = travel(0);
  const start = travel(-2.5);
  return (ctx, elapsed) => {
    ctx.clearRect(0, 0, width, height);
    const fraction = Math.min(1, elapsed / 420);
    const head = travel(-2.5 + fraction * 4.7);
    ctx.lineCap = 'round';
    ctx.lineWidth = 4.6;
    ctx.strokeStyle = '#ffc46b4d';
    ctx.beginPath(); ctx.moveTo(start[0], start[1]); ctx.lineTo(head[0], head[1]); ctx.stroke();
    ctx.lineWidth = 1.5;
    ctx.strokeStyle = '#ffdda1';
    ctx.beginPath(); ctx.moveTo(start[0], start[1]); ctx.lineTo(head[0], head[1]); ctx.stroke();
    ctx.fillStyle = '#fff8d8';
    ctx.beginPath(); ctx.arc(head[0], head[1], 2.05, 0, Math.PI * 2); ctx.fill();

    if (fraction < 2.5 / 4.7) return;
    ctx.strokeStyle = '#ffedc5';
    ctx.lineWidth = 1;
    ctx.beginPath(); ctx.arc(entry[0], entry[1], 3.3, 0, Math.PI * 2); ctx.stroke();
    for (const marker of trace.markers) {
      if (marker.kind !== 'crew') continue;
      const [x, y] = project(marker.point);
      ctx.fillStyle = marker.state === 'disabled' ? '#ff8865' : '#a3c1c994';
      ctx.beginPath(); ctx.arc(x, y, 2, 0, Math.PI * 2); ctx.fill();
    }
  };
}
