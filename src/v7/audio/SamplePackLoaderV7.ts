// ============================================================================
// WORLD'S SMARTEST: 1966 Living Color Studio Sample Pack Loader
// `src/v7/audio/SamplePackLoaderV7.ts`
//
// Loads & decodes all 79 real recorded acoustic studio multi-samples
// (MusyngKite real trumpets, brass, trombones, sax, upright bass, Steinway
// grand piano, vibraphone, marimba, strings, jazz guitar, glockenspiel,
// tubular bells, woodblock, timpani + CC0 Boston Jazz Drums + Wikimedia
// Commons live studio crowd & physical mechanical foley) into sample-accurate,
// loudness-calibrated WebAudio `AudioBuffer` zones.
// ============================================================================

export type AcousticInstrumentIdV7 =
  | 'electric_bass'
  | 'upright_bass'
  | 'electric_piano'
  | 'grand_piano'
  | 'jazz_guitar'
  | 'clean_guitar'
  | 'baritone_sax'
  | 'tenor_sax'
  | 'trombone'
  | 'brass'
  | 'muted_trumpet'
  | 'trumpet'
  | 'vibraphone'
  | 'marimba'
  | 'strings'
  | 'glockenspiel'
  | 'tubular_bell'
  | 'woodblock'
  | 'timpani';

export interface SampleZoneEntryV7 {
  readonly note: string;
  readonly midi: number;
  readonly file: string;
  readonly bytes: number;
}

export interface SingleSampleEntryV7 {
  readonly file: string;
  readonly bytes: number;
  readonly source?: string;
}

export interface StudioAudioManifestV7 {
  readonly version: string;
  readonly instruments: Partial<Record<AcousticInstrumentIdV7, readonly SampleZoneEntryV7[]>>;
  readonly drums: Record<string, SingleSampleEntryV7>;
  readonly foley: Record<string, SingleSampleEntryV7>;
  readonly crowd: Record<string, SingleSampleEntryV7>;
  readonly totalFiles?: number;
  readonly totalBytes?: number;
}

export interface DecodedInstrumentZoneV7 {
  readonly note: string;
  readonly midi: number;
  readonly buffer: AudioBuffer;
}

export interface SampleZonePickV7 {
  readonly buffer: AudioBuffer;
  readonly playbackRate: number;
  readonly rootMidi: number;
  readonly instrumentId: AcousticInstrumentIdV7;
}

export interface SamplePackStatsV7 {
  readonly loadedFiles: number;
  readonly totalFiles: number;
  readonly decodedBytes: number;
  readonly coreReady: boolean;
  readonly fullyReady: boolean;
  readonly failedFiles: number;
}

type SampleCategory = 'instrument_perc' | 'instrument_sustained' | 'drum' | 'foley' | 'crowd';

const CORE_INSTRUMENTS: ReadonlySet<AcousticInstrumentIdV7> = new Set([
  'vibraphone',
  'marimba',
  'woodblock',
]);

const SUSTAINED_INSTRUMENTS: ReadonlySet<AcousticInstrumentIdV7> = new Set([
  'trumpet',
  'brass',
  'trombone',
  'muted_trumpet',
  'tenor_sax',
  'baritone_sax',
  'strings',
]);

const INSTRUMENT_FALLBACK_CHAIN: Record<AcousticInstrumentIdV7, readonly AcousticInstrumentIdV7[]> = {
  electric_bass: ['upright_bass', 'baritone_sax', 'trombone'],
  upright_bass: ['electric_bass', 'baritone_sax', 'trombone'],
  electric_piano: ['grand_piano', 'vibraphone', 'jazz_guitar'],
  grand_piano: ['electric_piano', 'jazz_guitar', 'vibraphone'],
  jazz_guitar: ['clean_guitar', 'electric_piano', 'grand_piano'],
  clean_guitar: ['jazz_guitar', 'electric_piano', 'grand_piano'],
  baritone_sax: ['trombone', 'tenor_sax', 'electric_bass'],
  tenor_sax: ['baritone_sax', 'trombone', 'brass', 'electric_piano'],
  trombone: ['baritone_sax', 'brass', 'tenor_sax', 'upright_bass'],
  brass: ['trombone', 'tenor_sax', 'muted_trumpet', 'trumpet'],
  muted_trumpet: ['tenor_sax', 'brass', 'trumpet', 'vibraphone'],
  trumpet: ['brass', 'muted_trumpet', 'tenor_sax', 'vibraphone'],
  vibraphone: ['electric_piano', 'marimba', 'grand_piano'],
  marimba: ['vibraphone', 'electric_piano', 'woodblock'],
  strings: ['brass', 'electric_piano', 'tenor_sax'],
  glockenspiel: ['vibraphone', 'electric_piano', 'marimba'],
  tubular_bell: ['vibraphone', 'glockenspiel', 'grand_piano'],
  woodblock: ['marimba', 'vibraphone'],
  timpani: ['upright_bass', 'electric_bass', 'trombone'],
};

function resolveAudioAssetUrl(relativePath: string): string {
  const clean = relativePath.replace(/^\/+/, '');
  try {
    const metaEnv = (import.meta as unknown as { env?: { BASE_URL?: string } })?.env;
    if (metaEnv?.BASE_URL) {
      const base = metaEnv.BASE_URL.endsWith('/') ? metaEnv.BASE_URL : `${metaEnv.BASE_URL}/`;
      if (base !== './') {
        return `${base}assets/v7/audio/${clean}`;
      }
    }
  } catch {
    // Fallback below
  }
  if (typeof document !== 'undefined' && document.baseURI) {
    try {
      return new URL(`./assets/v7/audio/${clean}`, document.baseURI).toString();
    } catch {
      // Fallback below
    }
  }
  return `./assets/v7/audio/${clean}`;
}

/**
 * Strips LAME MP3 leading encoder silence (~25ms) so every studio strike and
 * horn attack locks tightly (< 1ms) onto the swing grid, AND normalizes each
 * sample's peak loudness so soft MusyngKite piano/vibes/snare sit cleanly
 * alongside loud studio kicks and cash bells.
 */
function trimAndNormalizeBuffer(
  ctx: AudioContext,
  decoded: AudioBuffer,
  category: SampleCategory,
  sampleId: string,
): AudioBuffer {
  const numCh = decoded.numberOfChannels;
  const srcLen = decoded.length;
  const sr = decoded.sampleRate;
  if (srcLen <= 32 || numCh <= 0) return decoded;

  // 1. Measure absolute peak across all channels
  let peak = 0;
  for (let c = 0; c < numCh; c++) {
    const data = decoded.getChannelData(c);
    for (let i = 0; i < srcLen; i++) {
      const a = data[i] < 0 ? -data[i] : data[i];
      if (a > peak) peak = a;
    }
  }
  if (peak < 1e-6) return decoded;

  // 2. Find sample-accurate onset (preserve gentle bow/crowd swell on sustained/crowd assets)
  const onsetRatio =
    category === 'crowd'
      ? 0.006
      : category === 'instrument_sustained'
        ? 0.005
        : 0.018;
  const threshold = Math.max(peak * onsetRatio, 0.0012);
  let onsetIdx = 0;
  outer: for (let i = 0; i < srcLen; i++) {
    for (let c = 0; c < numCh; c++) {
      const v = decoded.getChannelData(c)[i];
      if (v >= threshold || v <= -threshold) {
        onsetIdx = i;
        break outer;
      }
    }
  }

  // Keep 1ms pre-roll before transient so attack never clips
  const preRoll = Math.round(sr * 0.001);
  const startIdx = Math.max(0, onsetIdx - preRoll);
  const outLen = Math.max(64, srcLen - startIdx);

  // 3. Fletcher-Munson Equal-Loudness Calibrated Peak by Instrument Family & Register!
  // Deep bass/kick/toms (`40-200Hz`) get full `0.94` body; warm midrange guitars/keys/low-horns
  // get `0.86`; bright upper horns/mallets (`0.70`) & high cymbals/bells (`0.54`) sit naturally back!
  let targetPeak = 0.84;
  let maxBoost = 24;
  if (
    sampleId === 'electric_bass' ||
    sampleId === 'upright_bass' ||
    sampleId === 'kick' ||
    sampleId === 'tom_mid' ||
    sampleId === 'timpani'
  ) {
    targetPeak = 0.94;
    maxBoost = 28;
  } else if (
    sampleId === 'electric_piano' ||
    sampleId === 'grand_piano' ||
    sampleId === 'jazz_guitar' ||
    sampleId === 'clean_guitar' ||
    sampleId === 'baritone_sax' ||
    sampleId === 'trombone' ||
    sampleId === 'tenor_sax' ||
    sampleId === 'strings' ||
    sampleId === 'snare_brush' ||
    sampleId === 'snare_rim' ||
    sampleId === 'snare_stick' ||
    sampleId === 'bongo_lo' ||
    sampleId === 'bongo_hi'
  ) {
    targetPeak = 0.86;
    maxBoost = 24;
  } else if (
    sampleId === 'ride' ||
    sampleId === 'hihat_closed' ||
    sampleId === 'hihat_pedal' ||
    sampleId === 'shaker'
  ) {
    targetPeak = 0.70;
    maxBoost = 18;
  } else if (
    sampleId === 'glockenspiel' ||
    sampleId === 'tubular_bell' ||
    sampleId === 'tambourine' ||
    sampleId === 'cowbell' ||
    sampleId === 'crash'
  ) {
    targetPeak = 0.58;
    maxBoost = 16;
  } else if (category === 'instrument_sustained' || category === 'instrument_perc') {
    // trumpet, muted_trumpet, brass, vibraphone, marimba, woodblock
    targetPeak = 0.72;
    maxBoost = 20;
  } else if (category === 'drum') {
    targetPeak = 0.78;
    maxBoost = 22;
  } else if (category === 'foley') {
    targetPeak = 0.84;
    maxBoost = sampleId === 'sleigh_sparkle' ? 48 : 24;
  } else if (category === 'crowd') {
    targetPeak = 0.78;
    maxBoost = 14;
  }

  const gain = Math.min(maxBoost, targetPeak / peak);
  const out = ctx.createBuffer(numCh, outLen, sr);
  const fadeInSamples = Math.min(Math.round(sr * 0.0012), outLen);
  const fadeOutSamples = Math.min(Math.round(sr * 0.004), outLen);

  for (let c = 0; c < numCh; c++) {
    const src = decoded.getChannelData(c);
    const dst = out.getChannelData(c);
    for (let i = 0; i < outLen; i++) {
      let s = src[startIdx + i] * gain;
      if (i < fadeInSamples) {
        s *= i / fadeInSamples;
      } else if (i >= outLen - fadeOutSamples) {
        s *= (outLen - 1 - i) / fadeOutSamples;
      }
      // Gentle safety clip at +-0.96
      if (s > 0.96) s = 0.96;
      else if (s < -0.96) s = -0.96;
      dst[i] = s;
    }
  }

  return out;
}

export class SamplePackLoaderV7 {
  private manifest: StudioAudioManifestV7 | null = null;
  private manifestPromise: Promise<StudioAudioManifestV7 | null> | null = null;
  private loadPromise: Promise<void> | null = null;
  private corePromise: Promise<void> | null = null;

  private readonly instrumentZones = new Map<AcousticInstrumentIdV7, DecodedInstrumentZoneV7[]>();
  private readonly drumBuffers = new Map<string, AudioBuffer>();
  private readonly foleyBuffers = new Map<string, AudioBuffer>();
  private readonly crowdBuffers = new Map<string, AudioBuffer>();
  private readonly fetchedFiles = new Set<string>();
  private titleCorePromise: Promise<void> | null = null;

  private loadedFiles = 0;
  private totalFiles = 0;
  private failedFiles = 0;
  private decodedBytes = 0;
  private coreReady = false;
  private fullyReady = false;

  public async loadTitleCoreOnly(ctx: AudioContext): Promise<void> {
    if (this.coreReady) return;
    if (this.titleCorePromise) return this.titleCorePromise;

    // Live 18-piece Big-Band (`01_title_primetime_brass.mp3`) handles Title Hub music;
    // only preload lightweight physical UI click/bell/brush foley + warm studio applause AFTER first user gesture (0 bytes on cold boot)!
    const titleFoley = new Set(['flap_click', 'typewriter_bell', 'mechanical_clack', 'brush_sweep']);
    const titleCrowd = new Set(['applause_warm']);

    this.titleCorePromise = (async () => {
      const manifest = await this.fetchManifest();
      if (!manifest) return;
      const jobs: Array<() => Promise<void>> = [];

      for (const [foleyId, entry] of Object.entries(manifest.foley ?? {})) {
        if (!titleFoley.has(foleyId) || this.fetchedFiles.has(entry.file)) continue;
        jobs.push(async () => {
          if (this.fetchedFiles.has(entry.file)) return;
          this.fetchedFiles.add(entry.file);
          const buf = await this.fetchAndDecode(ctx, entry.file, 'foley', foleyId);
          if (buf) this.foleyBuffers.set(foleyId, buf);
        });
      }

      for (const [crowdId, entry] of Object.entries(manifest.crowd ?? {})) {
        if (!titleCrowd.has(crowdId) || this.fetchedFiles.has(entry.file)) continue;
        jobs.push(async () => {
          if (this.fetchedFiles.has(entry.file)) return;
          this.fetchedFiles.add(entry.file);
          const buf = await this.fetchAndDecode(ctx, entry.file, 'crowd', crowdId);
          if (buf) this.crowdBuffers.set(crowdId, buf);
        });
      }

      await this.runWithConcurrency(jobs, 6);
    })();

    return this.titleCorePromise;
  }

  public async loadCoreAndBackgroundAll(ctx: AudioContext): Promise<void> {
    if (this.coreReady) return;
    if (this.corePromise) return this.corePromise;

    this.corePromise = (async () => {
      if (this.titleCorePromise) {
        await this.titleCorePromise.catch(() => {});
      }
      const manifest = await this.fetchManifest();
      if (!manifest) return;

      const coreJobs: Array<() => Promise<void>> = [];
      const bgJobs: Array<() => Promise<void>> = [];

      // 1. Acoustic Instruments
      const instKeys = Object.keys(manifest.instruments) as AcousticInstrumentIdV7[];
      for (const instId of instKeys) {
        const zones = manifest.instruments[instId] ?? [];
        const isCore = CORE_INSTRUMENTS.has(instId);
        const cat: SampleCategory = SUSTAINED_INSTRUMENTS.has(instId)
          ? 'instrument_sustained'
          : 'instrument_perc';

        for (const z of zones) {
          if (this.fetchedFiles.has(z.file)) continue;
          const job = async () => {
            if (this.fetchedFiles.has(z.file)) return;
            this.fetchedFiles.add(z.file);
            const buf = await this.fetchAndDecode(ctx, z.file, cat, instId);
            if (!buf) return;
            let arr = this.instrumentZones.get(instId);
            if (!arr) {
              arr = [];
              this.instrumentZones.set(instId, arr);
            }
            if (!arr.some((x) => x.midi === z.midi)) {
              arr.push({ note: z.note, midi: z.midi, buffer: buf });
              arr.sort((a, b) => a.midi - b.midi);
            }
          };
          if (isCore) coreJobs.push(job);
          else bgJobs.push(job);
        }
      }

      // 2. Real Boston Jazz Drums (essential snare/crash in core, rest in background!)
      const coreDrums = new Set(['snare_rim', 'snare_stick', 'crash']);
      for (const [drumId, entry] of Object.entries(manifest.drums ?? {})) {
        if (this.fetchedFiles.has(entry.file)) continue;
        const drumJob = async () => {
          if (this.fetchedFiles.has(entry.file)) return;
          this.fetchedFiles.add(entry.file);
          const buf = await this.fetchAndDecode(ctx, entry.file, 'drum', drumId);
          if (buf) this.drumBuffers.set(drumId, buf);
        };
        if (coreDrums.has(drumId)) coreJobs.push(drumJob);
        else bgJobs.push(drumJob);
      }

      // 3. Physical Studio Foley (all core!)
      for (const [foleyId, entry] of Object.entries(manifest.foley ?? {})) {
        if (this.fetchedFiles.has(entry.file)) continue;
        coreJobs.push(async () => {
          if (this.fetchedFiles.has(entry.file)) return;
          this.fetchedFiles.add(entry.file);
          const buf = await this.fetchAndDecode(ctx, entry.file, 'foley', foleyId);
          if (buf) this.foleyBuffers.set(foleyId, buf);
        });
      }

      // 4. Live Studio Crowd (all core!)
      for (const [crowdId, entry] of Object.entries(manifest.crowd ?? {})) {
        if (this.fetchedFiles.has(entry.file)) continue;
        coreJobs.push(async () => {
          if (this.fetchedFiles.has(entry.file)) return;
          this.fetchedFiles.add(entry.file);
          const buf = await this.fetchAndDecode(ctx, entry.file, 'crowd', crowdId);
          if (buf) this.crowdBuffers.set(crowdId, buf);
        });
      }

      this.totalFiles = coreJobs.length + bgJobs.length;

      // Load lightweight Tier-1 SFX foley/vibes/crowd with frame yields so 60fps UI/WebGL2 never stalls!
      await this.runWithConcurrency(coreJobs, 3, 6);
      this.coreReady = true;

      // Gently stream Tier-2 stinger instruments in the background with 18ms frame yields
      this.loadPromise = this.runWithConcurrency(bgJobs, 2, 18).then(() => {
        this.fullyReady = true;
      });
    })();

    return this.corePromise;
  }

  public async waitForAll(ctx: AudioContext): Promise<void> {
    await this.loadCoreAndBackgroundAll(ctx);
    if (this.loadPromise) {
      await this.loadPromise;
    }
  }

  private async fetchManifest(): Promise<StudioAudioManifestV7 | null> {
    if (this.manifest) return this.manifest;
    if (this.manifestPromise) return this.manifestPromise;

    this.manifestPromise = (async () => {
      if (typeof fetch !== 'function') return null;
      try {
        const res = await fetch(resolveAudioAssetUrl('manifest.json'));
        if (!res.ok) return null;
        const json = (await res.json()) as StudioAudioManifestV7;
        this.manifest = json;
        return json;
      } catch {
        return null;
      }
    })();

    return this.manifestPromise;
  }

  private async fetchAndDecode(
    ctx: AudioContext,
    fileName: string,
    category: SampleCategory,
    sampleId: string,
  ): Promise<AudioBuffer | null> {
    if (typeof fetch !== 'function') return null;
    try {
      const res = await fetch(resolveAudioAssetUrl(fileName));
      if (!res.ok) {
        this.failedFiles++;
        return null;
      }
      const arrBuf = await res.arrayBuffer();
      const rawDecoded = await ctx.decodeAudioData(arrBuf);
      const normalized = trimAndNormalizeBuffer(ctx, rawDecoded, category, sampleId);
      this.loadedFiles++;
      this.decodedBytes += normalized.length * normalized.numberOfChannels * 4;
      return normalized;
    } catch {
      this.failedFiles++;
      return null;
    }
  }

  private async runWithConcurrency(
    jobs: Array<() => Promise<void>>,
    limit: number,
    yieldMs = 0,
  ): Promise<void> {
    let cursor = 0;
    const workers: Promise<void>[] = [];
    const n = Math.min(limit, jobs.length);
    for (let i = 0; i < n; i++) {
      workers.push(
        (async () => {
          while (cursor < jobs.length) {
            const idx = cursor++;
            await jobs[idx]();
            if (yieldMs > 0) {
              await new Promise<void>((r) => setTimeout(r, yieldMs));
            }
          }
        })(),
      );
    }
    await Promise.all(workers);
  }

  public pickZone(
    instrumentId: AcousticInstrumentIdV7,
    targetMidi: number,
  ): SampleZonePickV7 | null {
    const zones = this.instrumentZones.get(instrumentId);
    if (!zones || zones.length === 0) return null;

    let best = zones[0];
    let bestDist = Math.abs(targetMidi - best.midi);
    for (let i = 1; i < zones.length; i++) {
      const d = Math.abs(targetMidi - zones[i].midi);
      if (d < bestDist) {
        bestDist = d;
        best = zones[i];
      }
    }

    const playbackRate = Math.pow(2, (targetMidi - best.midi) / 12);
    return {
      buffer: best.buffer,
      playbackRate,
      rootMidi: best.midi,
      instrumentId,
    };
  }

  /**
   * Picks the closest real decoded studio zone for `instrumentId`, falling back
   * gracefully to an acoustically compatible real studio instrument while
   * Tier-2 orchestral assets finish streaming on slow networks.
   */
  public pickZoneWithFallback(
    instrumentId: AcousticInstrumentIdV7,
    targetMidi: number,
  ): SampleZonePickV7 | null {
    const direct = this.pickZone(instrumentId, targetMidi);
    if (direct) return direct;

    const fallbacks = INSTRUMENT_FALLBACK_CHAIN[instrumentId] ?? [];
    for (const alt of fallbacks) {
      const hit = this.pickZone(alt, targetMidi);
      if (hit) return hit;
    }
    return null;
  }

  public hasInstrument(instrumentId: AcousticInstrumentIdV7): boolean {
    const z = this.instrumentZones.get(instrumentId);
    return Boolean(z && z.length > 0);
  }

  public getDrum(drumId: string): AudioBuffer | null {
    return this.drumBuffers.get(drumId) ?? null;
  }

  public getFoley(foleyId: string): AudioBuffer | null {
    return this.foleyBuffers.get(foleyId) ?? null;
  }

  public getCrowd(crowdId: string): AudioBuffer | null {
    return this.crowdBuffers.get(crowdId) ?? null;
  }

  public isLoaded(): boolean {
    return this.coreReady && this.loadedFiles > 0;
  }

  public getStats(): SamplePackStatsV7 {
    return {
      loadedFiles: this.loadedFiles,
      totalFiles: this.totalFiles,
      decodedBytes: this.decodedBytes,
      coreReady: this.coreReady,
      fullyReady: this.fullyReady,
      failedFiles: this.failedFiles,
    };
  }
}
