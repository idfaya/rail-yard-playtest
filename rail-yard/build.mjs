import { execFileSync } from 'node:child_process';
import { mkdtemp, rename, rm } from 'node:fs/promises';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { build } from 'vite';

const root = fileURLToPath(new URL('..', import.meta.url));
process.chdir(root);
process.env.VITE_BRICK_YARD_PREVIEW = '1';
process.env.VITE_PUBLIC_BUILD = '1';
process.env.VITE_SELF_HOSTED = '1';

const staging = await mkdtemp(resolve(root, '.rail-yard-build-'));
try {
  const bundle = resolve(staging, 'bundle');
  const pages = resolve(staging, 'pages');
  await build({
    root,
    configFile: resolve(root, 'rail-yard/native.vite.config.ts'),
    build: { outDir: bundle },
  });
  execFileSync(process.execPath, ['rail-yard/package-pages.mjs', bundle, pages], { stdio: 'inherit' });
  await rm(resolve(root, 'dist'), { recursive: true, force: true });
  await rename(pages, resolve(root, 'dist'));
} finally {
  await rm(staging, { recursive: true, force: true });
}
