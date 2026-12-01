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
  | 'WINNERS_FINALE'
  | 'ACT2_DOUBLE_MAMBO'
  | 'FINAL_WAGER_SUSPENSE'
  | 'BLITZ_UPTEMPO_BURN'
  | 'CREDITS_VELVET_BALLAD'
  | 'BOARD_WESTCOAST_COOL'
  | 'BOARD_HAMMOND_SOUL'
  | 'THINK_LATE_BRUSHES'
  | 'CURTAIN_SHOWTIME';

export type LiveBandOverlayModeV10 =
  | 'DEFAULT'
  | 'SHOWPIECE'
  | 'SHOWROOM'
  | 'WINNERS'
  | 'FINAL_WAGER'
  | 'CREDITS';

export interface LiveBandTrackSpecV10 {
  readonly id: LiveBandTrackIdV10;
  readonly jukeboxNumber: number;
  readonly displayTitle: string;
  readonly relPath: string;
  readonly baseGain: number;
  readonly isThinkBed: boolean;
}

export const LIVE_BAND_TRACK_SPECS_V10: Readonly<
  Record<LiveBandTrackIdV10, LiveBandTrackSpecV10>
> = {
  TITLE_BRASS: {
    id: 'TITLE_BRASS',
    jukeboxNumber: 1,
    displayTitle: '01 · Studio 6A Prime-Time Brass',
    relPath: 'assets/v10/music/01_title_primetime_brass.mp3',
    baseGain: 0.84,
    isThinkBed: false,
  },
  BOARD_BASIE_SWING: {
    id: 'BOARD_BASIE_SWING',
    jukeboxNumber: 2,
    displayTitle: '02 · 30 Rock Big-Band Swing',
    relPath: 'assets/v10/music/02_board_basie_swing.mp3',
    baseGain: 0.82,
    isThinkBed: false,
  },
  BOARD_LATIN_BRASS: {
    id: 'BOARD_LATIN_BRASS',
    jukeboxNumber: 3,
    displayTitle: '03 · Tijuana Brass Bounce',
    relPath: 'assets/v10/music/03_board_latin_brass.mp3',
    baseGain: 0.82,
    isThinkBed: false,
  },
  BOARD_SOUL_STRUT: {
    id: 'BOARD_SOUL_STRUT',
    jukeboxNumber: 4,
    displayTitle: '04 · Burbank Soul-Jazz Strut',
    relPath: 'assets/v10/music/04_board_soul_jazz_strut.mp3',
    baseGain: 0.82,
    isThinkBed: false,
  },
  BOARD_UPTEMPO_SAX: {
    id: 'BOARD_UPTEMPO_SAX',
    jukeboxNumber: 5,
    displayTitle: '05 · Uptempo Sax & Brass Shout',
    relPath: 'assets/v10/music/05_board_uptempo_sax_brass.mp3',
    baseGain: 0.80,
    isThinkBed: false,
  },
  BOARD_HOLLYWOOD: {
    id: 'BOARD_HOLLYWOOD',
    jukeboxNumber: 6,
    displayTitle: '06 · Sunset Strip Big-Band Bossa',
    relPath: 'assets/v10/music/06_board_hollywood_bossa.mp3',
    baseGain: 0.80,
    isThinkBed: false,
  },
  THINK_VIBES_A: {
    id: 'THINK_VIBES_A',
    jukeboxNumber: 7,
    displayTitle: '07 · Cool Vibes & Brushes (Think! A)',
    relPath: 'assets/v10/music/07_think_cool_vibes_a.mp3',
    baseGain: 0.64,
    isThinkBed: true,
  },
  THINK_JAZZ_B: {
    id: 'THINK_JAZZ_B',
    jukeboxNumber: 8,
    displayTitle: '08 · Velvet Jazz Combo (Think! B)',
    relPath: 'assets/v10/music/08_think_cool_jazz_b.mp3',
    baseGain: 0.64,
    isThinkBed: true,
  },
  THINK_HIGH_STAKES: {
    id: 'THINK_HIGH_STAKES',
    jukeboxNumber: 9,
    displayTitle: '09 · Isolation Booth Suspense',
    relPath: 'assets/v10/music/09_think_high_stakes_noir.mp3',
    baseGain: 0.68,
    isThinkBed: true,
  },
  SHOWPIECE_CHASE: {
    id: 'SHOWPIECE_CHASE',
    jukeboxNumber: 10,
    displayTitle: '10 · Big Wheel Brass Chase',
    relPath: 'assets/v10/music/10_showpiece_wheel_chase.mp3',
    baseGain: 0.84,
    isThinkBed: false,
  },
  SHOWROOM_LOUNGE: {
    id: 'SHOWROOM_LOUNGE',
    jukeboxNumber: 11,
    displayTitle: '11 · Velvet Showroom Lounge',
    relPath: 'assets/v10/music/11_showroom_lounge_bossa.mp3',
    baseGain: 0.76,
    isThinkBed: false,
  },
  WINNERS_FINALE: {
    id: 'WINNERS_FINALE',
    jukeboxNumber: 12,
    displayTitle: '12 · Winner’s Circle Finale',
    relPath: 'assets/v10/music/12_winners_circle_finale.mp3',
    baseGain: 0.85,
    isThinkBed: false,
  },
  ACT2_DOUBLE_MAMBO: {
    id: 'ACT2_DOUBLE_MAMBO',
    jukeboxNumber: 13,
    displayTitle: '13 · Double-Dollars Brass Mambo',
    relPath: 'assets/v10/music/13_act2_double_dollars_mambo.mp3',
    baseGain: 0.82,
    isThinkBed: false,
  },
  FINAL_WAGER_SUSPENSE: {
    id: 'FINAL_WAGER_SUSPENSE',
    jukeboxNumber: 14,
    displayTitle: '14 · Final Wager Suspense Brass',
    relPath: 'assets/v10/music/14_final_wager_suspense_brass.mp3',
    baseGain: 0.78,
    isThinkBed: true,
  },
  BLITZ_UPTEMPO_BURN: {
    id: 'BLITZ_UPTEMPO_BURN',
    jukeboxNumber: 15,
    displayTitle: '15 · 60s Blitz Big-Band Burner',
    relPath: 'assets/v10/music/15_blitz_uptempo_burn.mp3',
    baseGain: 0.82,
    isThinkBed: false,
  },
  CREDITS_VELVET_BALLAD: {
    id: 'CREDITS_VELVET_BALLAD',
    jukeboxNumber: 16,
    displayTitle: '16 · Late-Night Velvet Sign-Off',
    relPath: 'assets/v10/music/16_credits_velvet_ballad.mp3',
    baseGain: 0.78,
    isThinkBed: false,
  },
  BOARD_WESTCOAST_COOL: {
    id: 'BOARD_WESTCOAST_COOL',
    jukeboxNumber: 17,
    displayTitle: '17 · West-Coast Cool Brass Swing',
    relPath: 'assets/v10/music/17_board_westcoast_cool.mp3',
    baseGain: 0.80,
    isThinkBed: false,
  },
  BOARD_HAMMOND_SOUL: {
    id: 'BOARD_HAMMOND_SOUL',
    jukeboxNumber: 18,
    displayTitle: '18 · Soul-Groove Horn Strut',
    relPath: 'assets/v10/music/18_board_hammond_soul_swing.mp3',
    baseGain: 0.80,
    isThinkBed: false,
  },
  THINK_LATE_BRUSHES: {
    id: 'THINK_LATE_BRUSHES',
    jukeboxNumber: 19,
    displayTitle: '19 · Late-Night Cool Brushes (Think! C)',
    relPath: 'assets/v10/music/19_think_late_night_brushes.mp3',
    baseGain: 0.64,
    isThinkBed: true,
  },
  CURTAIN_SHOWTIME: {
    id: 'CURTAIN_SHOWTIME',
    jukeboxNumber: 20,
    displayTitle: '20 · Curtain Showtime Brass Fanfare',
    relPath: 'assets/v10/music/20_curtain_showtime_fanfare.mp3',
    baseGain: 0.82,
    isThinkBed: false,
  },
};

export const LIVE_BAND_JUKEBOX_ORDER_V10: readonly LiveBandTrackIdV10[] = [
  'TITLE_BRASS',
  'BOARD_BASIE_SWING',
  'BOARD_LATIN_BRASS',
  'BOARD_SOUL_STRUT',
  'BOARD_UPTEMPO_SAX',
  'BOARD_HOLLYWOOD',
  'THINK_VIBES_A',
  'THINK_JAZZ_B',
  'THINK_HIGH_STAKES',
  'SHOWPIECE_CHASE',
  'SHOWROOM_LOUNGE',
  'WINNERS_FINALE',
  'ACT2_DOUBLE_MAMBO',
  'FINAL_WAGER_SUSPENSE',
  'BLITZ_UPTEMPO_BURN',
  'CREDITS_VELVET_BALLAD',
  'BOARD_WESTCOAST_COOL',
  'BOARD_HAMMOND_SOUL',
  'THINK_LATE_BRUSHES',
  'CURTAIN_SHOWTIME',
];

const BOARD_VARIANT_TRACK_RING: readonly LiveBandTrackIdV10[] = [
  'BOARD_LATIN_BRASS',     // Chart 0: Latin / Tijuana Brass
  'BOARD_BASIE_SWING',     // Chart 1: Count Basie Swing
  'BOARD_HOLLYWOOD',       // Chart 2: West-Coast Hollywood Big Band
  'BOARD_SOUL_STRUT',      // Chart 3: Soul-Jazz Brass & Boogaloo
  'BOARD_UPTEMPO_SAX',     // Chart 4: Uptempo Sax Soli & Shout Chorus
  'BOARD_WESTCOAST_COOL',  // Chart 5: West-Coast Cool Brass Swing
  'BOARD_HAMMOND_SOUL',    // Chart 6: Late-60s Soul-Groove Horn Strut
  'ACT2_DOUBLE_MAMBO',     // Chart 7: Act 2 Double-Dollars Mambo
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
  private manualJukeboxTrackId: LiveBandTrackIdV10 | null = null;
  private lastSceneKey = '';
  private unlockedAtMs = 0;
  private lastLoadFailed = false;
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

  /**
   * Synchronously arms the first-touch suppression window BEFORE `ctx.resume()` or
   * sample preloads run so zero synthetic fallback chords ever leak during MP3 decode!
   */
  public notifyGestureUnlocking(): void {
    if (this.disposed) return;
    this.unlocked = true;
    if (this.unlockedAtMs <= 0) {
      this.unlockedAtMs = Date.now();
    }
  }

  /**
   * Awaits any currently decoding live-band MP3 buffer (bounded by `maxWaitMs`)
   * so PCM verification captures hear the real 18-piece ensemble immediately.
   */
  public async waitForInflightDecode(maxWaitMs = 950): Promise<void> {
    if (this.inflightLoads.size === 0) return;
    await Promise.race([
      Promise.allSettled(Array.from(this.inflightLoads.values())),
      new Promise<void>((r) => setTimeout(r, maxWaitMs)),
    ]);
  }

  /**
   * Returns true while a live band recording is either playing OR actively decoding
   * during the first-tap unlock window so the step-sequencer never blips!
   */
  public isLoadingOrPlayingRealBand(): boolean {
    if (this.isPlayingRealBand()) return true;
    if (this.inflightLoads.size > 0) return true;
    if (
      this.unlocked &&
      !this.lastLoadFailed &&
      this.unlockedAtMs > 0 &&
      Date.now() - this.unlockedAtMs < 1800
    ) {
      return true;
    }
    return false;
  }

  public getActiveTrackId(): LiveBandTrackIdV10 | null {
    return this.activeHandle && !this.activeHandle.stopping ? this.activeHandle.trackId : null;
  }

  public getActiveTrackSpec(): LiveBandTrackSpecV10 {
    const id = this.getActiveTrackId() ?? this.manualJukeboxTrackId ?? this.desiredTrackId;
    return LIVE_BAND_TRACK_SPECS_V10[id] ?? LIVE_BAND_TRACK_SPECS_V10.TITLE_BRASS;
  }

  public getJukeboxTrackCount(): number {
    return LIVE_BAND_JUKEBOX_ORDER_V10.length;
  }

  /**
   * Cycles immediately to the next recording across all 20 Studio 6A Bandstand charts!
   */
  public cycleNextJukeboxTrack(state: LiveBandTargetInputV10): LiveBandTrackSpecV10 {
    const currentId = this.getActiveTrackId() ?? this.manualJukeboxTrackId ?? this.desiredTrackId;
    const curIdx = LIVE_BAND_JUKEBOX_ORDER_V10.indexOf(currentId);
    const nextIdx = (curIdx + 1) % LIVE_BAND_JUKEBOX_ORDER_V10.length;
    const nextId = LIVE_BAND_JUKEBOX_ORDER_V10[nextIdx];
    this.manualJukeboxTrackId = nextId;
    this.desiredTrackId = nextId;
    this.unlocked = true;
    if (this.unlockedAtMs <= 0) this.unlockedAtMs = Date.now();
    void this.syncState({ ...state, isMusicRunning: true });
    return LIVE_BAND_TRACK_SPECS_V10[nextId];
  }

  public computeTargetTrack(state: LiveBandTargetInputV10): LiveBandTrackIdV10 {
    const sceneKey = `${state.sceneId}|${state.overlayMode}|${state.clueSanctuaryActive}`;
    if (this.lastSceneKey && this.lastSceneKey !== sceneKey) {
      this.manualJukeboxTrackId = null;
    }
    this.lastSceneKey = sceneKey;

    if (this.manualJukeboxTrackId) {
      return this.manualJukeboxTrackId;
    }

    // Advance 4-track Think! combo alternator cleanly on rising edge into QUESTION_OPEN
    if (state.clueSanctuaryActive && !this.lastSanctuaryState) {
      this.thinkCueAlternator += 1;
    }
    this.lastSanctuaryState = state.clueSanctuaryActive;

    if (state.overlayMode === 'CREDITS') {
      return 'CREDITS_VELVET_BALLAD';
    }
    if (state.overlayMode === 'FINAL_WAGER') {
      return 'FINAL_WAGER_SUSPENSE';
    }
    if (state.overlayMode === 'WINNERS') {
      return 'WINNERS_FINALE';
    }
    if (state.overlayMode === 'SHOWROOM') {
      return 'SHOWROOM_LOUNGE';
    }
    if (state.sceneId === 'TRAPDOOR_BLITZ') {
      return 'BLITZ_UPTEMPO_BURN';
    }
    if (state.overlayMode === 'SHOWPIECE') {
      return this.boardTurnShift % 2 === 0 ? 'SHOWPIECE_CHASE' : 'CURTAIN_SHOWTIME';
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
      // Rotate QUESTION_OPEN across 4 distinct real Think! jazz/vibes/brushes tracks!
      const thinkRing: readonly LiveBandTrackIdV10[] = [
        'THINK_VIBES_A',
        'THINK_JAZZ_B',
        'THINK_LATE_BRUSHES',
        'THINK_HIGH_STAKES',
      ];
      return thinkRing[this.thinkCueAlternator % thinkRing.length];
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
    if (this.unlockedAtMs <= 0) {
      this.unlockedAtMs = Date.now();
    }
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
        if (!res.ok) {
          this.lastLoadFailed = true;
          return null;
        }
        const arr = await res.arrayBuffer();
        const decoded = await ctx.decodeAudioData(arr);
        this.decodedCache.set(trackId, decoded);
        this.lastLoadFailed = false;
        return decoded;
      } catch {
        this.lastLoadFailed = true;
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
