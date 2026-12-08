import * as THREE from 'three';

interface Layout {
  readonly columns: number;
  readonly rowsPerBand: number;
  readonly frames: number;
  readonly tile: number;
  readonly bands: number;
}

const clamp = (n: number): number => Math.max(0, Math.min(1, n));
const byte = (n: number): number => Math.round(255 * clamp(n));

function hash(x: number, y: number, seed: number): number {
  let bits = Math.imul(x, 374761393) ^ Math.imul(y, 668265263) ^ seed;
  bits = Math.imul(bits ^ bits >>> 13, 1274126177);
  return ((bits ^ bits >>> 16) >>> 0) / 4294967296;
}

function noise(x: number, y: number, seed: number): number {
  const i = Math.floor(x), j = Math.floor(y);
  let u = x - i, v = y - j;
  u *= u * (3 - 2 * u);
  v *= v * (3 - 2 * v);
  const a = hash(i, j, seed), b = hash(i + 1, j, seed);
  const c = hash(i, j + 1, seed), d = hash(i + 1, j + 1, seed);
  return a + (b - a) * u + (c + (d - c) * u - a - (b - a) * u) * v;
}

function densityFrame(out: Float32Array, tile: number, band: number, age: number): void {
  const growth = Math.sqrt(age);
  const seed = 9173 + band * 3157;
  const lobes = Array.from({ length: 7 }, (_, i) => {
    const angle = i * 2.399963 + (hash(i, 8, seed) - 0.5) * 0.67 + age * (i % 2 ? 0.36 : -0.3);
    const radius = (0.17 + growth * 0.23) * (i === 0 ? 0.18 : 0.7 + hash(i, 3, seed) * 0.55);
    const x = Math.cos(angle) * radius;
    const y = Math.sin(angle) * radius * 0.86 + growth * (band === 0 ? 0.098 : 0.036);
    const width = (0.41 + hash(i, 7, seed) * 0.21) * (band ? 1.17 : 1);
    const height = (0.42 + hash(i, 4, seed) * 0.19) * (band ? 0.91 : 1);
    return [x, y, 1 / (width * width), 1 / (height * height), i === 0 ? 1.16 : 0.62] as const;
  });

  for (let y = 0; y < tile; y++) {
    const v = (y + 0.5) * 2 / tile - 1;
    for (let x = 0; x < tile; x++) {
      const u = (x + 0.5) * 2 / tile - 1;
      const wind = (noise(u * 2.8 + age * 0.29, v * 2.6 - age * 1.03, seed) - 0.5) * (0.37 + 0.1 * growth);
      const roll = (noise(u * 3.1 + 11, v * 3.3 - age * 0.91, seed + 10) - 0.5) * 0.31;
      const advectedX = u + wind * (0.88 + 0.34 * v);
      const advectedY = v + roll;
      let depth = 0;
      for (const [cx, cy, scaleX, scaleY, mass] of lobes) {
        const dx = advectedX - cx, dy = advectedY - cy;
        const front = Math.max(0, 1 - dx * dx * scaleX - dy * dy * scaleY);
        // Project a density that falls toward the boundary of each ellipsoid.
        depth += front * Math.sqrt(front) * mass;
      }
      const low = noise(u * 5.3 + age * 0.47, v * 5.7 - age * 1.63, seed + 20);
      const high = noise(u * 14.4 - age * 0.67, v * 16.4 - age * 2.3, seed + 33);
      const wisps = (low * 0.79 + high * 0.21 - 0.53) * 0.53;
      const edge = clamp((1 - Math.max(Math.abs(u), Math.abs(v))) * 8);
      const column = Math.max(0, depth * (0.72 + 0.52 * low) + wisps * Math.min(1, depth * 1.9));
      out[y * tile + x] = column * edge * (band ? 1.38 : 1.29);
    }
  }
}

export function generateVolumeAtlas({ columns, rowsPerBand, frames, tile, bands }: Layout): [THREE.DataTexture, THREE.DataTexture] {
  const width = columns * tile;
  const rows = rowsPerBand * bands;
  const height = rows * tile;
  const a = new Uint8Array(width * height * 4);
  const b = new Uint8Array(a.length);
  const field = new Float32Array(tile * tile);
  for (let band = 0; band < bands; band++) {
    for (let frame = 0; frame < frames; frame++) {
      const age = frame / (frames - 1);
      const col = frame % columns;
      const row = rows - 1 - band * rowsPerBand - Math.floor(frame / columns);
      densityFrame(field, tile, band, age);

      for (let y = 0; y < tile; y++) {
        for (let x = 0; x < tile; x++) {
          const here = y * tile + x;
          const depth = field[here];
          const dx = field[y * tile + Math.min(tile - 1, x + 2)] - field[y * tile + Math.max(0, x - 2)];
          const dy = field[Math.min(tile - 1, y + 2) * tile + x] - field[Math.max(0, y - 2) * tile + x];
          const coverage = 1 - Math.exp(-depth);
          const light = Math.max(0.27, 0.96 - coverage * 0.49);
          const offset = 4 * ((row * tile + y) * width + col * tile + x);
          a[offset] = byte(Math.sqrt(clamp(light - dx * 0.73)));
          a[offset + 1] = byte(Math.sqrt(clamp(light - dy * 0.73)));
          a[offset + 2] = byte(Math.sqrt(clamp(light + dx * 0.73)));
          a[offset + 3] = byte(coverage);
          b[offset] = byte(Math.sqrt(clamp(light + dy * 0.73)));
          b[offset + 1] = byte(Math.sqrt(clamp((1 - Math.exp(-depth * 0.86)) * (band ? 1.13 - age * 0.79 : 0.21))));
          b[offset + 2] = byte(0.5 - dx * 0.035);
          b[offset + 3] = byte(0.51 - dy * 0.04);
        }
      }
    }
  }

  function texture(bytes: Uint8Array, name: string): THREE.DataTexture {
    const t = new THREE.DataTexture(bytes, width, height);
    t.name = name;
    t.magFilter = THREE.LinearFilter;
    t.minFilter = THREE.LinearFilter;
    t.needsUpdate = true;
    return t;
  }
  return [texture(a, 'fx-procedural-volume-a'), texture(b, 'fx-procedural-volume-b')];
}
