import { CAPTION_SCRIPT } from '../audio/captionScript.generated.ts';
import type { EventBus } from '../game/stateCore.ts';
import { getLocale } from './i18n.ts';

interface RadioCue {
  readonly kind: string;
  readonly id: string;
  readonly take: number | null;
  readonly holdS: number;
}

export function installYardRadioCaptions(bus: EventBus): void {
  const caption = document.createElement('div');
  caption.setAttribute('role', 'status');
  caption.hidden = true;
  caption.className = 'cot-yard-radio-caption';
  caption.style.cssText = 'position:fixed;z-index:31;left:50%;bottom:24%;transform:translateX(-50%);'
    + 'max-width:60vw;padding:.3rem .6rem;background:#111820df;color:#fff;font:600 13px/1.3 system-ui;'
    + 'border-radius:3px;text-align:center;pointer-events:none';
  document.body.append(caption);
  let expiry: ReturnType<typeof setTimeout> | undefined;
  bus.on('audio:caption', payload => {
    const cue = payload as RadioCue;
    if (cue.kind !== 'radio') return;
    const lines = CAPTION_SCRIPT[cue.id]?.[getLocale()];
    if (!lines?.length) return;
    caption.textContent = lines[cue.take ?? 0] ?? lines[0];
    caption.hidden = false;
    clearTimeout(expiry);
    expiry = setTimeout(() => { caption.hidden = true; }, Math.min(4000, cue.holdS * 1000));
  });
}
