import * as THREE from 'three';

interface Layout {
  readonly columns: number;
  readonly rowsPerBand: number;
  readonly frames: number;
  readonly tile: number;
  readonly bands: number;
}

const byte = (n: number): number => Math.round(255 * Math.max(0, Math.min(1, n)));

export function generateVolumeAtlas({ columns, rowsPerBand, frames, tile, bands }: Layout): [THREE.DataTexture, THREE.DataTexture] {
  const width = columns * tile;
  const rows = rowsPerBand * bands;
  const height = rows * tile;
  const a = new Uint8Array(width * height * 4);
  const b = new Uint8Array(a.length);
  for (let band = 0; band < bands; band++) {
    for (let frame = 0; frame < frames; frame++) {
      const age = frame / (frames - 1);
      const col = frame % columns;
      const row = rows - 1 - band * rowsPerBand - Math.floor(frame / columns);
      const phase = age * 2.4 + band * 0.72;
      const lobes = Array.from({ length: 5 }, (_, i) => {
        const angle = i * 2.39996 + phase * (i % 2 ? 0.9 : -0.6);
        const radius = (0.27 + 0.09 * age) * (i === 0 ? 0.3 : 1);
        return [Math.cos(angle) * radius, Math.sin(angle) * radius, 0.50 + 0.08 * Math.sin(i * 3.2 + phase)] as const;
      });
      for (let y = 0; y < tile; y++) {
        const v = (y + 0.5) * 2 / tile - 1;
        for (let x = 0; x < tile; x++) {
          const u = (x + 0.5) * 2 / tile - 1;
          let thickness = 0;
          for (const [cx, cy, size] of lobes) {
            const r2 = ((u - cx) ** 2 + (v - cy) ** 2) / (size * size);
            const cap = Math.max(0, 1 - r2);
            thickness += cap * cap;
          }
          const turbulence = 0.82 + 0.13 * Math.sin(u * 21 + Math.sin(v * 17 - phase) - phase) * Math.sin(v * 22 + u * 7 + phase);
          const rim = Math.min(1, Math.max(0, (0.96 - Math.hypot(u, v)) * 5));
          const coverage = (1 - Math.exp(-thickness * turbulence * (band ? 2.3 : 1.8))) * rim;
          const response = Math.max(0.28, 1 - coverage * 0.5);
          const offset = 4 * ((row * tile + y) * width + col * tile + x);
          a[offset] = byte(Math.sqrt(response + u * 0.23));
          a[offset + 1] = byte(Math.sqrt(response + v * 0.26));
          a[offset + 2] = byte(Math.sqrt(response - u * 0.23));
          a[offset + 3] = byte(coverage);
          b[offset] = byte(Math.sqrt(response - v * 0.26));
          b[offset + 1] = byte(Math.sqrt(Math.max(0, coverage * (band ? 1 - age * 0.62 : 0.20))));
          b[offset + 2] = byte(0.5 + 0.025 * Math.sin(v * 5 + phase));
          b[offset + 3] = byte(0.5 + 0.035 * Math.cos(u * 5 - phase));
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
