export function svgData(viewBox: string, body: string): string {
  return `data:image/svg+xml;base64,${btoa(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${viewBox}">${body}</svg>`)}`;
}

const tankSide = '<path d="M15 39h68l11 10-6 12H18L7 50zM27 38l5-13 26-5 14 6 6 13zM65 28l48-5v5l-43 5z"/>';
const tankTop = '<path d="M27 22h13v81H27zm53 0h13v81H80zM41 28h38v69H41zM45 45l7-14h16l7 14v24H45zM57 7h6v37h-6z"/>';
const tankFront = '<path d="M17 63l10-9h66l10 9v32H17zM36 54l7-22h34l7 22zM56 35h8v24h-8z"/>';

export function tankArtUrl(view: string, color = '#a9b09a'): string {
  const top = view.includes('top');
  const front = view.includes('front');
  const outline = top ? tankTop : front ? tankFront : tankSide;
  const fill = view.includes('silhouette') ? '#fff' : color;
  const wheels = top || front || view.includes('silhouette') ? '' :
    [20, 32, 44, 56, 68, 80].map(x => `<circle cx="${x}" cy="51" r="4.6" fill="#424842"/>`).join('');
  return svgData(top || front ? '0 0 120 112' : '0 0 120 68', `<g fill="${fill}">${outline}</g>${wheels}`);
}

export const yardMarkUrl = svgData('0 0 120 120', `<rect width="120" height="120" rx="26" fill="#151b1d"/>
<path d="M8 18h38v11H8zm43 0h38v11H51zm-31 16h38v11H20zm43 0h38v11H63z" fill="#985740"/>
<g transform="translate(2 40)" fill="#e5bd78">${tankSide}</g>`);
