import { YARD_ROWS, yardBrickColumns } from '../sim/brickYardLayout.ts';

const CELL = 38;
const BOARD_SIZE = YARD_ROWS.length * CELL;
const LEFT = (900 - BOARD_SIZE) / 2;
const TOP = (560 - BOARD_SIZE) / 2;
const TILE_COLORS: Readonly<Record<string, string>> = {
  S: '#6d7a83', W: '#284a59', F: '#4e573d', I: '#899c9b',
  R: '#6e6050', X: '#554b42', H: '#e5bc77',
};

function tileSvg(tile: string, col: number, row: number): string {
  const x = LEFT + col * CELL;
  const y = TOP + row * CELL;
  if (tile === 'B') {
    return yardBrickColumns(col, row).map((height, index) => {
      if (height === 0) return '';
      return `<rect x="${x + index * CELL / 2 + 2}" y="${y + 2}" width="16" height="34" rx="2" fill="${height === 2 ? '#9e5945' : '#704237'}"/>`;
    }).join('');
  }
  return `<rect x="${x + 2}" y="${y + 2}" width="34" height="34" rx="2" fill="${TILE_COLORS[tile] ?? '#2b3034'}"/>`;
}

let art: string | undefined;

export function yardMapArtUrl(): string {
  if (art) return art;
  const tiles = YARD_ROWS.map((row, z) => Array.from(row, (tile, x) => tileSvg(tile, x, z)).join('')).join('');
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 560">
<defs><radialGradient id="light"><stop stop-color="#313738"/><stop offset="1" stop-color="#101418"/></radialGradient></defs>
<path fill="url(#light)" d="M0 0h900v560H0z"/>
<rect x="${LEFT - 5}" y="${TOP - 5}" width="${BOARD_SIZE + 10}" height="${BOARD_SIZE + 10}" fill="#181d20" stroke="#606060"/>
${tiles}
</svg>`;
  art = `data:image/svg+xml;base64,${btoa(svg)}`;
  return art;
}

let minimap: string | undefined;
export function yardMinimapArtUrl(): string {
  if (minimap) return minimap;
  const tiles = YARD_ROWS.map((row, z) => Array.from(row, (tile, x) => tileSvg(tile, x, z)).join('')).join('');
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${LEFT} ${TOP} ${BOARD_SIZE} ${BOARD_SIZE}">${tiles}</svg>`;
  return minimap = `data:image/svg+xml;base64,${btoa(svg)}`;
}
