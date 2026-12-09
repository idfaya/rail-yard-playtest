import * as THREE from 'three';

interface SurfaceMaps {
  readonly albedo: THREE.DataTexture;
  readonly properties: THREE.DataTexture;
}

type Texel = {
  r: number; g: number; b: number; height: number; roughness: number; metalness: number;
};

const clamp = (n: number): number => Math.max(0, Math.min(1, n));
const mix = (a: number, b: number, w: number): number => a + (b - a) * w;

function smooth(lo: number, hi: number, n: number): number {
  const t = clamp((n - lo) / (hi - lo));
  return t * t * (3 - 2 * t);
}

function hash(x: number, y: number, seed: number): number {
  let bits = Math.imul(x, 374761393) ^ Math.imul(y, 668265263) ^ seed;
  bits = Math.imul(bits ^ bits >>> 13, 1274126177);
  return ((bits ^ bits >>> 16) >>> 0) / 4294967296;
}

// Coordinates repeat at the texture edges. Use separate grid frequencies
// for wear, grain and pigments so an individual texel does not become noise.
function grain(u: number, v: number, nx: number, ny: number, seed: number): number {
  const x = u * nx, y = v * ny;
  const ix = Math.floor(x), iy = Math.floor(y);
  const i = ix % nx, j = iy % ny, ni = (i + 1) % nx, nj = (j + 1) % ny;
  const a = smooth(0, 1, x - ix), b = smooth(0, 1, y - iy);
  return mix(mix(hash(i, j, seed), hash(ni, j, seed), a), mix(hash(i, nj, seed), hash(ni, nj, seed), a), b);
}

function texture(bytes: Uint8Array, width: number, height: number, name: string, colorSpace: string): THREE.DataTexture {
  const tex = new THREE.DataTexture(bytes, width, height);
  tex.name = name;
  tex.colorSpace = colorSpace;
  tex.magFilter = THREE.LinearFilter;
  tex.minFilter = THREE.LinearMipmapLinearFilter;
  tex.generateMipmaps = true;
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}

function bakeSurface(name: string, width: number, height: number, paint: (u: number, v: number, texel: Texel) => void): SurfaceMaps {
  const color = new Uint8Array(width * height * 4);
  const property = new Uint8Array(color.length);
  const texel: Texel = { r: 0, g: 0, b: 0, height: 0, roughness: 1, metalness: 0 };
  for (let y = 0; y < height; y++) {
    const v = (y + 0.5) / height;
    for (let x = 0; x < width; x++) {
      const u = (x + 0.5) / width;
      paint(u, v, texel);
      const i = (y * width + x) * 4;
      color[i] = 255 * clamp(texel.r / 255);
      color[i + 1] = 255 * clamp(texel.g / 255);
      color[i + 2] = 255 * clamp(texel.b / 255);
      color[i + 3] = 255;
      // Three's bump, roughness and metalness maps read R, G and B respectively.
      property[i] = 255 * clamp(texel.height);
      property[i + 1] = 255 * clamp(texel.roughness);
      property[i + 2] = 255 * clamp(texel.metalness);
      property[i + 3] = 255;
    }
  }
  return {
    albedo: texture(color, width, height, `yard-${name}-albedo`, THREE.SRGBColorSpace),
    properties: texture(property, width, height, `yard-${name}-properties`, THREE.NoColorSpace),
  };
}

export function bakeMasonry(widthM: number, heightM: number): SurfaceMaps {
  const columns = Math.round(widthM / 0.35);
  // A running bond needs an even number of courses at the vertical wrap.
  const courses = 2 * Math.round(heightM / 0.248);
  const brickWidth = widthM / columns;
  const courseHeight = heightM / courses;
  // Keep brick and mortar resolution per metre as the wall spans a larger tile.
  const pixelsPerMetre = 768 / 4.5;
  return bakeSurface('masonry', Math.round(pixelsPerMetre * widthM), Math.round(pixelsPerMetre * heightM), (u, v, out) => {
    const joints = grain(u, v, 64, 51, 3918) - 0.5;
    const bed = v * courses + joints * 0.075;
    const row = Math.floor(bed);
    const head = u * columns + (row & 1) * 0.5 + (hash(0, row, 1616) - 0.5) * 0.065 + joints * 0.04;
    const column = Math.floor(head);
    const uIn = head - column, vIn = bed - row;
    const jointM = Math.min(Math.min(uIn, 1 - uIn) * brickWidth, Math.min(vIn, 1 - vIn) * courseHeight);

    const pores = grain(u, v, 169, 173, 7774);
    const firedGrain = grain(u, v, 88, 126, 18111);
    const burn = hash((column + columns) % columns, (row + courses) % courses, 8962);
    const wear = grain(u, v, 27, 42, 7638);
    const flake = smooth(0.63, 0.91, wear) * (0.32 + pores * 0.68);
    const face = smooth(0.0030, 0.0085 + flake * 0.0025, jointM);
    const wash = grain(u, v, 13, 7, 9221) * 0.57 + grain(u, v, 4, 5, 911) * 0.43;
    const dust = (1 - smooth(0.04, 0.68, v * heightM)) * (0.38 + wash * 0.62);
    const brickTone = 27 * (burn - 0.5) + 11 * (firedGrain - 0.5) + 7 * (pores - 0.5);
    const chalk = smooth(0.55, 0.83, wash) * 0.18 + flake * 0.13 + dust * 0.62;
    const mortarTone = 14 * (pores - 0.5) + 15 * (wash - 0.5);
    const cavity = 0.94 + 0.06 * smooth(0.003, 0.042, jointM);
    out.r = mix(124 + mortarTone, mix(130 + brickTone, 150, chalk), face) * cavity;
    out.g = mix(104 + mortarTone, mix(61 + brickTone * 0.74, 114, chalk), face) * cavity;
    out.b = mix(90 + mortarTone, mix(44 + brickTone * 0.58, 93, chalk), face) * cavity;
    out.height = mix(0.22 + pores * 0.04, 0.54 + firedGrain * 0.09 + pores * 0.05 - flake * 0.06, face);
    out.roughness = mix(0.97, 0.87 + pores * 0.09, face);
    out.metalness = 0;
  });
}

/** Small ambient-contact mask for the ground under the masonry. */
export function bakeMasonryContact(): THREE.DataTexture {
  const size = 64;
  const pixels = new Uint8Array(size * size * 4);
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const edge = Math.min(x + 0.5, y + 0.5, size - x - 0.5, size - y - 0.5) / size;
      const i = (y * size + x) * 4;
      pixels[i] = pixels[i + 1] = pixels[i + 2] = 255;
      pixels[i + 3] = 255 * smooth(0, 0.095, edge);
    }
  }
  return texture(pixels, size, size, 'yard-masonry-contact', THREE.NoColorSpace);
}

export function bakeConcrete(): SurfaceMaps {
  return bakeSurface('concrete', 384, 384, (u, v, out) => {
    const pores = grain(u, v, 127, 121, 7719);
    const stone = grain(u, v, 51, 46, 537);
    const wear = grain(u, v, 9, 8, 221);
    const tone = 126 + 35 * (pores - 0.5) + 27 * (stone - 0.5) + 28 * (wear - 0.5);
    out.r = tone + 5;
    out.g = tone;
    out.b = tone - 9;
    out.height = 0.39 + pores * 0.14 + stone * 0.08;
    out.roughness = 0.92 + pores * 0.055;
    out.metalness = 0;
  });
}

export function bakeAsphalt(): SurfaceMaps {
  return bakeSurface('asphalt', 512, 512, (u, v, out) => {
    const aggregate = grain(u, v, 174, 167, 1441);
    const grit = grain(u, v, 302, 289, 313);
    const patches = grain(u, v, 7, 8, 553);
    const traffic = grain(u, v, 28, 13, 697);
    const dust = smooth(0.45, 0.81, patches * 0.65 + traffic * 0.35);
    const wear = smooth(0.55, 0.92, aggregate) * (0.7 + 0.31 * grit);
    const fracture = Math.abs(grain(u, v, 20, 18, 1969) - 0.47 + 0.084 * (traffic - 0.5));
    const cracks = (1 - smooth(0.006, 0.016, fracture)) * smooth(0.56, 0.83, patches);
    const tone = 79 + (aggregate - 0.5) * 8 + grit * 8 + wear * 6 + dust * 7 - cracks * 11;
    out.r = tone + 2 + dust * 3;
    out.g = tone + dust * 2;
    out.b = tone - 2;
    out.height = 0.43 + aggregate * 0.12 + grit * 0.045 + wear * 0.055 - cracks * 0.09;
    out.roughness = 0.93 + dust * 0.03 + grit * 0.025;
    out.metalness = 0;
  });
}

export function bakeRolledSteel(): SurfaceMaps {
  return bakeSurface('steel', 512, 256, (u, v, out) => {
    const oxide = grain(u, v, 13, 15, 714);
    const patina = grain(u, v, 53, 47, 1640);
    const brushing = grain(u, v, 148, 8, 93);
    const scratchNoise = grain(u, v, 221, 24, 5456);
    const score = smooth(0.77, 0.96, scratchNoise) * smooth(0.30, 0.83, patina);
    const edge = Math.min(u, 1 - u, v, 1 - v);
    const wear = (1 - smooth(0.005, 0.054, edge)) * smooth(0.20, 0.86, patina);
    const rust = smooth(0.61, 0.9, oxide * 0.65 + patina * 0.35 + wear * 0.1) * 0.84;
    const sheet = u * 3;
    const weld = 1 - smooth(0.004, 0.013, Math.abs(sheet - Math.round(sheet)));
    const shine = 42 * wear + 47 * score;
    const tone = 103 + 18 * (patina - 0.5) + 15 * (brushing - 0.5) + shine - 12 * weld;
    out.r = mix(tone - 4, 118 + patina * 16, rust);
    out.g = mix(tone + 9, 72 + patina * 12, rust);
    out.b = mix(tone + 16, 48 + patina * 11, rust);
    out.height = 0.48 + brushing * 0.11 + rust * 0.06 + weld * 0.18 - score * 0.13;
    out.roughness = 0.49 + rust * 0.29 - wear * 0.13 - score * 0.15 + 0.08 * patina;
    out.metalness = 0.67 + wear * 0.30 + score * 0.21 - rust * 0.57;
  });
}
