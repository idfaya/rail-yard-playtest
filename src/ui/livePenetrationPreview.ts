import type { PenetrationPreview } from '../game/penetrationPreview.ts';
import { createElement as el, markDatum } from './dom.ts';
import type { ArmorModel } from '../sim/armor.ts';
import { t } from './i18n.ts';
import { moduleName } from './moduleRegistry.ts';
import { drawPenetrationCutaway } from './penetrationCutaway.ts';
import type { ShotDiagramSpec } from './shotDiagramProjection.ts';
import { ensureStyle } from './styleLayers.ts';

const VISIBLE_MS = 2700;
const WIDTH = 234, HEIGHT = 106;
const CSS = `
.cot-penetration-preview[hidden]{display:none}
.cot-penetration-preview{position:absolute;top:max(61px,calc(env(safe-area-inset-top) + 52px));
  right:max(12px,env(safe-area-inset-right));width:min(248px,44vw);box-sizing:border-box;
  padding:8px;border-radius:8px;border:1px solid #526e78;background:#101b22f2;color:#f1f6f7;
  box-shadow:0 3px 12px #0006;pointer-events:none;font:600 11px/1.2 system-ui,sans-serif;
  animation:cot-penetration-in .16s ease-out both}
.cot-penetration-preview[data-destroyed=true]{border-color:#ff916d}
.cot-penetration-preview header{display:flex;align-items:center;justify-content:space-between;gap:6px;margin-bottom:5px}
.cot-penetration-preview strong{color:#ffcc85;letter-spacing:.06em;text-transform:uppercase}
.cot-penetration-preview .cp-target,.cot-penetration-preview .cp-damage{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.cot-penetration-preview .cp-target{color:#aec1c8;text-align:right;font-weight:500}
.cot-penetration-preview .cp-view{position:relative;aspect-ratio:2.2;
  background:radial-gradient(ellipse at 50% 60%,#1c333b,#081419 77%);
  border:1px solid #49606a66;border-radius:4px;overflow:hidden}
.cot-penetration-preview canvas{position:absolute;inset:0;width:100%;height:100%}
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

export function createLivePenetrationPreview(parent: HTMLElement) {
  ensureStyle('cot-penetration-preview-style', CSS, 'surfaces');
  const root = markDatum(el('div', 'cot-penetration-preview', parent), 'penetration-preview');
  root.hidden = true;
  root.setAttribute('role', 'status');
  const header = el('header', '', root);
  const title = el('strong', '', header);
  const target = el('span', 'cp-target', header);
  const view = el('div', 'cp-view', root);
  view.setAttribute('aria-hidden', 'true');
  const context = () => {
    const canvas = el('canvas', '', view);
    canvas.width = WIDTH * 2;
    canvas.height = HEIGHT * 2;
    const ctx = canvas.getContext('2d');
    ctx?.scale(2, 2);
    return ctx;
  };
  const model = context();
  const trajectory = context();
  const damage = el('div', 'cp-damage', root);
  let timer: ReturnType<typeof setTimeout> | null = null;
  let frame: number | null = null;

  const cancelPlayback = (): void => {
    if (timer !== null) clearTimeout(timer);
    if (frame !== null) cancelAnimationFrame(frame);
    timer = null;
    frame = null;
  };
  const hide = (): void => {
    cancelPlayback();
    root.hidden = true;
  };

  return {
    hide,
    show(specId: string, spec: PreviewVehicle, trace: PenetrationPreview, destroyed: boolean): boolean {
      if (!model || !trajectory || !spec.armor) return false;
      cancelPlayback();
      const drawTrajectory = drawPenetrationCutaway(model, { ...spec, armor: spec.armor }, trace, WIDTH, HEIGHT);
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) drawTrajectory(trajectory, 420);
      else {
        const start = performance.now();
        const update = (now: number): void => {
          const elapsed = Math.max(0, now - start);
          drawTrajectory(trajectory, elapsed);
          frame = elapsed < 420 ? requestAnimationFrame(update) : null;
        };
        update(start);
      }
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
      timer = setTimeout(hide, VISIBLE_MS);
      return true;
    },
  };
}
