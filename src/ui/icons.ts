import { tankArtUrl } from './inlineArt.ts';

const icons = new Map<string, string>();

export const tankThumbUrl = (id: string): string => iconUrl(id, 'angle');

export function iconUrl(_id: string, view: string): string {
  const found = icons.get(view);
  if (found) return found;
  const color = view.startsWith('armor_') ? '#c99257' : view.startsWith('modules_') ? '#789ca4' : '#a9b09a';
  const url = tankArtUrl(view, color);
  icons.set(view, url);
  return url;
}

/**
 * Turn a DOM element into a tinted silhouette via CSS mask: the element's
 * background color shows through the icon's alpha. Give the element explicit
 * width/height in CSS.
 * @param {HTMLElement} el
 * @param {string} id tank id
 * @param {string} view icon view name
 * @param {string} color css background color (the tint)
 */
export function maskIcon(el: HTMLElement, id: string, view: string, color: string): void {
  const u = `url(${JSON.stringify(iconUrl(id, view))})`;
  const s = el.style;
  s.webkitMaskImage = u; s.maskImage = u;
  s.webkitMaskSize = 'contain'; s.maskSize = 'contain';
  s.webkitMaskRepeat = 'no-repeat'; s.maskRepeat = 'no-repeat';
  s.webkitMaskPosition = 'center'; s.maskPosition = 'center';
  s.background = color;
}
