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

Open the preview server's `/rail-yard-playtest/` path. Build output is in `dist/`. The local simulation uses its TypeScript implementation.

The source lives on `source`. GitHub Pages serves the contents of `dist/` from `main`. After the tests and production build pass, publish the build output to the root of `main` and verify the updated version at the existing URL. The preview assembles its runtime entirely from this repository and the dependencies pinned in `package-lock.json`.

See [NOTICE](NOTICE.md), [the license policy](LICENSE-POLICY.md), and [third-party attribution](docs/ATTRIBUTION.md).

The browser synthesizes the terrain, volume and particle atlases, loader art, tactical plates, tank icons, and combat sounds. Crew radio uses an installed local voice when the browser exposes one. Generated radio tones and localized captions cover systems without a local voice. Typography uses system fonts. The versioned build checks that its bundle contains only JavaScript and CSS alongside HTML and the generated web manifest.
