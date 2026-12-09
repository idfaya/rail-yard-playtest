import { DataTexture, LinearFilter, Mesh, MeshBasicMaterial, PlaneGeometry, type Scene } from 'three';

/** A soft underbody shadow and two denser contact strips, in hull space. */
export function createYardTankContact(scene: Scene) {
  const size = 64;
  const rgba = new Uint8Array(size * size * 4);
  for (let y = 0; y < size; y++) {
    const z = Math.abs((y + 0.5) / size * 2 - 1);
    const lengthFade = Math.max(0, Math.min(1, (0.99 - z) / 0.31));
    for (let x = 0; x < size; x++) {
      const side = Math.abs((x + 0.5) / size * 2 - 1);
      const belly = Math.max(0, 1 - side * side * 1.65);
      const track = Math.max(0, 1 - Math.abs(side - 0.71) / 0.24);
      const offset = (y * size + x) * 4;
      rgba[offset] = rgba[offset + 1] = rgba[offset + 2] = 255;
      rgba[offset + 3] = Math.round(255 * lengthFade * (0.19 * belly + 0.55 * track * track));
    }
  }
  const texture = new DataTexture(rgba, size, size);
  texture.magFilter = texture.minFilter = LinearFilter;
  texture.needsUpdate = true;
  const geometry = new PlaneGeometry(1, 1).rotateX(-Math.PI / 2);
  const decal = new Mesh(geometry, new MeshBasicMaterial({
    map: texture, color: 0x1b1815, transparent: true, depthWrite: false,
  }));
  decal.name = 'yard-player-track-contact';
  decal.visible = false;
  scene.add(decal);
  return decal;
}
