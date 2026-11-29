// ============================================================================
// WORLD'S SMARTEST — LIVE 1960s BIG-BAND & JAZZ ENSEMBLE STREAMER (Wave 3)
// `src/v7/audio/LiveBigBandStreamerV10.ts`
//
// Replaces rigid 16th-note General-MIDI note step-sequencing with 12 real,
// commercial-safe Public Domain (17 U.S.C. § 105 USAF Airmen of Note / U.S.
// Army Blues + CC0) studio big-band & jazz ensemble recordings:
// - Strictly ZERO network fetches on cold Hub boot before user gesture / unlock
//   (preserving < 4.00 MB initial boot budget).
// - Zero-gap crossfades: keeps the currently playing band arrangement audible
//   while an incoming track decodes in the background, then performs a smooth
//   180ms crossfade with zero dead air.
// - Per-track resume-offset bookmarking (`savedOffsets`) so returning from a
//   Question (`Think!` combo) to the Tote Board continues into the next chorus
//   or horn solo instead of restarting from 0:00!
// ============================================================================

export type LiveBandTrackIdV10 =
  | 'TITLE_BRASS'
  | 'BOARD_BASIE_SWING'
  | 'BOARD_LATIN_BRASS'
  | 'BOARD_SOUL_STRUT'
  | 'BOARD_UPTEMPO_SAX'
  | 'BOARD_HOLLYWOOD'
  | 'THINK_VIBES_A'
  | 'THINK_JAZZ_B'
  | 'THINK_HIGH_STAKES'
  | 'SHOWPIECE_CHASE'
  | 'SHOWROOM_LOUNGE'
  | 'WINNERS_FINALE';

export type LiveBandOverlayModeV10 =
  | 'DEFAULT'
  | 'SHOWPIECE'
  | 'SHOWROOM'
  | 'WINNERS';

interface LiveBandTrackSpecV10 {
  readonly id: LiveBandTrackIdV10;
  readonly relPath: string;
  readonly baseGain: number;
  readonly isThinkBed: boolean;
}

export const LIVE_BAND_TRACK_SPECS_V10: Readonly<
  Record<LiveBandTrackIdV10, LiveBandTrackSpecV10>
> = {
  TITLE_BRASS: {
    id: 'TITLE_BRASS',
    relPath: 'assets/v10/music/01_title_primetime_brass.mp3',
    baseGain: 0.84,
    isThinkBed: false,
  },
  BOARD_BASIE_SWING: {
    id: 'BOARD_BASIE_SWING',
    relPath: 'assets/v10/music/02_board_basie_swing.mp3',
    baseGain: 0.82,
    isThinkBed: false,
  },
  BOARD_LATIN_BRASS: {
    id: 'BOARD_LATIN_BRASS',
    relPath: 'assets/v10/music/03_board_latin_brass.mp3',
    baseGain: 0.82,
    isThinkBed: false,
  },
  BOARD_SOUL_STRUT: {
    id: 'BOARD_SOUL_STRUT',
    relPath: 'assets/v10/music/04_board_soul_jazz_strut.mp3',
    baseGain: 0.82,
    isThinkBed: false,
  },
  BOARD_UPTEMPO_SAX: {
    id: 'BOARD_UPTEMPO_SAX',
    relPath: 'assets/v10/music/05_board_uptempo_sax_brass.mp3',
    baseGain: 0.80,
    isThinkBed: false,
  },
  BOARD_HOLLYWOOD: {
    id: 'BOARD_HOLLYWOOD',
    relPath: 'assets/v10/music/06_board_hollywood_bossa.mp3',
    baseGain: 0.80,
    isThinkBed: false,
  },
  THINK_VIBES_A: {
    id: 'THINK_VIBES_A',
    relPath: 'assets/v10/music/07_think_cool_vibes_a.mp3',
    baseGain: 0.64,
    isThinkBed: true,
  },
  THINK_JAZZ_B: {
    id: 'THINK_JAZZ_B',
    relPath: 'assets/v10/music/08_think_cool_jazz_b.mp3',
    baseGain: 0.64,
    isThinkBed: true,
  },
  THINK_HIGH_STAKES: {
    id: 'THINK_HIGH_STAKES',
    relPath: 'assets/v10/music/09_think_high_stakes_noir.mp3',
    baseGain: 0.68,
    isThinkBed: true,
  },
  SHOWPIECE_CHASE: {
    id: 'SHOWPIECE_CHASE',
    relPath: 'assets/v10/music/10_showpiece_wheel_chase.mp3',
    baseGain: 0.84,
    isThinkBed: false,
  },
  SHOWROOM_LOUNGE: {
    id: 'SHOWROOM_LOUNGE',
    relPath: 'assets/v10/music/11_showroom_lounge_bossa.mp3',
    baseGain: 0.76,
    isThinkBed: false,
  },
  WINNERS_FINALE: {
    id: 'WINNERS_FINALE',
    relPath: 'assets/v10/music/12_winners_circle_finale.mp3',
    baseGain: 0.85,
    isThinkBed: false,
  },
};

const BOARD_VARIANT_TRACK_RING: readonly LiveBandTrackIdV10[] = [
  'BOARD_LATIN_BRASS',   // Chart 0: Latin / Tijuana Brass
  'BOARD_BASIE_SWING',   // Chart 1: Count Basie Swing
  'BOARD_HOLLYWOOD',     // Chart 2: West-Coast Hollywood Big Band
  'BOARD_SOUL_STRUT',    // Chart 3: Soul-Jazz Brass & Boogaloo
  'BOARD_UPTEMPO_SAX',   // Chart 4: Uptempo Sax Soli & Shout Chorus
  'SHOWPIECE_CHASE',     // Chart 5: Riviera / Prime-Time Brass Chase
];

function resolveMusicUrl(relPath: string): string {
  const cleanRel = relPath.replace(/^\.\/+/, '').replace(/^\/+/, '');
  try {
    const metaEnv = (import.meta as unknown as { env?: { BASE_URL?: string } })?.env;
    if (metaEnv?.BASE_URL) {
      const base = metaEnv.BASE_URL.endsWith('/') ? metaEnv.BASE_URL : `${metaEnv.BASE_URL}/`;
      if (base !== './') {
        return `${base}${cleanRel}`;
      }
    }
  } catch {
    // Fallback below
  }
  if (typeof document !== 'undefined' && document.baseURI) {
    try {
      return new URL(`./${cleanRel}`, document.baseURI).toString();
    } catch {
      // Fallback below
    }
  }
  return `./${cleanRel}`;
}

interface ActiveBandHandle {
  readonly trackId: LiveBandTrackIdV10;
  readonly source: AudioBufferSourceNode;
  readonly gainNode: GainNode;
  readonly bufferDuration: number;
  readonly startedCtxTime: number;
  readonly initialOffsetSec: number;
  stopping: boolean;
}

export interface LiveBandTargetInputV10 {
  readonly sceneId: string;
  readonly chartVariant: number;
  readonly clueSanctuaryActive: boolean;
  readonly highStakesClue: boolean;
  readonly overlayMode: LiveBandOverlayModeV10;
  readonly isMusicRunning: boolean;
}

export class LiveBigBandStreamerV10 {
  private ctx: AudioContext | null = null;
  private destination: AudioNode | null = null;
  private voPresenceDipFilter: BiquadFilterNode | null = null;
  private outputGain: GainNode | null = null;

  private unlocked = false;
  private disposed = false;

  private readonly decodedCache = new Map<LiveBandTrackIdV10, AudioBuffer>();
  private readonly inflightLoads = new Map<LiveBandTrackIdV10, Promise<AudioBuffer | null>>();
  private readonly savedOffsets = new Map<LiveBandTrackIdV10, number>();

  private activeHandle: ActiveBandHandle | null = null;
  private desiredTrackId: LiveBandTrackIdV10 = 'TITLE_BRASS';
  private switchSeq = 0;
  private thinkCueAlternator = 0;
  private boardTurnShift = 0;
  private lastSanctuaryState = false;
  private voDipRestoreTimer: ReturnType<typeof setTimeout> | null = null;

  public attachAudioGraph(ctx: AudioContext, destination: AudioNode): void {
    if (this.ctx === ctx && this.destination === destination && this.outputGain) {
      return;
    }
    this.ctx = ctx;
    this.destination = destination;

    const filter = ctx.createBiquadFilter();
    filter.type = 'peaking';
    filter.frequency.value = 2150;
    filter.Q.value = 0.85;
    filter.gain.value = 0;

    const out = ctx.createGain();
    out.gain.value = 1.0;

    filter.connect(out);
    out.connect(destination);

    this.voPresenceDipFilter = filter;
    this.outputGain = out;
  }

  /** Carves a silky -4.5 dB vocal pocket at 2.15 kHz whenever Host/Announcer/Rivals speak. */
  public engageVocalPocket(durationSec: number): void {
    if (!this.ctx || !this.voPresenceDipFilter) return;
    const now = this.ctx.currentTime;
    this.voPresenceDipFilter.gain.cancelScheduledValues(now);
    this.voPresenceDipFilter.gain.setTargetAtTime(-4.5, now, 0.045);

    if (this.voDipRestoreTimer) {
      clearTimeout(this.voDipRestoreTimer);
    }
    const ms = Math.max(180, Math.round(durationSec * 1000));
    this.voDipRestoreTimer = setTimeout(() => {
      this.voDipRestoreTimer = null;
      if (this.ctx && this.voPresenceDipFilter) {
        const t = this.ctx.currentTime;
        this.voPresenceDipFilter.gain.cancelScheduledValues(t);
        this.voPresenceDipFilter.gain.setTargetAtTime(0, t, 0.14);
      }
    }, ms);
  }

  /** Rotates the active board arrangement every few turns so a match plays multiple full charts. */
  public notifyTurnCompleted(turnNumber: number): void {
    if (turnNumber > 0 && turnNumber % 3 === 0) {
      this.boardTurnShift = (this.boardTurnShift + 1) % BOARD_VARIANT_TRACK_RING.length;
    }
  }

  public resetEpisodeRotation(): void {
    this.boardTurnShift = 0;
  }

  public isPlayingRealBand(): boolean {
    return Boolean(this.activeHandle && !this.activeHandle.stopping && this.ctx?.state === 'running');
  }

  public getActiveTrackId(): LiveBandTrackIdV10 | null {
    return this.activeHandle && !this.activeHandle.stopping ? this.activeHandle.trackId : null;
  }

  public computeTargetTrack(state: LiveBandTargetInputV10): LiveBandTrackIdV10 {
    // Advance Think! combo alternator cleanly on rising edge into QUESTION_OPEN
    if (state.clueSanctuaryActive && !this.lastSanctuaryState) {
      this.thinkCueAlternator += 1;
    }
    this.lastSanctuaryState = state.clueSanctuaryActive;

    if (state.overlayMode === 'WINNERS') {
      return 'WINNERS_FINALE';
    }
    if (state.overlayMode === 'SHOWROOM') {
      return 'SHOWROOM_LOUNGE';
    }
    if (state.overlayMode === 'SHOWPIECE' || state.sceneId === 'TRAPDOOR_BLITZ') {
      return 'SHOWPIECE_CHASE';
    }
    if (state.sceneId === 'GREEN_ROOM') {
      return 'TITLE_BRASS';
    }
    if (state.clueSanctuaryActive) {
      const isNoirStage =
        state.sceneId === 'STAGE_04_1958_ISOLATION_VAULT' ||
        state.sceneId === 'STAGE_10_SOVEREIGN_SANCTUM';
      if (state.highStakesClue || isNoirStage) {
        return 'THINK_HIGH_STAKES';
      }
      return this.thinkCueAlternator % 2 === 1 ? 'THINK_VIBES_A' : 'THINK_JAZZ_B';
    }

    const idx =
      (((Math.floor(state.chartVariant) + this.boardTurnShift) % BOARD_VARIANT_TRACK_RING.length) +
        BOARD_VARIANT_TRACK_RING.length) %
      BOARD_VARIANT_TRACK_RING.length;
    return BOARD_VARIANT_TRACK_RING[idx];
  }

  /**
   * Called from `ShowbandAudioEngineV7.unlock()` ONLY after user gesture / explicit unlock.
   * Fetches & decodes the active track immediately so `recordMasterAudioSamples()` and
   * first-touch playback hear the real 18-piece studio band right away!
   */
  public async markUnlockedAndPlay(state: LiveBandTargetInputV10): Promise<boolean> {
    if (this.disposed) return false;
    this.unlocked = true;
    const ok = await this.syncState(state);
    // Warm-decode the upcoming Think! clue track softly in background once on a gameplay stage
    if (state.sceneId !== 'GREEN_ROOM' && this.ctx && this.ctx.state === 'running') {
      const ctxRef = this.ctx;
      setTimeout(() => {
        if (!this.disposed && this.unlocked && ctxRef.state === 'running') {
          void this.loadTrackBuffer(ctxRef, 'THINK_VIBES_A');
        }
      }, 450);
    }
    return ok;
  }

  public async syncState(state: LiveBandTargetInputV10): Promise<boolean> {
    if (this.disposed) return false;
    this.desiredTrackId = this.computeTargetTrack(state);

    if (!state.isMusicRunning) {
      this.stopActiveTrack(0.16);
      return false;
    }

    if (!this.unlocked || !this.ctx || !this.voPresenceDipFilter || (this.ctx.state as string) !== 'running') {
      return false;
    }

    if (this.activeHandle && !this.activeHandle.stopping && this.activeHandle.trackId === this.desiredTrackId) {
      return true;
    }

    const targetId = this.desiredTrackId;
    const seq = ++this.switchSeq;
    const ctx = this.ctx;

    let buffer = this.decodedCache.get(targetId) ?? null;
    if (!buffer) {
      buffer = await this.loadTrackBuffer(ctx, targetId);
    }

    if (
      this.disposed ||
      !buffer ||
      seq !== this.switchSeq ||
      !state.isMusicRunning ||
      (ctx.state as string) !== 'running'
    ) {
      return Boolean(this.activeHandle && !this.activeHandle.stopping);
    }

    // Re-check in case already playing targetId
    if (this.activeHandle && !this.activeHandle.stopping && this.activeHandle.trackId === targetId) {
      return true;
    }

    this.crossfadeToBuffer(ctx, targetId, buffer);
    return true;
  }

  private crossfadeToBuffer(
    ctx: AudioContext,
    trackId: LiveBandTrackIdV10,
    buffer: AudioBuffer,
  ): void {
    if (!this.voPresenceDipFilter) return;

    const now = ctx.currentTime;
    const fadeSec = 0.18;

    // Bookmark outgoing track playback position (+1.1s musical continuation) & fade out smoothly
    if (this.activeHandle && !this.activeHandle.stopping) {
      this.bookmarkAndFadeHandle(this.activeHandle, now, fadeSec);
      this.activeHandle = null;
    }

    const spec = LIVE_BAND_TRACK_SPECS_V10[trackId];
    const dur = Math.max(1, buffer.duration);
    const saved = this.savedOffsets.get(trackId) ?? 0;
    const startOffset = ((saved % dur) + dur) % dur;

    const src = ctx.createBufferSource();
    src.buffer = buffer;
    src.loop = true;
    src.loopStart = 0;
    src.loopEnd = dur;

    const gainNode = ctx.createGain();
    gainNode.gain.setValueAtTime(0.0001, now);
    gainNode.gain.linearRampToValueAtTime(spec.baseGain, now + fadeSec);

    src.connect(gainNode);
    gainNode.connect(this.voPresenceDipFilter);
    src.start(now, startOffset);

    this.activeHandle = {
      trackId,
      source: src,
      gainNode,
      bufferDuration: dur,
      startedCtxTime: now,
      initialOffsetSec: startOffset,
      stopping: false,
    };
  }

  private bookmarkAndFadeHandle(handle: ActiveBandHandle, now: number, fadeSec: number): void {
    if (handle.stopping) return;
    handle.stopping = true;

    const elapsed = Math.max(0, now - handle.startedCtxTime);
    const nextOffset = (handle.initialOffsetSec + elapsed + 1.15) % Math.max(1, handle.bufferDuration);
    this.savedOffsets.set(handle.trackId, nextOffset);

    try {
      const g = handle.gainNode.gain;
      const cur = Math.max(0.0001, g.value);
      g.cancelScheduledValues(now);
      g.setValueAtTime(cur, now);
      g.linearRampToValueAtTime(0.0001, now + fadeSec);
      handle.source.stop(now + fadeSec + 0.02);
      setTimeout(() => {
        try {
          handle.source.disconnect();
          handle.gainNode.disconnect();
        } catch {
          // ignore
        }
      }, Math.round((fadeSec + 0.08) * 1000));
    } catch {
      // ignore
    }
  }

  public stopActiveTrack(fadeSec = 0.16): void {
    this.switchSeq += 1;
    if (!this.activeHandle || !this.ctx) {
      this.activeHandle = null;
      return;
    }
    this.bookmarkAndFadeHandle(this.activeHandle, this.ctx.currentTime, fadeSec);
    this.activeHandle = null;
  }

  private loadTrackBuffer(
    ctx: AudioContext,
    trackId: LiveBandTrackIdV10,
  ): Promise<AudioBuffer | null> {
    const cached = this.decodedCache.get(trackId);
    if (cached) return Promise.resolve(cached);

    const existing = this.inflightLoads.get(trackId);
    if (existing) return existing;

    if (typeof fetch !== 'function') return Promise.resolve(null);
    const spec = LIVE_BAND_TRACK_SPECS_V10[trackId];

    const job = (async (): Promise<AudioBuffer | null> => {
      try {
        const res = await fetch(resolveMusicUrl(spec.relPath));
        if (!res.ok) return null;
        const arr = await res.arrayBuffer();
        const decoded = await ctx.decodeAudioData(arr);
        this.decodedCache.set(trackId, decoded);
        return decoded;
      } catch {
        return null;
      } finally {
        this.inflightLoads.delete(trackId);
      }
    })();

    this.inflightLoads.set(trackId, job);
    return job;
  }

  public dispose(): void {
    if (this.disposed) return;
    this.disposed = true;
    if (this.voDipRestoreTimer) {
      clearTimeout(this.voDipRestoreTimer);
      this.voDipRestoreTimer = null;
    }
    this.stopActiveTrack(0.03);
    try {
      this.voPresenceDipFilter?.disconnect();
      this.outputGain?.disconnect();
    } catch {
      // ignore
    }
    this.voPresenceDipFilter = null;
    this.outputGain = null;
    this.ctx = null;
    this.destination = null;
  }
}
