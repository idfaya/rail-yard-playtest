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

function lowPassStep(rate: number, cutoff: number): number {
  return 1 - Math.exp(-TAU * cutoff / rate);
}

function passband(rate: number, upper: number, lower: number): (input: number) => number {
  const upperStep = lowPassStep(rate, upper);
  const lowerStep = lowPassStep(rate, lower);
  let high = 0, low = 0;
  return (input) => {
    high += (input - high) * upperStep;
    low += (high - low) * lowerStep;
    return high - low;
  };
}

function makeMotor(pitch: number, ratio: number, id: string): (t: number, noise: number) => number {
  const intake = passband(RATE, 760, 240);
  const friction = passband(RATE, 1780, 590);
  const radiator = passband(RATE, 3000, 1320);
  const housingStep = lowPassStep(RATE, 1420);
  const crankHz = pitch * ratio;
  const surface = id.includes('_start') ? 'start' : id.includes('_stop') ? 'stop' : 'running';
  let angle = 0, vibration = 0, housing = 0, felt = 0;
  return (t, noise) => {
    const spool = surface === 'start' ? 0.52 + 0.86 * (1 - Math.exp(-t * 4.7))
      : surface === 'stop' ? 0.49 + 0.65 * Math.exp(-t * 3.1) : 1;
    vibration += (noise - vibration) * 0.0022;
    angle += TAU / RATE * crankHz * spool * (1 + 0.034 * Math.sin(t * 11.7) + 0.29 * vibration);
    const stroke = 0.52 + 0.48 * Math.cos(angle * 6 + 0.065 * Math.sin(angle));
    const knock = stroke * stroke * stroke;
    const hood = 0.91 + 0.09 * Math.cos(angle * 2.01 + 0.28);
    const turbo = Math.sin(angle * 29.2) * 0.017 * Math.min(1.6, ratio);
    // The exhaust fundamental under the intake hiss and the chassis' irregular mechanical knocks.
    const engine = Math.sin(angle) * 0.035 + Math.sin(angle * 3.03) * 0.028
      + intake(noise) * (0.31 + knock * 0.54)
      + friction(noise) * (0.17 + knock * 0.23)
      + radiator(noise) * 0.14 + turbo;
    housing += (engine - housing) * housingStep;
    felt += (housing - felt) * housingStep;
    return felt * hood * (0.69 + spool * 0.31) * 1.32;
  };
}

function makeReport(id: string, pitch: number): (t: number, noise: number) => number {
  const far = /far|sub|burnout/.test(id);
  const interior = /interior/.test(id);
  const large = /expl|blast|heavy|large/.test(id);
  const snap = passband(RATE, far ? 1750 : 2800, interior ? 400 : 700);
  const strike = passband(RATE, far ? 780 : 1800, interior ? 180 : 420);
  const thump = passband(RATE, large ? 310 : 245, 42);
  const edgeStep = lowPassStep(RATE, 2380);
  const reflections = far ? [0.068, 0.144, 0.249] : [0.034, 0.074, 0.145];
  const reflectionGains = [0.76, 0.65, 0.24];
  let edge = 0, bodyField = 0;
  return (t, noise) => {
    const grit = snap(noise);
    const resonance = strike(noise);
    const flash = grit * 0.78 * Math.exp(-t * (interior ? 43 : 39));
    const body = resonance * 0.92 * Math.exp(-t * (large ? 14 : 18));
    const pressure = (thump(noise) * 0.58 + Math.sin(TAU * (pitch * t + 2.2 * (1 - Math.exp(-t * 31)))) * 0.092)
      * Math.exp(-t * (large ? 10 : 18));
    let reflected = 0;
    for (let index = 0; index < reflections.length; index++) {
      const elapsed = t - reflections[index];
      if (elapsed >= 0) reflected += Math.min(1, elapsed * 255) * Math.exp(-elapsed * (23 + index * 4)) * reflectionGains[index];
    }
    const decay = 0.13 * Math.exp(-t * (far ? 2.8 : 5.3));
    const sample = flash + body + pressure + (grit * .47 + resonance * .79) * (reflected + decay);
    edge += (sample - edge) * edgeStep;
    bodyField += (edge - bodyField) * edgeStep;
    return bodyField * 1.27;
  };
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
  const motor = engine ? makeMotor(pitch, engineRate, id) : null;
  const reportSound = report ? makeReport(id, pitch) : null;
  let bass = 0, grit = 0;
  for (let i = 0; i < length; i++) {
    const t = i / RATE;
    const noise = random();
    bass += (noise - bass) * (report || rain ? 0.032 : 0.067);
    grit += (noise - grit) * 0.27;
    const onset = Math.min(1, t / (loop ? 0.04 : report ? 0.0025 : 0.006));
    const tail = Math.min(1, (duration - t) / (loop ? 0.045 : 0.035));
    let sample: number;
    if (motor) {
      sample = motor(t, noise);
    } else if (reportSound) {
      sample = reportSound(t, noise);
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
    samples[i] = Math.tanh(sample * (engine ? 0.88 : report ? 0.82 : 1.2)) * onset * tail;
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
