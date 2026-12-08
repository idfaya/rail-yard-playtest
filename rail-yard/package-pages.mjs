// Package the fixed Brick Assembly Yard entry and its runtime assets for GitHub Pages.
// Usage: node rail-yard/package-pages.mjs <Vite output> <new package directory>
import { cp, mkdir, readFile, readdir, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const [buildArg, outputArg] = process.argv.slice(2);
if (!buildArg || !outputArg) throw new Error('Pass the preview build and a new package directory');
const build = resolve(buildArg);
const output = resolve(outputArg);
const project = fileURLToPath(new URL('..', import.meta.url));
const publicRoot = resolve(project, 'public');
const html = await readFile(resolve(build, 'index.html'), 'utf8');
const pageBase = '/rail-yard-playtest/';
const pageHtml = html.replace(/(["']|url\()\/(?=(?:assets|audio|brand|fonts|fx|icons|maps|media|minimaps|textures)\/)/g, `$1${pageBase}`);
if (!html.includes('<title>Brick Assembly Yard</title>')) throw new Error('The input must be the dedicated preview build');

await mkdir(output); // refuse to overwrite a package or an existing deployment
const copy = async (source, target) => {
  const destination = resolve(output, target);
  await mkdir(dirname(destination), { recursive: true });
  await cp(source, destination, { recursive: true, force: false, errorOnExist: true });
};
const copyPublic = path => copy(resolve(publicRoot, path), path);

await Promise.all([
  writeFile(resolve(output, 'index.html'), pageHtml),
  copy(resolve(build, 'assets'), 'assets'),
  ...[
    'audio', 'fonts', 'fx', 'textures/garage', 'favicon.ico', 'apple-touch-icon.png',
    'media/site50-r14/stills/s21-fields-assault-boot.webp', 'minimaps/objectives.json',
  ].map(copyPublic),
]);
for (const path of ['LICENSE', 'NOTICE.md', 'LICENSE-POLICY.md', 'LICENSES', 'docs/ATTRIBUTION.md']) {
  await copy(resolve(project, path), path);
}
await copy(resolve(project, 'node_modules/three/LICENSE'), 'THREE-LICENSE.txt');

const brand = [
  'favicon.svg', 'favicon-32.png', 'favicon-192.png', 'icon-192.png', 'icon-512.png',
  'mark.svg', 'mark-motion.svg', 'lockup-boot.svg', 'kevin-liu.jpg', 'mstile-150.png', 'mstile-310.png',
  'partners/general-translation.png',
];
for (const name of brand) await copyPublic(`brand/${name}`);

// Railyard's terrain palette and the Verdant startup fallback.
for (const set of ['Grass004', 'Ground071', 'PavingStones046', 'Rock058']) {
  for (const layer of ['AmbientOcclusion', 'Color', 'NormalGL', 'Roughness']) {
    await copyPublic(`textures/terrain/${set}_1K-JPG_${layer}.webp`);
  }
}

for (const map of ['railyard', 'verdant']) {
  for (const dir of ['maps', 'maps/cards', 'maps/thumbs', 'minimaps']) await copyPublic(`${dir}/${map}.webp`);
}

const tank = 'm48a5_patton';
const icons = await readdir(resolve(publicRoot, 'icons'), { withFileTypes: true });
for (const icon of icons) if (icon.isFile() && icon.name.startsWith(`${tank}_`)) await copyPublic(`icons/${icon.name}`);
await copyPublic(`icons/thumbs/${tank}_angle.webp`);

const browserConfig = await readFile(resolve(publicRoot, 'browserconfig.xml'), 'utf8');
await writeFile(resolve(output, 'browserconfig.xml'), browserConfig.replaceAll('src="/brand/', 'src="./brand/'));
await copyPublic('site.webmanifest');
await writeFile(resolve(output, '.nojekyll'), '');
