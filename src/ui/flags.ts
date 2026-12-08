import { flagIconCode } from './flagCodes.ts';
import { svgData } from './inlineArt.ts';

const codes = new Map<string, string>();

export function flagIconUrl(nation: string): string {
  const code = flagIconCode(nation);
  const existing = codes.get(code);
  if (existing) return existing;
  let art: string;
  if (code === 'us') {
    const stripes = Array.from({ length: 7 }, (_, i) => `<rect y="${i * 60 / 13}" width="40" height="${30 / 13}" fill="#bb3c4c"/>`).join('');
    const stars = Array.from({ length: 12 }, (_, i) => `<circle cx="${2 + i % 4 * 4.3}" cy="${2 + Math.floor(i / 4) * 4.5}" r=".75" fill="#fff"/>`).join('');
    art = `<rect width="40" height="30" fill="#f3efea"/>${stripes}<rect width="18" height="16" fill="#34447c"/>${stars}`;
  } else if (code === 'cn') {
    art = '<rect width="40" height="30" fill="#c62e2c"/><path fill="#f7d960" d="m10 4 1.5 4.5h4.8l-3.9 2.8 1.5 4.5-3.9-2.8-3.9 2.8 1.5-4.5-3.9-2.8h4.8z"/>';
  } else {
    art = `<rect width="40" height="30" rx="4" fill="#444c53"/><text x="20" y="20" fill="#eee" font-size="12" font-family="sans-serif" text-anchor="middle">${code.toUpperCase()}</text>`;
  }
  const url = svgData('0 0 40 30', art);
  codes.set(code, url);
  return url;
}

export function flagIconHTML(nation: string, width = 24, height = 0): string {
  const w = Number.isFinite(width) && width > 0 ? Math.round(width) : 24;
  const h = Number.isFinite(height) && height > 0 ? Math.round(height) : Math.round(w * 0.75);
  return `<img class="cot-flag" src="${flagIconUrl(nation)}" width="${w}" height="${h}" data-country-code="${flagIconCode(nation)}" alt="" aria-hidden="true" draggable="false">`;
}
