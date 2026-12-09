import type { PenetrationPreview } from '../game/penetrationPreview.ts';
import { presentationAnchorFor, presentationProjectionFor } from '../vehicles/presentationAnchors.generated.ts';
import { createElement as el, markDatum } from './dom.ts';
import type { ArmorModel } from '../sim/armor.ts';
import { t } from './i18n.ts';
import { moduleName } from './moduleRegistry.ts';
import { createShotDiagramProjection, type ShotDiagramSpec } from './shotDiagramProjection.ts';
import { ensureStyle } from './styleLayers.ts';

const VISIBLE_MS = 2700;
const SIDE_W = 144, VIEW_H = 72;
const colors = { intact: '#82afba', damaged: '#ffbb57', disabled: '#ff6b55' } as const;
const CSS = `
.cot-penetration-preview[hidden]{display:none}
.cot-penetration-preview{position:absolute;top:max(61px,calc(env(safe-area-inset-top) + 52px));
  right:max(12px,env(safe-area-inset-right));width:min(238px,44vw);box-sizing:border-box;
  padding:8px;border-radius:8px;border:1px solid #526e78;background:#101b22f2;color:#f1f6f7;
  box-shadow:0 3px 12px #0006;pointer-events:none;font:600 11px/1.2 system-ui,sans-serif;
  animation:cot-penetration-in .16s ease-out both}
.cot-penetration-preview[data-destroyed=true]{border-color:#ff916d}
.cot-penetration-preview header{display:flex;align-items:center;justify-content:space-between;gap:6px;margin-bottom:5px}
.cot-penetration-preview strong{color:#ffcc85;letter-spacing:.06em;text-transform:uppercase}
.cot-penetration-preview .cp-target,.cot-penetration-preview .cp-damage{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.cot-penetration-preview .cp-target{color:#aec1c8;text-align:right;font-weight:500}
.cot-penetration-preview .cp-views{display:grid;grid-template-columns:2fr 1fr;gap:4px}
.cot-penetration-preview .cp-view{position:relative;min-width:0;aspect-ratio:2;
  background:linear-gradient(#769cab18 1px,transparent 1px),linear-gradient(90deg,#769cab18 1px,transparent 1px),#0a151b;
  background-size:12px 12px;border-radius:3px;overflow:hidden}
.cot-penetration-preview .cp-view:last-child{aspect-ratio:1}
.cot-penetration-preview canvas{position:absolute;inset:0;width:100%;height:100%}
.cot-penetration-preview .cp-view span{position:absolute;left:4px;bottom:3px;color:#9bb6c0;font:500 8px/1 system-ui,sans-serif;text-transform:uppercase}
.cot-penetration-preview .cp-damage{margin-top:6px;color:#e9d7c5}
@keyframes cot-penetration-in{from{opacity:0;transform:translateY(-4px)}to{opacity:1;transform:none}}
@media(max-height:320px){.cot-penetration-preview{top:48px;width:min(186px,36vw);padding:5px;font-size:9px}
  .cot-penetration-preview header,.cot-penetration-preview .cp-damage{margin-block:2px}}
@media(prefers-reduced-motion:reduce){.cot-penetration-preview{animation:none}}
`;

interface PreviewVehicle extends ShotDiagramSpec {
  readonly name?: string;
  readonly armor?: ArmorModel;
}

type Point = PenetrationPreview['entry'];
type Project = (v: Point) => number[];

function silhouette(ctx: CanvasRenderingContext2D, points: number[][]): void {
  if (points.length < 3) return;
  points.sort(([ax, ay], [bx, by]) => ax - bx || ay - by);
  const half = (ordered: number[][]) => {
    const edge: number[][] = [];
    for (const c of ordered) {
      while (edge.length >= 2) {
        const [a, b] = edge.slice(-2);
        if ((b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]) > 0) break;
        edge.pop();
      }
      edge.push(c);
    }
    return edge.slice(0, -1);
  };
  const outline = [...half(points), ...half(points.reverse())];
  if (outline.length < 3) return;
  ctx.beginPath();
  ctx.moveTo(outline[0][0], outline[0][1]);
  for (let i = 1; i < outline.length; i++) ctx.lineTo(outline[i][0], outline[i][1]);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
}

function drawArmor(
  ctx: CanvasRenderingContext2D,
  project: Project,
  armor: ArmorModel,
  trace: PenetrationPreview,
): void {
  const hull = armor.collisionShells?.hull?.flatMap(cell => cell.vertices)
    ?? armor.hullPlates?.flatMap(plate => plate.verts) ?? [];
  const turret = armor.collisionShells?.turret?.flatMap(cell => cell.vertices)
    ?? armor.turretPlates?.flatMap(plate => plate.verts) ?? [];
  const [px, py, pz] = armor.turretPivot ?? [0, 0, 0];
  const cos = Math.cos(trace.turretYaw), sin = Math.sin(trace.turretYaw);
  const turretPoint = ([x, y, z]: Point): Point => [px + x * cos + z * sin, py + y, pz - x * sin + z * cos];
  ctx.lineWidth = .75;
  ctx.strokeStyle = '#72a7b6';
  ctx.fillStyle = '#42687766';
  for (const track of armor.trackShapes ?? []) {
    silhouette(ctx, track.poly.flatMap(([z, y]) => [project([track.x0, y, z]), project([track.x1, y, z])]));
  }
  silhouette(ctx, hull.map(project));
  silhouette(ctx, turret.map(point => project(turretPoint(point))));
  if (armor.gunPivot && armor.gunBarrel?.lengthM) {
    const [x, y, z] = armor.gunPivot;
    const length = armor.gunBarrel.lengthM;
    const near = project(turretPoint([x, y, z]));
    const far = project(turretPoint([x, y + Math.sin(trace.gunPitch) * length, z + Math.cos(trace.gunPitch) * length]));
    ctx.beginPath();
    ctx.lineWidth = 2;
    ctx.moveTo(near[0], near[1]);
    ctx.lineTo(far[0], far[1]);
    ctx.stroke();
  }
}

function drawView(
  ctx: CanvasRenderingContext2D,
  width: number,
  project: Project,
  trace: PenetrationPreview,
  armor: ArmorModel | undefined,
): void {
  ctx.setTransform(2, 0, 0, 2, 0, 0);
  ctx.clearRect(0, 0, width, VIEW_H);
  if (armor) drawArmor(ctx, project, armor, trace);
  const [x, y] = project(trace.entry);
  const [dx, dy, dz] = trace.direction;
  const pointAt = (t: number): Point => [trace.entry[0] + dx * t, trace.entry[1] + dy * t, trace.entry[2] + dz * t];
  const [sx, sy] = project(pointAt(-4));
  const [ex, ey] = project(pointAt(2.4));

  ctx.lineCap = 'round';
  ctx.lineWidth = 1.7;
  ctx.strokeStyle = '#ffdc9c';
  ctx.beginPath();
  ctx.moveTo(sx, sy);
  ctx.lineTo(x, y);
  ctx.stroke();
  ctx.strokeStyle = '#ffd666';
  ctx.setLineDash([3, 2]);
  ctx.beginPath();
  ctx.moveTo(x, y);
  ctx.lineTo(ex, ey);
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.fillStyle = '#fff6d8';
  ctx.beginPath();
  ctx.arc(x, y, 2.7, 0, Math.PI * 2);
  ctx.fill();

  for (const active of [false, true]) {
    for (const marker of trace.markers) {
      if ((marker.state !== 'intact') !== active) continue;
      const [mx, my] = project(marker.point);
      ctx.globalAlpha = active ? 1 : .55;
      ctx.fillStyle = colors[marker.state];
      if (marker.kind === 'module') ctx.fillRect(mx - 2.3, my - 2.3, 4.6, 4.6);
      else {
        ctx.beginPath();
        ctx.arc(mx, my, 2, 0, Math.PI * 2);
        ctx.fill();
      }
      if (!active) continue;
      ctx.strokeStyle = '#fff1d6';
      ctx.lineWidth = .85;
      ctx.beginPath();
      ctx.arc(mx, my, 4.8, 0, Math.PI * 2);
      ctx.stroke();
    }
  }
  ctx.globalAlpha = 1;
}

export function createLivePenetrationPreview(parent: HTMLElement) {
  ensureStyle('cot-penetration-preview-style', CSS, 'surfaces');
  const root = markDatum(el('div', 'cot-penetration-preview', parent), 'penetration-preview');
  root.hidden = true;
  root.setAttribute('role', 'status');
  const header = el('header', '', root);
  const title = el('strong', '', header);
  const target = el('span', 'cp-target', header);
  const views = el('div', 'cp-views', root);
  views.setAttribute('aria-hidden', 'true');
  const view = (width: number, label: string) => {
    const box = el('div', 'cp-view', views);
    const canvas = el('canvas', '', box);
    canvas.width = width * 2;
    canvas.height = VIEW_H * 2;
    el('span', '', box).textContent = label;
    return canvas.getContext('2d');
  };
  const side = view(SIDE_W, t('shotInfo.previewSide'));
  const top = view(VIEW_H, t('shotInfo.previewTop'));
  const damage = el('div', 'cp-damage', root);
  let timer: ReturnType<typeof setTimeout> | null = null;
  const hide = (): void => {
    if (timer !== null) clearTimeout(timer);
    timer = null;
    root.hidden = true;
  };

  return {
    hide,
    show(specId: string, spec: PreviewVehicle, trace: PenetrationPreview, destroyed: boolean): boolean {
      if (!side || !top) return false;
      const projection = createShotDiagramProjection(spec, {
        topSize: VIEW_H, sideWidth: SIDE_W, sideHeight: VIEW_H,
        presentationAnchor: presentationAnchorFor(specId) || undefined,
        presentationProjection: presentationProjectionFor(specId) || undefined,
      });
      drawView(side, SIDE_W, p => projection.sidePoint(p[1], p[2]), trace, spec.armor);
      drawView(top, VIEW_H, p => projection.topPoint(p[0], p[2]), trace, spec.armor);
      const changed = trace.markers.filter(marker => marker.state !== 'intact')
        .sort((a, b) => Number(b.name === 'ammoRack') - Number(a.name === 'ammoRack')
          || Number(b.state === 'disabled') - Number(a.state === 'disabled'));
      const names = changed.slice(0, 2).map(marker => marker.kind === 'module'
        ? moduleName(marker.name) : t(`garage.crew.${marker.name}`));
      if (changed.length > names.length) names.push(`+${changed.length - names.length}`);
      const text = names.join(' · ');
      title.textContent = t(destroyed ? 'shotInfo.previewDestroyed' : 'shotInfo.previewPenetration');
      target.textContent = spec.name || specId;
      damage.textContent = text;
      damage.hidden = !text;
      root.dataset.destroyed = String(destroyed);
      root.hidden = false;
      if (timer !== null) clearTimeout(timer);
      timer = setTimeout(hide, VISIBLE_MS);
      return true;
    },
  };
}
