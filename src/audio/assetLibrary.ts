/** Seeded Web Audio banks, produced in memory from effect metadata. */
import { SFX_ASSETS, type SfxAssetRecord } from './sfxManifest.generated.ts';
import { VOICE_PACKS } from './voiceManifest.generated.ts';

import { synthesizeEffect, synthesizedRecord, synthesizeRadio } from './syntheticAudio.ts';

const records: Readonly<Record<string, SfxAssetRecord>> = Object.fromEntries(
  Object.entries(SFX_ASSETS).map(([id, record]) => [id, synthesizedRecord(record)]),
);

interface AssetLibraryOptions {
  lowMemory?: boolean;
  maxDecodedMb?: number;
  maxVariants?: number;
  /** Assets decoded before this library existed (predecodeAssets: the interface set at boot idle), ready from the start. */
  seed?: ReadonlyMap<string, readonly AudioBuffer[]> | null;
}

export interface AssetLibrary {
  /** Resolves once the format probe has run; false = samples unavailable. */
  readonly ready: Promise<boolean>;
  readonly supported: boolean | null;
  record(id: string): SfxAssetRecord | undefined;
  /** At least one variant decoded. */
  has(id: string): boolean;
  /** A decoded variant, avoiding an immediate repeat; asked for before it has decoded, the asset joins the front lane. */
  pick(id: string, random: () => number): AudioBuffer | null;
  variant(id: string, index: number): AudioBuffer | null;
  /** Decode assets (deduplicated); `front` puts them in the front lane, ahead of every bulk load queued before or after. */
  load(ids: Iterable<string>, options?: { front?: boolean }): Promise<void>;
  /**
   * Keep assets decoded for the current context (the battle set, the garage
   * set, live loops): eviction never drops a pinned asset, so a sound that
   * waited minutes for its moment still plays. `replace` starts a new set.
   */
  pin(ids: Iterable<string>, replace?: boolean): void;
  /** Mark assets as in use (LRU eviction never drops what played recently). */
  touch(id: string): void;
  loadVoice(language: string): Promise<void>;
  voiceReady(language: string): boolean;
  /** A decoded take of a crew line: the given take when it exists, else a random one (no immediate repeat). */
  voice(language: string, line: string, random: () => number, take?: number): AudioBuffer | null;
  voiceTakes(language: string, line: string): number;
  /** The take voice() last returned for a crew line (its index in the script), or -1 before any: the caption names it. */
  voiceTake(language: string, line: string): number;
  stats(): { assets: number; decodedMb: number; sfxMb: number; voiceMb: number; pinned: number; pending: number; failed: number; voices: string[] };
  /**
   * Resolves once every load in flight (sound effects and voice packs) has settled, the loads those start included: the
   * real completion a caller can await instead of polling `stats().pending` (a debug and receipt seam; play never waits).
   */
  idle(): Promise<void>;
}

interface Entry {
  buffers: (AudioBuffer | null)[];
  state: 'idle' | 'loading' | 'ready' | 'failed';
  promise: Promise<void> | null;
  last: number;
  bytes: number;
  lastVariant: number;
}

function bufferBytes(buffer: AudioBuffer): number {
  return buffer.length * buffer.numberOfChannels * 4;
}

export async function predecodeAssets(ids: Iterable<string>): Promise<Map<string, AudioBuffer[]>> {
  const out = new Map<string, AudioBuffer[]>();
  if (typeof AudioBuffer === 'undefined') return out;
  for (const id of ids) {
    const record = records[id];
    if (!record) continue;
    out.set(id, [synthesizeEffect(id, record, 0)]);
  }
  return out;
}

export function createAssetLibrary({
  lowMemory = false,
  maxDecodedMb = lowMemory ? 50 : 90,
  maxVariants = lowMemory ? 1 : 2,
  seed = null,
}: AssetLibraryOptions): AssetLibrary {
  const entries = new Map<string, Entry>();
  const voiceEntries = new Map<string, Entry>();
  const voiceLanguages = new Map<string, Promise<void>>();
  const readyVoices = new Set<string>();
  /** Load promises seen to settle (idle()): a settled load is never waited on again. */
  const settledLoads = new WeakSet<Promise<void>>();
  const supported = typeof AudioBuffer === 'function';
  let active = 0;
  /** Decoded sound-effect bytes (the evictable pool); crew packs count separately. */
  let decodedBytes = 0;
  let voiceBytes = 0;
  let failed = 0;
  const pinned = new Set<string>();
  // Files waiting for a decode slot, by asset: the front lane is always served first.
  interface Waiter { readonly id: string; readonly resolve: () => void }
  const frontWaiting: Waiter[] = [];
  const bulkWaiting: Waiter[] = [];
  const frontIds = new Set<string>();
  const CONCURRENCY = 6;
  for (const [id, decoded] of seed ?? []) {
    const buffers = decoded.slice(0, Math.max(1, maxVariants));
    if (!SFX_ASSETS[id] || !buffers.length) continue;
    const bytes = buffers.reduce((sum, b) => sum + bufferBytes(b), 0);
    entries.set(id, { buffers, state: 'ready', promise: Promise.resolve(), last: performance.now(), bytes, lastVariant: -1 });
    decodedBytes += bytes;
  }

  async function slot<T>(id: string, task: () => Promise<T>): Promise<T> {
    if (active >= CONCURRENCY) {
      await new Promise<void>((resolve) => (frontIds.has(id) ? frontWaiting : bulkWaiting).push({ id, resolve }));
    }
    active++;
    try { return await task(); } finally {
      active--;
      (frontWaiting.shift() ?? bulkWaiting.shift())?.resolve();
    }
  }

  /** Move an asset into the front lane, its files already queued in the bulk included (once per asset). */
  function promote(id: string): void {
    if (frontIds.has(id) || !SFX_ASSETS[id]) return;
    frontIds.add(id);
    for (let i = 0; i < bulkWaiting.length;) {
      if (bulkWaiting[i].id === id) frontWaiting.push(bulkWaiting.splice(i, 1)[0]);
      else i++;
    }
  }

  // The crew pack has its own lane: the first radio call must not wait
  // behind a battle's worth of sound-effect banks.
  let voiceActive = 0;
  const voiceWaiting: (() => void)[] = [];
  async function voiceSlot<T>(task: () => Promise<T>): Promise<T> {
    if (voiceActive >= 4) await new Promise<void>((resolve) => voiceWaiting.push(resolve));
    voiceActive++;
    try { return await task(); } finally {
      voiceActive--;
      voiceWaiting.shift()?.();
    }
  }

  const ready = Promise.resolve(supported);

  function evictIfNeeded(): void {
    const budget = maxDecodedMb * 1024 * 1024;
    if (decodedBytes <= budget) return;
    const now = performance.now();
    const candidates = [...entries.entries()]
      .filter(([id, e]) => e.state === 'ready' && !pinned.has(id) && now - e.last > 45000)
      .sort((a, b) => a[1].last - b[1].last);
    for (const [, entry] of candidates) {
      if (decodedBytes <= budget * 0.85) break;
      decodedBytes -= entry.bytes;
      entry.buffers = [];
      entry.bytes = 0;
      entry.state = 'idle';
      entry.promise = null;
    }
  }

  function loadOne(id: string): Promise<void> {
    const rec = records[id];
    if (!rec) return Promise.resolve();
    let entry = entries.get(id);
    if (!entry) {
      entry = { buffers: [], state: 'idle', promise: null, last: 0, bytes: 0, lastVariant: -1 };
      entries.set(id, entry);
    }
    if (entry.promise) return entry.promise;
    const target = entry;
    target.state = 'loading';
    target.promise = (async () => {
      if (!(await ready)) { target.state = 'failed'; return; }
      const variants = Math.max(1, Math.min(rec.n, maxVariants));
      const buffers = await Promise.all(Array.from({ length: variants }, (_, i) => slot(id, async () => {
        try {
          return synthesizeEffect(id, rec, i);
        } catch {
          failed++;
          return null;
        }
      })));
      target.buffers = buffers;
      target.bytes = buffers.reduce((sum, b) => sum + (b ? bufferBytes(b) : 0), 0);
      decodedBytes += target.bytes;
      target.state = buffers.some(Boolean) ? 'ready' : 'failed';
      target.last = performance.now();
      evictIfNeeded();
    })();
    return target.promise;
  }

  function choose(entry: Entry, random: () => number): AudioBuffer | null {
    const n = entry.buffers.length;
    if (!n) return null;
    let index = Math.floor(random() * n);
    if (n > 1 && index === entry.lastVariant) index = (index + 1 + Math.floor(random() * (n - 1))) % n;
    for (let step = 0; step < n; step++) {
      const buffer = entry.buffers[(index + step) % n];
      if (buffer) {
        entry.lastVariant = (index + step) % n;
        entry.last = performance.now();
        return buffer;
      }
    }
    return null;
  }

  function voiceKey(language: string, line: string): string {
    return `${language}/${line}`;
  }

  return {
    ready,
    get supported() { return supported; },
    record: (id) => records[id],
    has(id) {
      const entry = entries.get(id);
      return !!entry && entry.state === 'ready';
    },
    pick(id, random) {
      const entry = entries.get(id);
      if (!entry || entry.state !== 'ready') {
        // wanted now: ahead of whatever is queued for later
        if (entry?.state !== 'failed') promote(id);
        if (!entry || entry.state === 'idle') void loadOne(id);
        return null;
      }
      return choose(entry, random);
    },
    variant(id, index) {
      const entry = entries.get(id);
      if (!entry || entry.state !== 'ready') return null;
      return entry.buffers[index] ?? null;
    },
    async load(ids, options) {
      const unique = [...new Set(ids)];
      if (options?.front) for (const id of unique) promote(id);
      await Promise.all(unique.map(loadOne));
    },
    pin(ids, replace = false) {
      if (replace) pinned.clear();
      for (const id of ids) pinned.add(id);
    },
    touch(id) {
      const entry = entries.get(id);
      if (entry) entry.last = performance.now();
    },
    loadVoice(language) {
      const pack = VOICE_PACKS[language];
      if (!pack) return Promise.resolve();
      let promise = voiceLanguages.get(language);
      if (promise) return promise;
      promise = (async () => {
        if (!(await ready)) return;
        await Promise.all(Object.entries(pack).map(async ([line, takes]) => {
          const entry: Entry = { buffers: [], state: 'loading', promise: null, last: 0, bytes: 0, lastVariant: -1 };
          voiceEntries.set(voiceKey(language, line), entry);
          entry.buffers = await Promise.all(takes.map((duration, i) => voiceSlot(async () =>
            synthesizeRadio(line, i, duration))));
          entry.bytes = entry.buffers.reduce((sum, b) => sum + (b ? bufferBytes(b) : 0), 0);
          voiceBytes += entry.bytes;
          entry.state = entry.buffers.some(Boolean) ? 'ready' : 'failed';
        }));
        readyVoices.add(language);
      })();
      voiceLanguages.set(language, promise);
      return promise;
    },
    async idle() {
      // every load promise already observed to settle; a pass that finds none new in flight ends the wait
      for (;;) {
        const inFlight: Promise<void>[] = [];
        for (const entry of entries.values()) if (entry.promise && !settledLoads.has(entry.promise)) inFlight.push(entry.promise);
        for (const promise of voiceLanguages.values()) if (!settledLoads.has(promise)) inFlight.push(promise);
        if (!inFlight.length) return;
        await Promise.all(inFlight.map((promise) => promise.then(() => { settledLoads.add(promise); }, () => { settledLoads.add(promise); })));
      }
    },
    voiceReady: (language) => readyVoices.has(language),
    voice(language, line, random, take) {
      const entry = voiceEntries.get(voiceKey(language, line));
      if (!entry || entry.state !== 'ready') return null;
      const exact = take != null ? entry.buffers[take] : null;
      if (take != null && exact) {
        entry.lastVariant = take;
        entry.last = performance.now();
        return exact;
      }
      return choose(entry, random);
    },
    voiceTakes(language, line) {
      return VOICE_PACKS[language]?.[line]?.length ?? 0;
    },
    voiceTake(language, line) {
      return voiceEntries.get(voiceKey(language, line))?.lastVariant ?? -1;
    },
    stats() {
      let pending = 0;
      for (const e of entries.values()) if (e.state === 'loading') pending++;
      return {
        assets: [...entries.values()].filter((e) => e.state === 'ready').length,
        decodedMb: +((decodedBytes + voiceBytes) / 1048576).toFixed(1),
        sfxMb: +(decodedBytes / 1048576).toFixed(1),
        voiceMb: +(voiceBytes / 1048576).toFixed(1),
        pinned: pinned.size,
        pending,
        failed,
        voices: [...readyVoices],
      };
    },
  };
}
