# Brick Assembly Yard

[Play on GitHub Pages](https://idfaya.github.io/rail-yard-playtest/)

This is the standalone source for the one-battle Three.js playtest based on Claude of Tanks. It runs with one playable M48A5 and has no game server, Unity project, or parent checkout dependency.

## Build and play locally

Use Node.js 22.18+ or 24 and npm.

```sh
npm ci
npm test
npm run build
npm run preview
```

Open the preview server's `/rail-yard-playtest/` path. Build output is in `dist/`. The included WASM module is used by the local simulation. The web build does not require Rust.

The source lives on `source`. GitHub Pages serves the contents of `dist/` from `main`. Publish the build output to the root of `main` to update the existing URL. The preview assembles its runtime entirely from this repository and the dependencies pinned in `package-lock.json`.

See [NOTICE](NOTICE.md), [the license policy](LICENSE-POLICY.md), and [third-party attribution](docs/ATTRIBUTION.md).

The browser generates the terrain material maps, particle sheets, and loading-screen illustration. The illustration uses the same yard layout as the battle. The asset directory retains recorded audio, the specialized volume-effect atlases, and interface media.
