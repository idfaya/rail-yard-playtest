import { BRICK_YARD_HALF_EXTENT_M } from '../../sim/matchRuleset.ts';
import { YARD_DEPLOYMENT } from '../../sim/brickYardLayout.ts';
import railyard from './railyard.ts';

// The level uses the original terrain sampler and combat engine. The board
// owns the visible geometry; the parent map supplies the lighting and services.
const HALF = BRICK_YARD_HALF_EXTENT_M;
export const brickYardConfig = {
  ...railyard,
  name: 'Brick Assembly Yard',
  blurb: 'Defend the base through a grid of breakable brick lanes.',
  // A light deck keeps the sun and the red brick readable, with clear air across the playfield.
  clouds: { ...railyard.clouds, coverage: 0.24 },
  sky: {
    ...railyard.sky,
    sunElevationDeg: 42, sunAzimuthDeg: 236,
    sunIntensity: 2.25, sunColorHex: 0xfff5e8, postExposure: 0.86,
    skyIntensity: 1.08, skyChroma: 0.30, rayleigh: 0.82, turbidity: 6.2, envIntensity: 0.21,
    fogDensity: 0, fogTintHex: 0xb8bdc5,
    cloudOpacity: 0.58, cloudOpacity2: 0.20, cloudTintHex: 0xececef,
    // Lift the alley shadows with neutral fill so brick and asphalt stay legible.
    shadeHex: 0xc5beb4, hemiIntensity: 0.70, fillIntensity: 0.42,
    lighting: { ...railyard.sky.lighting, groundAlbedoHex: 0x827972, skyLight: 0.88 },
    atmosphere: {
      ...railyard.sky.atmosphere,
      horizonTintHex: 0xc9cbce, horizonTintAmount: 0.60,
      zenithTintHex: 0xa1acc0, zenithTintAmount: 0.50,
    },
  },
  terrain: {
    ...railyard.terrain,
    hillScale: 0, microScale: 0,
    village: { x0: -HALF, x1: HALF, z0: -HALF, z1: HALF, cx: 0, cz: 0, feather: 14, flatten: 1, relief: 0 },
    railSpurs: [],
    hardstands: [{ x: 0, z: 0, width: 2 * HALF, length: 2 * HALF, yawDeg: 0, grade: 0, level: 0 }],
    landforms: [],
  },
  spawns: {
    player: YARD_DEPLOYMENT.alpha[0],
    enemies: [...YARD_DEPLOYMENT.bravo],
  },
  vegetation: {
    ...railyard.vegetation,
    clusterCount: 0, loneCount: 0, grassDensity: 0, bushCount: 0, authoredTrees: [],
  },
  props: {
    ...railyard.props,
    town: { x0: -HALF, x1: HALF, z0: -HALF, z1: HALF, cx: 0, cz: 0 },
    plan: [], townPlan: [], townRowPlan: [], townLightPlan: [], plannedSites: [], tacticalBeats: [],
    gardenFences: undefined, inhabit: undefined, wallRuns: [],
    plannedSiteTwins: undefined, rotationalCentre: undefined,
    tankWrecks: undefined, sandbagLines: 0, hedgehogs: 0,
    rocks: 0, outcrops: 0, craters: 0, wrecks: 0, rubblePiles: 0,
    curbs: false, fences: false, telegraph: false, carts: false, logs: false, townCraters: false,
    lampposts: false, hayCrates: false,
  },
};
