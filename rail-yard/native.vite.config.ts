import { resolve } from 'node:path';
import { defineConfig, type Plugin } from 'vite';
import originalGame from '../vite.config.ts';

const base = '/rail-yard-playtest/';
const runtimeRoots = 'audio|brand|fonts|fx|icons|maps|media|minimaps|textures';
const runtimePath = new RegExp('(["\'`])/(?=(?:' + runtimeRoots + ')/)', 'g');
const runtimeUrl = (source: string) => source.replace(runtimePath, `$1${base}`);

function pagesRuntimePaths(): Plugin {
  return {
    name: 'brick-yard-pages-paths',
    apply: 'build',
    renderChunk(code) {
      const updated = runtimeUrl(code);
      return updated === code ? null : { code: updated, map: null };
    },
    transformIndexHtml: {
      order: 'post',
      handler: html => runtimeUrl(html)
        .replace(/<title>[^<]*<\/title>/, '<title>Brick Assembly Yard</title>')
        .replace(/<!--cot:bootnav-->[\s\S]*?<!--\/cot:bootnav-->/, ''),
    },
  };
}

// The standalone preview serves a single entry at the Vite base path.
const soloPlugins = (originalGame.plugins ?? []).filter(
  plugin => !plugin || !('name' in plugin)
    || (plugin.name !== 'cot-mp-collision-manifests' && plugin.name !== 'cot-routes'),
);

export default defineConfig({
  ...originalGame,
  base,
  plugins: [...soloPlugins, pagesRuntimePaths()],
  worker: {
    ...originalGame.worker,
    plugins: () => [...(originalGame.worker?.plugins?.() ?? []), pagesRuntimePaths()],
  },
  build: {
    ...originalGame.build,
    outDir: 'dist/brick-yard-native',
    copyPublicDir: false,
    rollupOptions: {
      ...originalGame.build?.rollupOptions,
      input: { main: resolve('index.html') },
    },
  },
});
