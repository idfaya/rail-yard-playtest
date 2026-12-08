import type { SfxAssetRecord } from './sfxManifest.generated.ts';

const RATE = 12000;
const TAU = Math.PI * 2;

function seedFor(name: string, variant: number): number {
  let value = 2166136261 ^ variant;
  for (let i = 0; i < name.length; i++) value = Math.imul(value ^ name.charCodeAt(i), 16777619);
  return value || 1;
}

function randomFrom(seed: number): () => number {
  return () => {
    seed ^= seed << 13;
    seed ^= seed >>> 17;
    seed ^= seed << 5;
    return (seed >>> 0) / 2147483648 - 1;
  };
}

export function synthesizedRecord(record: SfxAssetRecord): SfxAssetRecord {
  if (!record.l) return record;
  const end = Math.min(3, record.l[1]);
  return { ...record, l: [Math.min(record.l[0], end * 0.1), end] };
}

export function synthesizeEffect(id: string, record: SfxAssetRecord, variant: number): AudioBuffer {
  const random = randomFrom(seedFor(id, variant));
  const loop = record.l;
  const duration = loop ? loop[1] + 0.03 : Math.max(0.06, Math.min(4, record.d[variant] ?? 0.6));
  const length = Math.round(duration * RATE);
  const buffer = new AudioBuffer({ length, numberOfChannels: 1, sampleRate: RATE });
  const samples = buffer.getChannelData(0);
  const engine = id.startsWith('engine_') || /gear_whine|interior_hum|electr.*loop/.test(id);
  const report = /(?:gun_|blast_|expl|burnout|ammo_blast)/.test(id);
  const interfaceCue = record.g === 'ui' || record.g === 'stingers' || /alarm|lock_on|lock_off/.test(id);
  const radio = record.g === 'radio';
  const rain = record.g === 'ambience' || record.g === 'tracks';
  const pitch = (engine ? 25 : interfaceCue ? 470 : report ? 60 : 170) * (1 + random() * 0.17);
  const engineRate = id.includes('_high') ? 2.3 : id.includes('_mid') ? 1.7 : id.includes('_low') ? 1.3 : 1;
  let bass = 0, grit = 0, phase = 0;
  for (let i = 0; i < length; i++) {
    const t = i / RATE;
    const noise = random();
    bass += (noise - bass) * (report || rain ? 0.032 : 0.067);
    grit += (noise - grit) * 0.27;
    const onset = Math.min(1, t / (loop ? 0.04 : 0.006));
    const tail = Math.min(1, (duration - t) / (loop ? 0.045 : 0.035));
    let sample: number;
    if (engine) {
      const surge = id.includes('_start') ? 0.55 + 0.78 * (1 - Math.exp(-t * 5))
        : id.includes('_stop') ? 0.55 + 0.72 * Math.exp(-t * 3) : 1;
      phase += TAU * pitch * engineRate * surge / RATE;
      const cycle = Math.sin(phase) * 0.42 + Math.sin(phase * 3) * 0.22 + Math.sin(phase * 6) * 0.09;
      sample = cycle * (0.67 + 0.27 * Math.sin(phase * 2)) + bass * 0.3;
    } else if (report) {
      const crack = (noise - bass) * 0.65 * Math.exp(-t * 46);
      const body = (bass * 1.9 + Math.sin(TAU * (pitch * t + 2.8 * (1 - Math.exp(-t * 24)))) * 0.33) * Math.exp(-t * 5.8);
      sample = crack + body + grit * 0.31 * Math.exp(-t * 2.4);
    } else if (interfaceCue) {
      const step = Math.min(3, Math.floor(t / Math.max(0.06, duration / 3)));
      const note = pitch * [1, 1.25, 1.5, 2][step];
      sample = (Math.sin(TAU * note * t) + 0.16 * Math.sin(TAU * note * 2 * t)) * 0.4 * Math.exp(-t * 3.5);
    } else if (radio) {
      sample = (noise - bass) * 0.32 + Math.sin(TAU * 910 * t) * 0.13 * Math.exp(-t * 9);
    } else if (rain) {
      const wind = 0.58 + 0.24 * Math.sin(TAU * 0.57 * t) + 0.18 * Math.sin(TAU * 1.12 * t);
      sample = (bass * 1.65 + grit * 0.25) * wind;
    } else {
      const decay = loop ? 0.65 + 0.25 * Math.sin(TAU * 11 * t) : Math.exp(-t * (4.8 + 2 / duration));
      const metal = Math.sin(TAU * pitch * t) * 0.14 + Math.sin(TAU * pitch * 2.71 * t) * 0.06;
      sample = (bass * 1.25 + grit * 0.45 + metal) * decay;
    }
    samples[i] = Math.tanh(sample * 1.2) * onset * tail;
  }
  if (loop) {
    const start = Math.floor(loop[0] * RATE);
    const end = Math.min(length, Math.floor(loop[1] * RATE));
    const blend = Math.min(Math.floor(RATE * 0.025), Math.floor((end - start) / 4));
    for (let i = 0; i < blend; i++) {
      const mix = (i + 1) / blend;
      samples[end - blend + i] = (1 - mix) * samples[end - blend + i] + mix * samples[start + i];
    }
    for (let i = 0; i < blend && start + i < end; i++) {
      samples[start + i] = samples[end - 1] * (1 - (i + 1) / blend) + samples[start + i] * ((i + 1) / blend);
    }
  }
  return buffer;
}

export function synthesizeRadio(line: string, take: number, seconds: number): AudioBuffer {
  const random = randomFrom(seedFor(line, take));
  const duration = Math.max(0.5, Math.min(3, seconds));
  const buffer = new AudioBuffer({ length: Math.round(duration * RATE), numberOfChannels: 1, sampleRate: RATE });
  const samples = buffer.getChannelData(0);
  const pitch = 620 + random() * 170;
  for (let i = 0; i < samples.length; i++) {
    const t = i / RATE;
    const pulse = (t * 7.4) % 1;
    const envelope = Math.min(1, pulse * 9, Math.max(0, (0.47 - pulse) * 8));
    samples[i] = (Math.sin(TAU * pitch * t) * 0.15 + random() * 0.12) * envelope * Math.min(1, (duration - t) * 16);
  }
  return buffer;
}
