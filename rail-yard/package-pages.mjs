import { cp, mkdir, readdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { yardMarkUrl } from '../src/ui/inlineArt.ts';

const [buildArg, outputArg] = process.argv.slice(2);
if (!buildArg || !outputArg) throw new Error('Pass the preview build and a new package directory');
const build = resolve(buildArg);
const output = resolve(outputArg);
const project = fileURLToPath(new URL('..', import.meta.url));
const html = await readFile(resolve(build, 'index.html'), 'utf8');
if (!html.includes('<title>Brick Assembly Yard</title>')) throw new Error('The input must be the dedicated preview build');

await mkdir(output);
const copy = async (source, target) => {
  const destination = resolve(output, target);
  await mkdir(dirname(destination), { recursive: true });
  await cp(source, destination, { recursive: true, force: false, errorOnExist: true });
};

for (const asset of await readdir(resolve(build, 'assets'))) {
  if (!/\.(?:js|css)$/.test(asset)) throw new Error(`Unexpected non-code build asset: ${asset}`);
}
const page = html.replace(/(["'])\/assets\//g, '$1/rail-yard-playtest/assets/')
  .replace('</head>', `<link rel="icon" href="${yardMarkUrl}"></head>`);
await Promise.all([
  writeFile(resolve(output, 'index.html'), page),
  copy(resolve(build, 'assets'), 'assets'),
  ...['LICENSE', 'NOTICE.md', 'LICENSE-POLICY.md', 'LICENSES', 'docs/ATTRIBUTION.md']
    .map(path => copy(resolve(project, path), path)),
  copy(resolve(project, 'node_modules/three/LICENSE'), 'THREE-LICENSE.txt'),
]);

await writeFile(resolve(output, 'site.webmanifest'), JSON.stringify({
  name: 'Brick Assembly Yard',
  short_name: 'Brick Yard',
  id: './',
  start_url: './',
  scope: './',
  display: 'standalone',
  background_color: '#151b1d',
  theme_color: '#151b1d',
  icons: [{ src: yardMarkUrl, sizes: 'any', type: 'image/svg+xml' }],
}, null, 2) + '\n');
await writeFile(resolve(output, '.nojekyll'), '');
