// ============================================================================
// WORLD'S SMARTEST: FIFTY MILLION WATCHING (v7.0 Gold Master)
// Master Showtime Orchestrator (`src/v7/ShowtimeAppV7.ts`)
// Wires 100% of Live Gameplay:
//  - WebGL2StageEngineV7 (10 Grounded Stages, 44°–49° Auto-Fit, 1.15 Bloom)
//  - InteractiveBoard3DControllerV7 (12 Kinetic +22° 3D Boards & 16 Live Twists)
//  - TactileContraptions14V7 (14 1-Gesture Contraptions, 4K Globe, 20 Cyanotypes)
//  - ShowbandAudioEngineV7 (12 Genre-Honest Scenes, 5 XAG Buses, ANSI VU Meter)
//  - CorpusManagerV7 (12-Gate Anti-Slop Clues, Bitset Ledger, 25-Match Cooldown)
//  - CampaignDirectorV7 & BroadcastChromeUIV7 (90 Episodes, 28 Relics, 36 Trophies)
// ============================================================================

import * as THREE from 'three';
import {
  ALL_CATEGORIES_V7,
  ALL_GREMLIN_SKIT_IDS_V8,
  ALL_RIVAL_IDS_V7,
  isTwoPaddleCardStyleV7,
  type AntiWallMercyProfileV9,
  type BoardIdV7,
  type BoardPlayModeV9,
  type BoardTileNodeV7,
  type BoardTwistIdV7,
  type BoardUnlockTopologyV7,
  type BroadcastActNumberV7,
  type BroadcastBoothConfigV9,
  type BroadcastSettingsV7,
  type CategoryIdV7,
  type ClassicTvTileTwistV9,
  type ClueRecordV7,
  type CouchShowdownLaunchSpecV8,
  type CoupRegimeIdV7,
  type CpuPlaystyleIdV7,
  type CpuTemperamentIdV7,
  type CrowdMoodV9,
  type DiagnosticOpenViewNameV9,
  type DifficultyModeV7,
  type DifficultyTierV7,
  type DomainIdV7,
  type EpisodeBlueprintV7,
  type GremlinSkitIdV8,
  type InstantBargainItemV8,
  CAREER_MEDAL_SPECS_V7,
  type CareerMedalIdV7,
  type NextEpisodeCliffhangerTeaserV7,
  type PortraitEmotionV7,
  type ReactiveSignIdV9,
  type RivalIdV7,
  type SeasonIdV7,
  type StageEngineContract,
  type StageWorldIdV7,
  type SweepsNightNumberV9,
  type ToyIdV7,
  type ToyResolutionV7,
  type VibePackIdV9,
  type WindowWsDiagnosticsV7,
} from './contracts_v7';
import {
  ShowbandAudioEngineV7,
  type CheatTellChannelV7,
} from './audio/ShowbandAudioEngineV7';
import {
  BOARD_MODE_RULE_BANNERS_V7,
  BOARD_MODE_RULE_BANNERS_V9,
  BOARD_TWIST_SPECS_V7,
  BOARD_UNLOCK_TOPOLOGY_SPECS_V7,
  BoardTwistsEngineV7,
  DEFAULT_RIVAL_PLAYSTYLE_V7,
  DEFAULT_RIVAL_TEMPERAMENT_V7,
  drawCombinatorialBoardComboV7,
  evaluateCpuTurnOutcomeV7,
  isR7BoardPlayModeV9,
  pickAntiRepeatBoardModeV9,
  type BoardPlayModeV7,
} from './boards/BoardTwistsEngineV7';
import {
  ALL_BOARD_IDS_V7,
  BOARD_SPECS_V7,
  InteractiveBoard3DControllerV7,
} from './boards/InteractiveBoards3DV7';
import {
  loadContestantProfileV12,
  openContestantCastingModalV12,
  resolveContestantProfileV12,
  saveContestantProfileV12,
  subscribeContestantProfileV12,
} from '../v12/ContestantProfileV12';
import {
  CAST_PROFILES_V7,
  RELIC_CATALOG_V7,
  TROPHY_CATALOG_V7,
  evaluatePreTurnRelicHooksV7,
  evaluateTurnEconomyV7,
} from './campaign/CastAndRelicsCatalogV7';
import {
  CampaignDirectorV7,
  getNextEpisodeCliffhangerTeaserV7,
  resolveEpisodeDifficultyPlanV11,
  type EpisodeOutcomeSummaryV7,
  type VipJuryBallotV7,
} from './campaign/FiftyMillionCampaignV7';
import {
  StudioAnnouncerControllerV7,
  getHostAnswerRevealLineV7,
  getHostLockInQuipV7,
  getHostQuestionIntroLineV7,
  type EmceeMoodV7,
} from './campaign/StudioAnnouncerV7';
import {
  buildDailyArchiveCatalogV8,
  buildDailyBroadcastBlueprintV7,
  classifyDailyTileOutcomeV7,
  computeDailyPercentileRankV8,
  formatDailyBroadcastEmojiShareCardV7,
  getDailyBroadcastSaveV7,
  getDeterministicDailyTurnSeedV7,
  getLocalDateIsoV7,
  getTodayBroadcastBlueprintV7,
  recordArchiveDailyResultV8,
  recordDailyBroadcastCompletionV7,
  resolveDailyBroadcastBoardConfigV9,
  type DailyBroadcastBlueprintV7,
  type DailyTileHistoryTokenV7,
} from './campaign/DailyBroadcastV7';
import {
  loadCareerStatsLedgerV8,
  recordBargainBoughtStatV8,
  recordClueAttemptStatV8,
  recordFinalWagerStatV8,
  recordGremlinSurvivedStatV8,
  recordMatchCompletedStatV8,
  recordVaultCrackedStatV8,
} from './campaign/CareerStatsLedgerV8';
import { CpuTwistAndHeelDirectorV8 } from './campaign/CpuTwistAndHeelDirectorV8';
import {
  CorpusManagerV7,
  getFriendlyCategoryLabelV7,
} from './corpus/CorpusManagerV7';
import { LitTrophyVaultRendererV7 } from './engine/LitTrophyVaultV7';
import { STAGE_WORLD_SPECS_V7 } from './engine/StageWorldsV7';
import { WebGL2StageEngineV7 } from './engine/WebGL2StageEngineV7';
import {
  ALL_TOY_IDS_V7,
  TOY_CONTRAPTION_META_V7,
  mountTactileContraptionV7,
  type MountedTactileContraptionV7,
  type TactileSfxEventV7,
} from './toys/TactileContraptions14V7';
import { mountFourShutterLadderDeluxeV8 } from './toys/FourShutterLadderDeluxeV8';
import {
  BroadcastChromeUIV7,
  type PostAnswerChainBadgeV13,
} from './ui/BroadcastChromeUIV7';
import type {
  ChainOwnerV13,
  ScrabbleChainEvaluationV13,
} from '../v13/ScrabbleChainEngineV13';
import {
  TitleAndOnboardingControllerV7,
  type QuickPlaySelectionV7,
} from './ui/TitleAndOnboardingV7';
import {
  TvTwistTheaterV7,
  type BigWheelSpinResultV7,
} from './ui/TvTwistTheaterV7';
import { StudioBroadcastVfxV7, type ScorePopToneV7 } from './vfx/StudioBroadcastVfxV7';
import { ReactionPipMonitorV8 } from './ui/ReactionPipMonitorV8';
import {
  StudioReboundPotControllerV8,
  evaluatePostAnswerFlavorV8,
  flashPopularMythKlaxonV8,
} from './ui/KlaxonAndReboundStageV8';
import { runCurtainCallBargainShowpieceV8 } from './ui/CurtainCallBargainShowpieceV8';
import { playGremlinCartoonSkitV8 } from './ui/GremlinCartoonTheaterV8';
import {
  CouchPartyMatchDirectorV8,
  openCouchPartySetupSheetV8,
  playHotMicPrivacyHandoffCard,
  runCouchBlindFinalShowdownV8,
  showCouchWinnerCheckCeremonyV8,
  type CouchShowdownLaunchSpecV9,
} from './ui/CouchPartyShowdownDeluxeV8';
import {
  SWEEPS_NIGHT_SPECS_V9,
  awardFreeCurtainTicketsV9,
  awardPlinkoTokensV9,
  computeBlitzShowroomCashV9,
  computeCouchShowdownShowroomCashV9,
  computeMatchShowroomCashV9,
  computeWinnerCircleShowroomCashV9,
  creditShowroomCashV9,
  generateVipBluffScenario,
  grantShowroomPrizeV9,
  loadAtlasManifestV9,
  loadShowroomLedgerV9,
  loadSweepsStateV9,
  pickInstantBargainPrizeV9,
  resolveSweepsNightResultV9,
  startNewSweepsWeekV9,
} from '../v9/ShowroomAndCatalogsV9';
import { openShowroomModalV9 } from '../v9/ShowroomModalV9';
import { openStarburstPlinkoModalV9 } from '../v9/StarburstPlinkoUI';
import { openSweepsWeekModalV9 } from '../v9/SweepsWeekModalV9';
import { openVipBluffModalV9 } from '../v9/VipBluffModalV9';
import { openBroadcastTapeVaultDrawerV8 } from './ui/BroadcastTapeVaultDrawerV8';
import {
  renderWalnutConsoleTvShareCanvasV8,
  shareWalnutTvCardImageV8,
} from './ui/WalnutTvShareCanvasV8';
import { openCareerStatsDashboardModalV8 } from './ui/CareerStatsDashboardV8';
import {
  getQuestionPlainMicroTipV8,
  maybeOpenFirstTimeCoachV8,
  openStudioCoachOnDemandV8,
  resolveBoardModeGuideKeyV8,
  resolveQuestionGuideKeyV8,
  resolveQuestionTimerSecondsV8,
  setAutoTipsMutedV8,
  type StudioCheatIdV8,
} from './ui/SmartStudioCoachV8';
import {
  isAutoPlayShowIntroEnabledV8,
  play1966EndCreditsV8,
  playBroadcastShowIntroV8,
  preloadBroadcastIntroPlatesV8,
  setAutoPlayShowIntroEnabledV8,
} from './ui/ShowBroadcastIntroAndCreditsV8';

const SHOWRUNNER_META_STORAGE_KEY_V7 = 'ws_v7_showrunner_meta_1';

interface ShowrunnerPersistedMetaV7 {
  scoutingNotebook: Record<
    string,
    {
      revealedStrong: CategoryIdV7[];
      revealedWeak: CategoryIdV7[];
      traitRevealed?: boolean;
    }
  >;
  returningChampStreak: number;
  recentBoardCombos: string[];
  careerMedalCounts?: Partial<Record<CareerMedalIdV7, number>>;
  masteredBoardModes?: BoardPlayModeV7[];
  masteredBoardModesV9?: BoardPlayModeV9[];
  masteredDifficulties?: DifficultyModeV7[];
  masteredModeDifficulties?: string[];
}

export type MatchPhaseV7 =
  | 'HUB'
  | 'BOARD_SELECT'
  | 'QUESTION_OPEN'
  | 'POST_ANSWER_THEATER'
  | 'RIVAL_TURN'
  | 'REBOUND_STEAL_PROMPT'
  | 'CANARY_BREAK'
  | 'CEREMONY';

const TOTAL_TURNS_PER_MATCH = 10;

function sleepMs(ms: number): Promise<void> {
  return new Promise((resolve) => {
    window.setTimeout(resolve, Math.max(0, ms));
  });
}

export class ShowtimeAppV7 {
  public readonly engine: WebGL2StageEngineV7;
  public readonly board: InteractiveBoard3DControllerV7;
  public readonly audio: ShowbandAudioEngineV7;
  public readonly corpus: CorpusManagerV7;
  public readonly campaign: CampaignDirectorV7;
  public readonly ui: BroadcastChromeUIV7;
  public readonly titleHub: TitleAndOnboardingControllerV7;
  public readonly twistTheater: TvTwistTheaterV7;
  public readonly announcer: StudioAnnouncerControllerV7;
  public readonly vfx: StudioBroadcastVfxV7;
  public readonly pipMonitor: ReactionPipMonitorV8;
  public readonly reboundPot: StudioReboundPotControllerV8;
  private readonly cpuHeelDirector = new CpuTwistAndHeelDirectorV8();

  private readonly canvasRoot: HTMLElement;
  private readonly uiRoot: HTMLElement;
  private activeVaultRenderer: LitTrophyVaultRendererV7 | null = null;
  private activeContraption: MountedTactileContraptionV7 | null = null;
  private instantBargainOfferedInMatch = false;
  private activeCouchDirector: CouchPartyMatchDirectorV8 | null = null;
  private isArchiveDailyReplay = false;
  private inQaQueryPreviewMode = false;

  // Live Match Runtime State
  private phase: MatchPhaseV7 = 'HUB';
  private activeBlueprint: EpisodeBlueprintV7;
  private activeSeasonId: SeasonIdV7 = 1;
  private chosenCoupRegimeForPivot: Exclude<CoupRegimeIdV7, 'NONE'> | undefined;
  private isQuickPlay = false;
  private isDailyBroadcast = false;
  private activeDailyBlueprint: DailyBroadcastBlueprintV7 | null = null;
  private dailyTileHistory: DailyTileHistoryTokenV7[] = [];
  private totalTurnsInCurrentMatch = TOTAL_TURNS_PER_MATCH;
  private activePlayMode: BoardPlayModeV7 = 'CLASSIC_TOTE';
  private activeUnlockTopology: BoardUnlockTopologyV7 = 'CLASSIC_OPEN';

  private turnNumber = 1;
  private playerMatchScore = 0;
  private rivalMatchScore = 0;
  private rivalExpectedMatchScore = 1850;
  private currentStreak = 0;
  private cpuStreak = 0;
  private cpuTiltTurnsRemaining = 0;
  private correctCountInMatch = 0;
  private cluesAnsweredInMatch = 0;
  private blitzCorrectCount = 0;
  private isBlitzPhase = false;
  private isAct3Showdown = false;
  private isFinalWagerPhase = false;
  private activeFinalWagerResolveHandler: ((res: ToyResolutionV7) => void) | null = null;
  private skipCurtainRaiserOnce = false;
  private boardSelectArmedAtMs = 0;
  private lastCanvasTileTapMs = -9999;
  private lastQuestionPointerDownMs = -9999;
  private rivalFrozenTurnsRemaining = 0;

  // 3 Illuminated Studio Cheats Per Match + Bargain Perks + Non-Nagging Coach State
  private fiftyFiftyAvailableInMatch = true;
  private audiencePollAvailableInMatch = true;
  private freeSwapAvailableInMatch = true;
  private finalWagerShieldArmedInMatch = false;
  private activeNoTimerInTurn = false;
  private coachModalOpen = false;
  private activeTurnLifelineUsed: StudioCheatIdV8 | null = null;
  private gremlinSkitCursor = 0;
  private gremlinHitCountPlayerInMatch = 0;
  private gremlinHitCountRivalInMatch = 0;
  private newlyScoutedWeakInMatch: CategoryIdV7[] = [];
  private newlyScoutedStrongInMatch: CategoryIdV7[] = [];
  private pendingDiscoveryBannerText: string | null = null;
  private playedRevealOnPadThisTurn = false;
  private rivalTurnSkipRequested = false;

  private activeTileIndex: number | null = null;
  private activeClue: ClueRecordV7 | null = null;
  private activeToyId: ToyIdV7 = 'TOY_01_KNIFE_SWITCH';
  private activeClutchMomentInTurn = false;
  private clueOpenedAtMs = 0;
  private remainingClueSec = 32;
  private activeMysteryChipsMult = 1.0;
  private pendingNextTurnWheelMult = 1.0;
  private activeSecretSquareBonusMult = 0;
  private activeMatchSeedOffset = 19660601;
  private detachToyChoiceCapture: (() => void) | null = null;
  private lastTickedWholeSec = 99;

  // Narrative, Canary, Booth Tell & Censor Capacitor State
  private activeJuryBallot: VipJuryBallotV7 | null = null;
  private respectedAmberTruceInMatch = false;
  private poachedAmberTruceInMatch = false;
  private pocketedCanaryThisMatch = false;
  private canaryPendingNextTurn = false;
  private boothArrestsInMatch = 0;
  private cleanBonusCashInMatch = 0;
  private contrabandBonusCashInMatch = 0;
  private claimedDomainsInMatch = new Set<DomainIdV7>();
  private seenEntitiesInMatch: string[] = [];
  private earnedTrophiesInMatch = new Set<string>();

  private boothTellActive = false;
  private boothTellChannel: CheatTellChannelV7 | null = null;
  private boothTellRemainingSec = 0;
  private boothTellSparkAccumSec = 0;

  private censorHeld = false;
  private censorCharge01 = 0;
  private censorShieldChargedThisMatch = false;
  private rivalFastForwardHeld = false;

  // Pointer, Pinch-to-Zoom & Drag-to-Pan State for Direct 3D Board Play
  private pointerDownPos: { x: number; y: number } | null = null;
  private lastDragClientPos: { x: number; y: number } | null = null;
  private activePointers = new Map<number, { x: number; y: number }>();
  private pinchInitialDist: number | null = null;
  private pinchInitialZoom = 1.0;
  private gestureDidPanOrPinch = false;
  private draggingCrossfader = false;
  private readonly detachListeners: Array<() => void> = [];
  private matchGenerationId = 0;
  private disposed = false;

  // v9 Broadcast Expansion State (Showroom, Sweeps, Blitz, Custom Booth, Hot Mic, Turbo, TKO, Signs)
  private activeBoothConfig: BroadcastBoothConfigV9 | null = null;
  private turboModeEnabled = false;
  private activeSweepsMatchContext: {
    night: SweepsNightNumberV9;
    isRevengeMatch: boolean;
  } | null = null;
  private activeAntiWallMercy: AntiWallMercyProfileV9 | null = null;
  private activeMatchRetryNonce = 0;
  private quickRematchNonce = 0;
  private isQuickRematchPending = false;
  private activeQuickPlaySelection: QuickPlaySelectionV7 | undefined = undefined;
  private activeQuickPlayPreferredMode: BoardPlayModeV9 | undefined = undefined;
  private activeBoardModeV9: BoardPlayModeV9 = 'CLASSIC_TOTE';
  private studioSignStates: Record<ReactiveSignIdV9, boolean> = {
    ON_THE_AIR: false,
    APPLAUSE: false,
    LAUGH: false,
    JACKPOT: false,
  };
  private crowdMood: CrowdMoodV9 = 'IDLE';
  private signResetTimers: Partial<Record<ReactiveSignIdV9, number>> = {};
  private crowdMoodResetTimer: number | null = null;
  private isStandaloneBlitz = false;
  private blitzTimeRemainingSec = 60.0;
  private blitzScore = 0;
  private blitzHits = 0;
  private blitzStreak = 0;
  private blitzPassesUsed = 0;
  private blitzPassCooldownSec = 0;
  private blitzTransitionBusy = false;
  private blitzCluesAnswered = 0;
  private blitzBestStreak = 0;
  private blitzGenId = 0;
  private blitzLastTickedSec = 99;
  private blitzLastCooldownHudRounded = -1;
  private blitzCurrentClue: ClueRecordV7 | null = null;
  private seenBlitzQids = new Set<number>();
  private seenBlitzEntities = new Set<string>();
  private blitzCeremonyBackdropEl: HTMLElement | null = null;
  private activeHotMicTurn: {
    saboteur: 0 | 1;
    receiver: 0 | 1;
    tileIndex: number;
    tileValue: number;
  } | null = null;

  constructor(canvasRoot: HTMLElement, uiRoot: HTMLElement) {
    this.canvasRoot = canvasRoot;
    this.uiRoot = uiRoot;

    // 1. Persistent 90-Episode Campaign, Scouting Meta, Corpus & Psychoacoustic Showband Engine
    this.campaign = new CampaignDirectorV7();
    this.hydrateShowrunnerMetaIntoSave();
    const initialSave = this.campaign.getState();
    this.activeBlueprint = this.campaign.getCurrentEpisodeBlueprint();
    this.activeSeasonId = this.activeBlueprint.season;

    this.corpus = new CorpusManagerV7();
    void this.corpus.init();
    void loadAtlasManifestV9();

    this.audio = new ShowbandAudioEngineV7(initialSave.settings);

    // 2. Hardware WebGL2 Stage Engine (10 Grounded Stages + Frustum Auto-Fitter)
    const hasQaViewBoot =
      typeof window !== 'undefined' && new URLSearchParams(window.location.search).has('qa_view');
    const bootStageId = hasQaViewBoot
      ? this.activeBlueprint.stageId
      : 'STAGE_01_IBC_DAYTIME_FUNK';
    const bootBoardId = hasQaViewBoot
      ? this.activeBlueprint.boardId
      : 'BOARD_01_FUNK_CROSSFADER';
    this.engine = new WebGL2StageEngineV7({
      container: this.canvasRoot,
      initialStageId: bootStageId,
      preserveDrawingBuffer: false,
      reducedMotion: initialSave.settings.reducedMotion,
    });
    if (hasQaViewBoot && initialSave.activeCoupRegime !== 'NONE') {
      this.engine.setCoupRegime(initialSave.activeCoupRegime);
    }

    // 3. Interactive +22°-Raked 3D Contraption Board Controller
    const initRival = CAST_PROFILES_V7[this.activeBlueprint.rivalId] ?? CAST_PROFILES_V7.CARMEN_DELGADO;
    const initStageSpec = STAGE_WORLD_SPECS_V7[bootStageId];
    this.board = new InteractiveBoard3DControllerV7({
      mountGroup: this.engine.boardMount,
      envMap: this.engine.sharedEnvMap,
      initialBoardId: bootBoardId,
      initialTwistId: this.activeBlueprint.twistId,
      rivalId: this.activeBlueprint.rivalId,
      rivalWeakCategories: initRival.weakCategories,
      rivalStrongCategories: initRival.strongCategories,
      tableBedHex: initStageSpec.tableBedHex,
      trimVeneerHex: initStageSpec.trimVeneerHex,
      trimAccentHex: initStageSpec.trimAccentHex,
      reducedMotion: initialSave.settings.reducedMotion,
      highContrastBadges: initialSave.settings.highContrastBadges,
      onTileHoverChanged: (tileIdx) => {
        if (tileIdx !== null && this.phase === 'BOARD_SELECT') {
          this.audio.playTileHover();
        }
      },
      onMercySwitchPulled: (disarmedCount) => {
        this.audio.playKnifeSwitch();
        if (disarmedCount > 0) {
          this.earnedTrophiesInMatch.add('trophy_s2_15');
        }
      },
      onBoardGimmickTriggered: (boardId, gimmickState) => {
        this.audio.playDialDetent();
        this.audio.playSplitFlapTick();
        if (this.phase === 'BOARD_SELECT') {
          const boardSpec = BOARD_SPECS_V7[boardId];
          const twistName = BOARD_TWIST_SPECS_V7[this.activeBlueprint.twistId]?.name;
          let detail = twistName ?? boardSpec.gimmickLabel;
          if (boardId === 'BOARD_01_FUNK_CROSSFADER') {
            const side =
              gimmickState.crossfaderPosition < 0
                ? 'LEFT DECK'
                : gimmickState.crossfaderPosition > 0
                  ? 'RIGHT DECK'
                  : 'CENTER SPLIT';
            detail = `${side} ACTIVE`;
          } else if (boardId === 'BOARD_03_VAUDEVILLE_GEAR_TRAIN') {
            detail = `GEAR PHASE ${gimmickState.gearPhase + 1}/3`;
          } else if (boardId === 'BOARD_05_LARSON_SPIN_RING') {
            detail = `HOT RING #${gimmickState.larsonHotTileIndex + 1} · PASSES ${gimmickState.spinPassesUsed}`;
          } else if (boardId === 'BOARD_06_BOARDWALK_PINBALL') {
            detail = `CHARGED BUMPER #${gimmickState.chargedBumperIndex + 1}`;
          } else if (boardId === 'BOARD_07_MONTE_CARLO_SHOE') {
            detail = `SHOE PIP TOTAL ${gimmickState.baccaratShoeTotal}`;
          } else if (boardId === 'BOARD_08_GEODESIC_SUNDIAL') {
            const deg = Math.round(((gimmickState.sundialAngleRad * 180) / Math.PI + 360) % 360);
            detail = `SOLAR ANGLE ${deg}°`;
          } else if (boardId === 'BOARD_09_PIRATE_UHF_DECK') {
            detail = `UHF CARRIER ${gimmickState.tunedUhfDomain}`;
          }
          this.ui.showLiveToast(
            `🎛️ ${boardSpec.gimmickLabel.toUpperCase()} — ${detail}`,
            'brass',
            2000,
          );
        }
      },
    });

    // Re-fit portrait/landscape board layout & camera frustum on boot and viewport resize!
    const syncViewportOrientationAndFit = (): void => {
      const vw = this.canvasRoot.clientWidth || window.innerWidth;
      const vh = this.canvasRoot.clientHeight || window.innerHeight;
      this.board.setPortraitMode(vw < vh);
      this.engine.fitBoardToViewport(vw, vh);
    };
    syncViewportOrientationAndFit();
    window.addEventListener('resize', syncViewportOrientationAndFit);
    document.addEventListener('fullscreenchange', syncViewportOrientationAndFit);
    document.addEventListener('webkitfullscreenchange', syncViewportOrientationAndFit as EventListener);
    this.detachListeners.push(() => {
      window.removeEventListener('resize', syncViewportOrientationAndFit);
      document.removeEventListener('fullscreenchange', syncViewportOrientationAndFit);
      document.removeEventListener('webkitfullscreenchange', syncViewportOrientationAndFit as EventListener);
    });

    // 4. 1966 "In Living Color" Broadcast Chrome UI + Animated Title & Onboarding Hub
    this.ui = new BroadcastChromeUIV7(this.uiRoot, this.campaign, {
      onStartCampaignMatch: (bp, chosenRegime) => {
        void this.unlockAudioAndSyncHub();
        this.audio.playRubberStamp();
        this.chosenCoupRegimeForPivot = chosenRegime;
        void this.launchCampaignWithColdOpenIfNeeded(bp);
      },
      onStartQuickPlay: () => {
        void this.unlockAudioAndSyncHub();
        this.audio.playUiTap();
        void this.handleQuickPlayLaunch();
      },
      onStartDailyBroadcast: () => {
        void this.unlockAudioAndSyncHub();
        this.audio.playTileSelect();
        void this.startDailyBroadcastMatch();
      },
      onOpenHowToPlay: () => {
        void this.unlockAudioAndSyncHub();
        this.audio.playUiTap();
        if (this.phase !== 'HUB') {
          this.ui.openHowToPlayModal();
          return;
        }
        const ruleBanner = this.getActiveRuleBanner();
        this.titleHub.openHowToPlaySheet({
          episodeBlueprint: this.activeBlueprint,
          boardModeSummary: {
            modeTitle: ruleBanner.modeTitle,
            ruleSummary: ruleBanner.ruleSummary,
          },
          onClose: () => {
            if (this.phase === 'HUB') {
              this.refreshTitleHubView();
            }
          },
        });
      },
      onBoothArrestPressed: () => {
        this.handleBoothArrest();
      },
      onCensorPaddleStateChange: (held) => {
        this.handleCensorPaddleHold(held);
      },
      onSettingsChanged: (settings) => {
        this.applyBroadcastSettings(settings);
      },
      onGetActiveBandstandTrack: () => this.audio.getActiveBandstandTrack(),
      onCycleNextBandstandTrack: () => this.audio.cycleNextBandstandTrack(),
      onMountTrophyVault3D: (stageEl, initialTrophyId, unlocked) => {
        this.disposeActiveVaultRenderer();
        const vr = new LitTrophyVaultRendererV7({
          container: stageEl,
          sharedEnvMap: this.engine.sharedEnvMap,
          initialTrophyId,
          unlocked,
          reducedMotion: this.campaign.getState().settings.reducedMotion,
          finaleShowcase: this.phase === 'CEREMONY' || this.activeBlueprint.isFinale,
        });
        vr.start();
        this.activeVaultRenderer = vr;
        return () => {
          this.disposeActiveVaultRenderer();
        };
      },
      onSelectTrophyIn3DVault: (trophyId, unlocked) => {
        this.audio.playUiTap();
        this.activeVaultRenderer?.setTrophy(trophyId, unlocked);
      },
      onLiveScoreBurnPurchase: (nextScore) => {
        this.audio.playRubberStamp();
        this.playerMatchScore = nextScore;
        this.syncTopBroadcastBug();
      },
      onReturnToTitleHub: () => {
        const wasQuickPlay = this.isQuickPlay;
        const wasDaily = this.isDailyBroadcast;
        this.campaign.saveToStorage();
        this.persistShowrunnerMeta();
        this.audio.playRubberStamp();
        this.returnToTitleHub();
        const nextEpCode = this.campaign.getCurrentEpisodeBlueprint().code;
        const msg = wasDaily
          ? '✓ RETURNED TO STUDIO 6A HUB!'
          : wasQuickPlay
            ? '✓ QUICK SHOW STATS, SCOUTING & MEDALS SAVED!'
            : `✓ PROGRESS SAVED — READY FOR ${nextEpCode} ANYTIME!`;
        this.ui.showLiveToast(msg, 'emerald', 3000);
      },
      onAdjustBoardZoom: (deltaOrReset) => {
        this.audio.playDialDetent();
        const nextZoom =
          deltaOrReset === 'RESET'
            ? this.engine.resetCameraZoomAndPan()
            : this.engine.adjustUserZoom(deltaOrReset);
        this.ui.updateZoomReadout(nextZoom);
      },
      onToggleFullscreen: () => {
        void this.unlockAudioAndSyncHub();
        this.audio.playUiTap();
        void this.ui.handleFullscreenToggle();
      },
      onUtilityModalStateChange: (open) => {
        if (open) {
          this.announcer.dismissImmediate();
          this.pipMonitor.hide();
        }
      },
      onStartCouchParty: () => {
        void this.unlockAudioAndSyncHub();
        this.audio.playTileSelect();
        void this.openCouchPartyFlow();
      },
      onOpenCareerStats: () => {
        void this.unlockAudioAndSyncHub();
        this.audio.playUiTap();
        if (this.phase === 'HUB') {
          this.refreshTitleHubView();
        }
        this.openCareerStatsDashboard();
      },
      onOpenDailyTapeVault: () => {
        void this.unlockAudioAndSyncHub();
        this.audio.playUiTap();
        this.openDailyBroadcastTapeVault();
      },
      onPlayEndCredits: () => {
        void this.unlockAudioAndSyncHub();
        void this.playBroadcastEndCreditsNow();
      },
      onOpenWalnutShareCard: () => {
        void this.unlockAudioAndSyncHub();
        void this.shareOrDownloadWalnutTvCard();
      },
      onToggleTurbo: () => {
        this.toggleTurboMode();
      },
      onTriggerTkoWin: () => {
        void this.handleTriggerTkoWin();
      },
      onConcedeRematch: () => {
        void this.handleConcedeRematch();
      },
      onBlitzPass: () => {
        this.handleBlitzPass();
      },
      onArmHotMic: () => {
        this.handleArmHotMic();
      },
      onReplayShowIntro: () => {
        void this.unlockAudioAndSyncHub();
        void this.replayShowIntroOverlay();
      },
    });

    this.titleHub = new TitleAndOnboardingControllerV7(this.uiRoot, {
      onPlayCampaign: () => {
        void this.unlockAudioAndSyncHub();
        this.audio.playTitleShowtimeFanfare();
        const bp = this.campaign.getCurrentEpisodeBlueprint();
        void this.launchCampaignWithColdOpenIfNeeded(bp);
      },
      onPlayDailyBroadcast: () => {
        void this.unlockAudioAndSyncHub();
        this.audio.playTileSelect();
        void this.startDailyBroadcastMatch();
      },
      onPlayBlitz60: (boothConfig) => {
        void this.unlockAudioAndSyncHub();
        this.audio.playTileSelect();
        void this.startSixtySecondBlitz(boothConfig);
      },
      onOpenSweepsWeek: () => {
        void this.unlockAudioAndSyncHub();
        this.audio.playUiTap();
        void this.openSweepsWeekFlow();
      },
      onOpenShowroom: () => {
        void this.unlockAudioAndSyncHub();
        this.audio.playUiTap();
        void this.openShowroomFlow('PRIZES');
      },
      onToggleSound: () => {
        void this.unlockAudioAndSyncHub();
        this.toggleAudioMuteFromHub();
      },
      countUnseenAvailableClues: (opts) => this.corpus.countUnseenAvailableClues(opts),
      onQuickPlaySelected: (sel) => {
        void this.unlockAudioAndSyncHub();
        this.audio.playTileSelect();
        void this.handleQuickPlayLaunch(sel);
      },
      onQuickShow: (sel) => {
        void this.unlockAudioAndSyncHub();
        this.audio.playTileSelect();
        void this.handleQuickPlayLaunch(sel);
      },
      onStartCouchParty: () => {
        void this.unlockAudioAndSyncHub();
        this.audio.playTileSelect();
        void this.openCouchPartyFlow();
      },
      onOpenCareerStats: () => {
        void this.unlockAudioAndSyncHub();
        this.audio.playUiTap();
        if (this.phase === 'HUB') {
          this.refreshTitleHubView();
        }
        this.openCareerStatsDashboard();
      },
      onOpenDailyTapeVault: () => {
        void this.unlockAudioAndSyncHub();
        this.audio.playUiTap();
        this.openDailyBroadcastTapeVault();
      },
      onOpenWalnutShareCard: () => {
        void this.unlockAudioAndSyncHub();
        void this.shareOrDownloadWalnutTvCard();
      },
      onPlayEndCredits: () => {
        void this.unlockAudioAndSyncHub();
        void this.playBroadcastEndCreditsNow();
      },
      isAudioUnlocked: () => this.audio.isAudioUnlocked(),
      onRequestAudioUnlock: async () => {
        await this.unlockAudioAndSyncHub();
      },
      onOpenHowToPlay: () => {
        void this.unlockAudioAndSyncHub();
        this.audio.playUiTap();
        if (this.phase !== 'HUB') {
          this.ui.openHowToPlayModal();
          return;
        }
        const ruleBanner = this.getActiveRuleBanner();
        this.titleHub.openHowToPlaySheet({
          episodeBlueprint: this.activeBlueprint,
          boardModeSummary: {
            modeTitle: ruleBanner.modeTitle,
            ruleSummary: ruleBanner.ruleSummary,
          },
          onClose: () => {
            if (this.phase === 'HUB') {
              this.refreshTitleHubView();
            }
          },
        });
      },
      onOpenTrophyVault: () => {
        this.titleHub.hideAll();
        this.ui.openTrophyVaultModal(() => {
          if (this.phase === 'HUB') this.refreshTitleHubView();
        });
      },
      onOpenAudioSettings: () => {
        this.titleHub.hideAll();
        this.ui.openSettingsModal(() => {
          if (this.phase === 'HUB') this.refreshTitleHubView();
        });
      },
      onOpenPropShop: () => {
        void this.unlockAudioAndSyncHub();
        void this.audio.voices.playModeEntranceVoice('TRUNK');
        this.titleHub.hideAll();
        this.ui.openPropTrunkModal(false, () => {
          if (this.phase === 'HUB') this.refreshTitleHubView();
        });
      },
      onOpenEpisodeJump: () => {
        this.titleHub.hideAll();
        this.ui.openEpisodeJumpModal(() => {
          if (this.phase === 'HUB') this.refreshTitleHubView();
        });
      },
      onToggleFullscreen: () => {
        void this.unlockAudioAndSyncHub();
        this.audio.playUiTap();
        void this.ui.handleFullscreenToggle();
      },
      onUiTapSfx: () => {
        void this.unlockAudioAndSyncHub();
        this.audio.playUiTap();
      },
      onBellSfx: () => {
        void this.unlockAudioAndSyncHub();
        this.audio.playTileSelect();
      },
      onCelebrateSfx: () => {
        void this.unlockAudioAndSyncHub();
        this.audio.playTrophyUnlockChime();
      },
    });

    this.twistTheater = new TvTwistTheaterV7(this.uiRoot, {
      onUiTapSfx: () => {
        void this.unlockAudioAndSyncHub();
        this.audio.playUiTap();
      },
      onCurtainOpenSfx: (curtainNum) => {
        void this.unlockAudioAndSyncHub();
        this.audio.playMysteryCurtainSpin();
        this.stageWorld?.triggerRightCurtainReveal?.({
          chosenBay: curtainNum - 1,
          peekMs: 350,
          durationMs: 1400,
          skip: this.campaign.getState().settings.reducedMotion,
        });
      },
      onBargainBellSfx: () => {
        void this.unlockAudioAndSyncHub();
        this.audio.playInstantBargainBell();
      },
      onBargainBuySfx: () => {
        void this.unlockAudioAndSyncHub();
        this.audio.playTrophyUnlockChime();
      },
      onBargainPassSfx: () => {
        void this.unlockAudioAndSyncHub();
        this.audio.playUiTap();
      },
      onSecretSquareSfx: () => {
        void this.unlockAudioAndSyncHub();
        this.audio.playSecretSquareFanfare();
      },
      onWheelPegTickSfx: (speed01) => {
        this.playBigWheelPegTickSfx(speed01);
      },
      onWheelWinSfx: (res) => {
        if (res.kind === 'GREMLIN') {
          this.playGremlinZonkSfx();
        } else {
          this.audio.playTrophyUnlockChime();
          this.triggerApplauseSign(2.2);
        }
      },
      onBounceTickSfx: () => {
        this.audio.playSplitFlapTick();
      },
      onGremlinZonkSfx: () => {
        this.playGremlinZonkSfx();
      },
      onStudioWingZoneChange: (zone, spinWheelBoost, overlayMode) => {
        if (zone) {
          this.announcer.dismissImmediate();
          this.pipMonitor.hide();
          if (overlayMode === 'CURTAINS') {
            this.stageWorld?.resetRightCurtain?.();
          }
        } else {
          this.stageWorld?.resetRightCurtain?.();
        }
        if (spinWheelBoost) {
          this.engine.spinLeftWingWheel(11.0);
        }
        this.engine.setStudioCameraZone(
          zone ?? (this.phase === 'HUB' ? 'HUB_WIDE' : 'CENTER_TOTE'),
        );
        this.engine.setActiveWingOverlayMode(zone ? (overlayMode ?? 'NONE') : 'NONE');
      },
    });

    this.announcer = new StudioAnnouncerControllerV7(this.uiRoot, {
      reducedMotion: initialSave.settings.reducedMotion,
      highContrast: initialSave.settings.highContrastBadges,
    });

    this.vfx = new StudioBroadcastVfxV7({
      container: document.getElementById('app') ?? document.body,
      reducedMotion: initialSave.settings.reducedMotion,
      zIndex: 47,
    });

    this.pipMonitor = new ReactionPipMonitorV8(this.uiRoot, {
      reducedMotion: initialSave.settings.reducedMotion,
      interactiveDismiss: true,
    });

    this.reboundPot = new StudioReboundPotControllerV8(this.uiRoot, {
      reducedMotion: initialSave.settings.reducedMotion,
      onDropSfx: () => this.audio.showpieceFoley.playReboundPotDrop(),
      onScoopSfx: () => this.audio.showpieceFoley.playReboundPotScoop(),
    });
    this.reboundPot.setVisible(false);

    // Seed legacy stats once if needed & pre-warm 1966 painted intro plates
    loadCareerStatsLedgerV8(initialSave, getDailyBroadcastSaveV7());

    // 5. Attach Direct 3D Raycast Pointer, Touch & Keyboard Ergonomics
    this.bindInputListeners();

    // 6. Start 60fps Master Render & Telemetry Loop
    const unsubFrame = this.engine.addFrameListener((dtSec) => {
      this.onFrame(dtSec);
    });
    this.detachListeners.push(unsubFrame);
    const unsubContestant = subscribeContestantProfileV12(() => {
      if (this.disposed) return;
      this.engine.refreshContestantProfileV12();
      if (this.phase === 'HUB') {
        const activeRival =
          CAST_PROFILES_V7[this.activeBlueprint.rivalId] ?? CAST_PROFILES_V7.CARMEN_DELGADO;
        this.engine.setPodiumMatchState(
          0,
          0,
          activeRival.name,
          activeRival.portraitAsset.split('/').pop(),
          true,
          'BOTH',
        );
        this.engine.renderFrameNow(0);
      } else {
        this.syncTopBroadcastBug();
      }
    });
    this.detachListeners.push(unsubContestant);
    this.engine.start();

    // Expose read-only diagnostic & structural-verification bridge
    this.exposeDiagnosticsBridge();

    // Boot into deterministic ?qa_view= preview mode OR standard Title & Backstage Hub!
    if (!this.maybeBootIntoQaQueryPreview()) {
      this.returnToTitleHub();
    }
  }

  // --------------------------------------------------------------------------
  // Persistent Scouting Notebook, Returning-Champ Streak & Audio/Stage Bridges
  // --------------------------------------------------------------------------

  private hydrateShowrunnerMetaIntoSave(): void {
    const save = this.campaign.getState();
    if (!save.scoutingNotebook) save.scoutingNotebook = {};
    if (typeof save.returningChampStreak !== 'number') save.returningChampStreak = 0;
    if (!Array.isArray(save.recentBoardCombos)) save.recentBoardCombos = [];
    if (!save.careerMedalCounts) save.careerMedalCounts = {};
    if (!Array.isArray(save.masteredBoardModes)) save.masteredBoardModes = [];
    if (!Array.isArray(save.masteredBoardModesV9)) save.masteredBoardModesV9 = [];
    if (!Array.isArray(save.masteredDifficulties)) save.masteredDifficulties = [];
    if (!Array.isArray(save.masteredModeDifficulties)) save.masteredModeDifficulties = [];

    try {
      const raw = window.localStorage.getItem(SHOWRUNNER_META_STORAGE_KEY_V7);
      if (!raw) return;
      const parsed = JSON.parse(raw) as Partial<ShowrunnerPersistedMetaV7>;
      if (parsed.scoutingNotebook && typeof parsed.scoutingNotebook === 'object') {
        save.scoutingNotebook = {
          ...parsed.scoutingNotebook,
          ...save.scoutingNotebook,
        };
      }
      if (typeof parsed.returningChampStreak === 'number' && save.returningChampStreak === 0) {
        save.returningChampStreak = Math.max(0, Math.floor(parsed.returningChampStreak));
      }
      if (Array.isArray(parsed.recentBoardCombos) && save.recentBoardCombos.length === 0) {
        save.recentBoardCombos = parsed.recentBoardCombos.slice(-18);
      }
      if (parsed.careerMedalCounts && typeof parsed.careerMedalCounts === 'object') {
        save.careerMedalCounts = {
          ...parsed.careerMedalCounts,
          ...save.careerMedalCounts,
        };
      }
      if (Array.isArray(parsed.masteredBoardModes) && save.masteredBoardModes.length === 0) {
        save.masteredBoardModes = [...parsed.masteredBoardModes];
      }
      if (Array.isArray(parsed.masteredBoardModesV9) && save.masteredBoardModesV9.length === 0) {
        save.masteredBoardModesV9 = [...parsed.masteredBoardModesV9];
      }
      if (Array.isArray(parsed.masteredDifficulties) && save.masteredDifficulties.length === 0) {
        save.masteredDifficulties = [...parsed.masteredDifficulties];
      }
      if (
        Array.isArray(parsed.masteredModeDifficulties) &&
        save.masteredModeDifficulties.length === 0
      ) {
        save.masteredModeDifficulties = [...parsed.masteredModeDifficulties];
      }
    } catch {
      // Ignore malformed storage
    }
  }

  private persistShowrunnerMeta(): void {
    const save = this.campaign.getState();
    const payload: ShowrunnerPersistedMetaV7 = {
      scoutingNotebook: save.scoutingNotebook ?? {},
      returningChampStreak: save.returningChampStreak ?? 0,
      recentBoardCombos: (save.recentBoardCombos ?? []).slice(-18),
      careerMedalCounts: save.careerMedalCounts ?? {},
      masteredBoardModes: save.masteredBoardModes ?? [],
      masteredBoardModesV9: save.masteredBoardModesV9 ?? [],
      masteredDifficulties: save.masteredDifficulties ?? [],
      masteredModeDifficulties: save.masteredModeDifficulties ?? [],
    };
    try {
      window.localStorage.setItem(SHOWRUNNER_META_STORAGE_KEY_V7, JSON.stringify(payload));
    } catch {
      // Ignore quota errors
    }
    this.campaign.updateSettings({});
  }

  private getOrInitRivalNotebook(rivalId: RivalIdV7): {
    revealedStrong: CategoryIdV7[];
    revealedWeak: CategoryIdV7[];
    traitRevealed?: boolean;
  } {
    const save = this.campaign.getState();
    if (!save.scoutingNotebook) save.scoutingNotebook = {};
    let entry = save.scoutingNotebook[rivalId];
    if (!entry) {
      entry = { revealedStrong: [], revealedWeak: [], traitRevealed: false };
      save.scoutingNotebook[rivalId] = entry;
    }
    return entry;
  }

  private discoverRivalWeakCategory(rivalId: RivalIdV7, category: CategoryIdV7): boolean {
    const profile = CAST_PROFILES_V7[rivalId];
    if (!profile || !profile.weakCategories.includes(category)) return false;
    const entry = this.getOrInitRivalNotebook(rivalId);
    if (entry.revealedWeak.includes(category)) return false;
    entry.revealedWeak.push(category);
    if (!this.newlyScoutedWeakInMatch.includes(category)) {
      this.newlyScoutedWeakInMatch.push(category);
    }
    const twists = this.getLiveTwistsEngine();
    twists?.updateRuntimeMatchFlags(
      { scoutedWeakCategories: entry.revealedWeak },
      this.board.getTiles() as never,
    );
    this.board.refreshAllTilePlaques();
    this.persistShowrunnerMeta();
    return true;
  }

  private discoverRivalStrongCategory(rivalId: RivalIdV7, category: CategoryIdV7): boolean {
    const profile = CAST_PROFILES_V7[rivalId];
    if (!profile || !profile.strongCategories.includes(category)) return false;
    const entry = this.getOrInitRivalNotebook(rivalId);
    if (entry.revealedStrong.includes(category)) return false;
    entry.revealedStrong.push(category);
    if (!this.newlyScoutedStrongInMatch.includes(category)) {
      this.newlyScoutedStrongInMatch.push(category);
    }
    this.persistShowrunnerMeta();
    return true;
  }

  private discoverRivalTrait(rivalId: RivalIdV7): void {
    const entry = this.getOrInitRivalNotebook(rivalId);
    if (!entry.traitRevealed) {
      entry.traitRevealed = true;
      this.persistShowrunnerMeta();
    }
  }

  private getLiveTwistsEngine(): BoardTwistsEngineV7 | null {
    return (
      (this.board as unknown as { twistsEngine?: BoardTwistsEngineV7 }).twistsEngine ??
      BoardTwistsEngineV7.getActiveEngine()
    );
  }

  private syncBoardSpotlightBeams(): void {
    const spotIndices = this.getLiveTwistsEngine()?.getActiveSpotlightIndices() ?? [];
    (
      this.board as unknown as { setSpotlightIndices?: (indices: readonly number[]) => void }
    ).setSpotlightIndices?.(spotIndices);
  }

  private triggerApplauseSign(durationSec = 2.4): void {
    (
      this.engine as unknown as { triggerStudioApplauseSign?: (dur?: number) => void }
    ).triggerStudioApplauseSign?.(durationSec);
  }

  private focusCameraOnTile(tileIdx: number | null, zoomBoost = 0.04): void {
    const fn = (
      this.engine as unknown as {
        focusBoardPoint?: (worldX: number, worldZ: number, boost: number) => void;
      }
    ).focusBoardPoint;
    if (typeof fn !== 'function') return;
    if (tileIdx === null) {
      fn.call(this.engine, 0, 0, 0);
      return;
    }
    const wp = this.board.getTileWorldPosition(tileIdx);
    fn.call(this.engine, wp.x, wp.z, zoomBoost);
  }

  private async unlockAudioAndSyncHub(): Promise<void> {
    await this.audio.unlock();
    const isRunning = this.audio.isAudioUnlocked();
    this.titleHub.setAudioUnlocked(isRunning);
    if (isRunning && this.phase === 'HUB' && !this.inQaQueryPreviewMode) {
      void this.audio.voices.playHubWelcomeOnce();
    }
  }

  private setSongChartVariantSafe(variantIdx: number): void {
    this.audio.setSongChartVariant(variantIdx);
  }

  private playBandReactionSafe(
    kind: 'LEAD_CHANGE' | 'HOT_STREAK' | 'CLUTCH_POINT' | 'RIVAL_FUMBLE' | 'LINE_JACKPOT',
  ): void {
    this.audio.playBandReaction(kind);
  }

  private playTileSelectFlipSfx(): void {
    this.audio.playTileSelectFlip();
  }

  private playAnswerLockInAudio(isClutch: boolean): void {
    const equippedBuzzer = loadShowroomLedgerV9().equipped.BUZZER_CHIME;
    this.audio.playAnswerLockInSting(isClutch, equippedBuzzer);
  }

  private playBigWheelPegTickSfx(speed01 = 0.7): void {
    this.audio.playBigWheelPegTick(speed01);
  }

  private playGremlinZonkSfx(): void {
    this.audio.playStudioGremlinZonk();
  }

  private get stageWorld() {
    return this.engine.getActiveStageWorld();
  }

  private getTileScreenCoordinates(tileIdx: number): { xPx: number; yPx: number } {
    const rect = this.engine.renderer.domElement.getBoundingClientRect();
    const wp = this.board.getTileWorldPosition(tileIdx).clone().project(this.engine.camera);
    return {
      xPx: Math.round(rect.left + (wp.x * 0.5 + 0.5) * rect.width),
      yPx: Math.round(rect.top + (-wp.y * 0.5 + 0.5) * rect.height),
    };
  }

  private getCurrentBroadcastAct(): BroadcastActNumberV7 {
    if (this.isDailyBroadcast) return 1;
    if (this.isFinalWagerPhase || this.turnNumber >= this.totalTurnsInCurrentMatch) return 3;
    if (this.turnNumber >= 6) return 2;
    return 1;
  }

  private resolveHostQuestionIntro(ctx: {
    readonly category: CategoryIdV7;
    readonly cashValue: number;
    readonly actNumber: BroadcastActNumberV7;
    readonly twistLabel?: string;
    readonly isClutch?: boolean;
    readonly rivalName: string;
    readonly seed: number;
  }): { readonly hostLine: string; readonly mood: EmceeMoodV7 } {
    return getHostQuestionIntroLineV7(ctx);
  }

  private resolveHostLockInQuip(
    choiceLabel: string,
    isHighStakes: boolean,
    seed: number,
  ): string {
    return getHostLockInQuipV7(choiceLabel, isHighStakes, seed);
  }

  private resolveHostAnswerReveal(ctx: {
    readonly correct: boolean;
    readonly cashWon: number;
    readonly streak: number;
    readonly rivalName: string;
    readonly wasFinalWager?: boolean;
    readonly seed: number;
  }): { readonly headline: string; readonly hostQuip: string; readonly mood: EmceeMoodV7 } {
    return getHostAnswerRevealLineV7(ctx);
  }

  private resolveNextEpisodeCliffhangerTeaser(
    nextBp: EpisodeBlueprintV7,
  ): NextEpisodeCliffhangerTeaserV7 {
    return getNextEpisodeCliffhangerTeaserV7(nextBp, this.campaign.getState());
  }

  private resolveSeasonForQaOverride(
    stageId: StageWorldIdV7,
    rawSeasonParam: string | null,
  ): SeasonIdV7 {
    if (rawSeasonParam !== null && rawSeasonParam.trim() !== '') {
      const parsed = Number(rawSeasonParam);
      if (Number.isFinite(parsed)) {
        const clamped = Math.max(1, Math.min(4, Math.floor(parsed)));
        return clamped as SeasonIdV7;
      }
    }
    const stageToSeason: Record<StageWorldIdV7, SeasonIdV7> = {
      STAGE_01_IBC_DAYTIME_FUNK: 1,
      STAGE_02_IBC_PRIMETIME_JUBILEE: 1,
      STAGE_03_1926_VAUDEVILLE_PIT: 1,
      STAGE_04_1958_ISOLATION_VAULT: 2,
      STAGE_05_1984_LARSON_CRT_LAB: 2,
      STAGE_06_ATLANTIC_CITY_PIER: 3,
      STAGE_07_1969_MONTE_CARLO_CASINO: 3,
      STAGE_08_WORLDS_FAIR_GEODESIC: 3,
      STAGE_09_CHANNEL_83_UHF_BARGE: 4,
      STAGE_10_SOVEREIGN_SANCTUM: 4,
    };
    return stageToSeason[stageId] ?? 1;
  }

  private maybeBootIntoQaQueryPreview(): boolean {
    try {
      const params = new URLSearchParams(window.location.search);
      const qaView = params.get('qa_view');
      if (!qaView) return false;

      if (qaView === 'TITLE') {
        this.inQaQueryPreviewMode = true;
        this.returnToTitleHub(false);
        return true;
      }
      if (qaView === 'COLD_OPEN' || qaView === 'COLD_OPEN_TWISTS') {
        this.inQaQueryPreviewMode = true;
        this.phase = 'HUB';
        this.setStudioSignAndCrowd('ON_THE_AIR', 'IDLE', 0, false);
        const bp = this.campaign.getCurrentEpisodeBlueprint();
        this.activeBlueprint = bp;
        this.mountStageAndBoardForBlueprint(bp, undefined, undefined, 'HUB_WIDE');
        this.engine.boardMount.visible = false;
        this.engine.renderFrameNow(1 / 60);
        this.ui.showTopBroadcastBug(false, false);
        this.titleHub.hideAll();
        void this.titleHub.playStoryAndRulesColdOpen({
          episodeBlueprint: this.activeBlueprint,
          startBeat: qaView === 'COLD_OPEN_TWISTS' ? 1 : 0,
        });
        return true;
      }

      // All Stage / Board / Question / Ceremony QA Views mount the live 3D Stage & Tote Board FIRST!
      const rawStageParam = params.get('stage');
      const resolvedStageCandidate = rawStageParam
        ? (rawStageParam in STAGE_WORLD_SPECS_V7
            ? (rawStageParam as StageWorldIdV7)
            : (Object.keys(STAGE_WORLD_SPECS_V7) as StageWorldIdV7[]).find((k) =>
                k.startsWith(`${rawStageParam}_`),
              )) ?? null
        : null;
      const stg: StageWorldIdV7 =
        resolvedStageCandidate && STAGE_WORLD_SPECS_V7[resolvedStageCandidate]
          ? resolvedStageCandidate
          : 'STAGE_01_IBC_DAYTIME_FUNK';
      const rawBoardParam = params.get('board') as BoardIdV7 | null;
      const brd: BoardIdV7 =
        rawBoardParam && BOARD_SPECS_V7[rawBoardParam]
          ? rawBoardParam
          : BOARD_SPECS_V7[this.activeBlueprint.boardId]?.id ?? 'BOARD_01_FUNK_CROSSFADER';
      const stageIdx = (Object.keys(STAGE_WORLD_SPECS_V7) as StageWorldIdV7[]).indexOf(stg);
      const rivalParam: RivalIdV7 =
        (params.get('rival') as RivalIdV7 | null) ??
        (rawStageParam && stageIdx >= 0 ? ALL_RIVAL_IDS_V7[stageIdx] : undefined) ??
        this.activeBlueprint.rivalId;
      const modeOverride = params.get('mode') as BoardPlayModeV9 | null;
      const topoOverride =
        (params.get('topology') as BoardUnlockTopologyV7 | null) ??
        (modeOverride === 'LIVE_WIRE_FUSE' ? 'PYRAMID_CLIMB' : 'CLASSIC_OPEN');
      const resolvedSeason = this.resolveSeasonForQaOverride(stg, params.get('season'));

      if (qaView === 'FINAL_WAGER') {
        this.turnNumber = 10;
        this.isFinalWagerPhase = true;
        this.playerMatchScore = 1850;
        this.rivalMatchScore = 1600;
      }

      this.titleHub.hideAll();
      this.ui.hideTitleHub();
      this.ui.showTopBroadcastBug(true, false);
      this.phase = 'BOARD_SELECT';
      this.setStudioSignAndCrowd('ON_THE_AIR', 'IDLE', 0, false);
      this.activeBlueprint = {
        ...this.activeBlueprint,
        stageId: stg,
        boardId: brd,
        season: resolvedSeason,
        rivalId: rivalParam,
        coldOpenLine: this.campaign.composeQuickPlayColdOpen(rivalParam),
      };
      this.activeSeasonId = resolvedSeason;
      const modeOverrideV7: BoardPlayModeV7 | undefined =
        modeOverride && !isR7BoardPlayModeV9(modeOverride) ? modeOverride : undefined;
      this.activePlayMode = modeOverrideV7 ?? BOARD_SPECS_V7[brd].playMode;
      this.activeUnlockTopology = topoOverride;
      this.mountStageAndBoardForBlueprint(this.activeBlueprint, undefined, {
        playMode: this.activePlayMode,
        ...(modeOverride ? { boardModeV9: modeOverride } : {}),
        unlockTopology: topoOverride,
        isCampaignEp1: false,
      });
      this.syncTopBroadcastBug();
      this.engine.setStudioCameraZone('CENTER_TOTE', true);
      this.engine.fitBoardToViewport(window.innerWidth, window.innerHeight);
      this.engine.renderFrameNow(1 / 60);

      if (qaView === 'BOARD') {
        this.inQaQueryPreviewMode = true;
        const rb = this.getActiveRuleBanner();
        this.ui.setBoardModeBanner(rb);
        return true;
      }
      if (qaView === 'CAREER_STATS') {
        this.inQaQueryPreviewMode = true;
        this.openCareerStatsDashboard();
        return true;
      }
      if (qaView === 'TV_INTRO') {
        this.inQaQueryPreviewMode = true;
        const rp = CAST_PROFILES_V7[this.activeBlueprint.rivalId] ?? CAST_PROFILES_V7.CARMEN_DELGADO;
        void playBroadcastShowIntroV8(this.uiRoot, {
          modeLabel: `PRIME-TIME CAMPAIGN · ${this.activeBlueprint.code}`,
          episodeSubtitle: 'IBC TELEVISION CITY · STUDIO 6A',
          boardFormatLabel: this.getActiveRuleBanner().modeTitle,
          rivalName: rp.name,
          rivalTitle: rp.title,
          rivalCastId: this.activeBlueprint.rivalId,
          challengerName: resolveContestantProfileV12().displayName,
          durationMs: 10000,
        });
        return true;
      }
      if (qaView === 'END_CREDITS') {
        this.inQaQueryPreviewMode = true;
        void this.playBroadcastEndCreditsNow(params.get('ending') ?? undefined);
        return true;
      }
      if (qaView === 'COUCH_PARTY') {
        this.inQaQueryPreviewMode = true;
        void this.openCouchPartyFlow();
        return true;
      }
      if (qaView === 'TAPE_VAULT') {
        this.inQaQueryPreviewMode = true;
        this.openDailyBroadcastTapeVault();
        return true;
      }
      if (qaView === 'SMART_COACH') {
        this.inQaQueryPreviewMode = true;
        void openStudioCoachOnDemandV8(this.uiRoot, 'TOY_03_VERNIER_DIAL', {
          reducedMotion: this.campaign.getState().settings.reducedMotion,
        });
        return true;
      }
      if (qaView === 'QUESTION_4CHOICE' || qaView === 'QUESTION_SHOWCASE') {
        this.inQaQueryPreviewMode = true;
        const rawToyParam = params.get('toy')?.trim() ?? '';
        const normalizedToyParam =
          rawToyParam === 'TOY_08_BALANCE_SCALE' ? 'TOY_04_BALANCE_SCALE' : rawToyParam;
        const validShowcaseToy: ToyIdV7 =
          normalizedToyParam && normalizedToyParam in TOY_CONTRAPTION_META_V7
            ? (normalizedToyParam as ToyIdV7)
            : 'TOY_03_VERNIER_DIAL';
        const toy: ToyIdV7 =
          qaView === 'QUESTION_4CHOICE' ? 'TOY_01_KNIFE_SWITCH' : validShowcaseToy;
        const styleParam = params.get('style') as NonNullable<ClueRecordV7['cardStyle']> | null;
        this.qaCardStyleOverride = styleParam;
        this.boardSelectArmedAtMs = 0;
        if (params.get('clutch') === '1') {
          this.turnNumber = this.totalTurnsInCurrentMatch;
          this.isAct3Showdown = true;
        }
        const preferredCatsByToy: Partial<Record<ToyIdV7, readonly CategoryIdV7[]>> = {
          TOY_05_RELIEF_GLOBE_3D: ['ATLAS', 'FINE ARTS', 'DYNASTIES', 'HEADLINES', 'PHYSICS'],
          TOY_04_BALANCE_SCALE: ['PRICING', 'CHEMISTRY', 'PHYSICS', 'ENGINES', 'MEDICINE', 'GADGETS'],
          TOY_03_VERNIER_DIAL: ['PRICING', 'ODDS', 'SPORTS', 'MEDICINE', 'PHYSICS'],
          TOY_10_CLIFFHANGERS_THROTTLE: ['PRICING', 'ODDS', 'SPORTS', 'MEDICINE', 'PHYSICS'],
          TOY_08_CHRONOLOGY_RAIL: ['HEADLINES', 'DYNASTIES', 'LITERATURE', 'ATLAS', 'GADGETS'],
          TOY_07_MAIL_SORTER: ['GADGETS', 'HEADLINES', 'MEDICINE', 'DYNASTIES', 'ODDS'],
          TOY_09_SWITCHBOARD_PATCHBAY: ['MEDICINE', 'PHYSICS', 'CHEMISTRY', 'GADGETS', 'ENGINES'],
          TOY_11_MISSING_VOWELS_WHEEL: ['ATLAS', 'HEADLINES', 'FINE ARTS', 'MEDICINE', 'DYNASTIES'],
          TOY_12_CONSPIRACY_LASSO: ['LITERATURE', 'LEXICON', 'ENGINES', 'CHEMISTRY', 'FOLKLORE'],
          TOY_13_CYANOTYPE_LOUPE: ['GADGETS', 'SCREEN', 'FINE ARTS', 'CHEMISTRY', 'PHYSICS'],
          TOY_14_FOUR_SHUTTER_REEL: ['HEADLINES', 'ATLAS', 'SPORTS', 'DYNASTIES', 'CUISINE'],
        };
        const openQaQuestionNow = (): void => {
          this.boardSelectArmedAtMs = 0;
          this.phase = 'BOARD_SELECT';
          const tiles = this.board.getTiles();
          const isTileOpenAndClean = (t: BoardTileNodeV7, allowShowcase: boolean): boolean =>
            !t.isVaultLocked &&
            !t.isTopologyLocked &&
            t.state === 'OPEN' &&
            (!t.tvTwist || t.tvTwist === 'NONE' || (allowShowcase && t.tvTwist === 'SHOWCASE_BONUS'));
          const preferredCats = preferredCatsByToy[toy] ?? [];
          let preferredTile: BoardTileNodeV7 | undefined;
          for (const cat of preferredCats) {
            preferredTile = tiles.find((t) => isTileOpenAndClean(t, false) && t.category === cat);
            if (preferredTile) break;
          }
          if (!preferredTile) {
            for (const cat of preferredCats) {
              preferredTile = tiles.find((t) => isTileOpenAndClean(t, true) && t.category === cat);
              if (preferredTile) break;
            }
          }
          const openTile =
            preferredTile ??
            tiles.find((t) => isTileOpenAndClean(t, false)) ??
            tiles.find((t) => isTileOpenAndClean(t, true)) ??
            tiles.find((t) => !t.isVaultLocked && !t.isTopologyLocked && t.state === 'OPEN') ??
            tiles[0];
          if (openTile) {
            void this.selectBoardTile(openTile.index, toy);
          }
        };
        void this.corpus
          .init()
          .then(() => this.corpus.warmSeasonShards())
          .then(openQaQuestionNow)
          .catch(openQaQuestionNow);
        return true;
      }
      if (qaView === 'BIG_WHEEL') {
        void this.twistTheater.playBigWheelSpin({
          seed: 1966,
          onPegTick: (s) => this.playBigWheelPegTickSfx(s),
        });
        return true;
      }
      if (qaView === 'MYSTERY_CURTAIN') {
        void this.twistTheater.playMysteryCurtainDoorPick();
        return true;
      }
      if (qaView === 'GREMLIN_SKIT') {
        this.inQaQueryPreviewMode = true;
        const rawSkit = params.get('skit')?.trim().toUpperCase() as GremlinSkitIdV8 | undefined;
        const skitId: GremlinSkitIdV8 =
          rawSkit && ALL_GREMLIN_SKIT_IDS_V8.includes(rawSkit) ? rawSkit : 'TNT_PLUNGER';
        void this.playGremlinCartoonShowpiece({
          isPlayerVictim: true,
          victimName: 'YOU',
          scoreBefore: 1650,
          cashLost: 660,
          skitIdOverride: skitId,
          previewOnly: true,
        });
        return true;
      }
      if (qaView === 'PYL_BOARD') {
        const rp = CAST_PROFILES_V7[this.activeBlueprint.rivalId];
        void this.twistTheater.playPressYourLuckGremlinBoard({
          spinsEarned: 2,
          playerCash: 1250,
          rivalName: rp?.name ?? 'Carmen Delgado',
          seed: 1966,
        });
        return true;
      }
      if (qaView === 'PYL_ZONK') {
        const rp = CAST_PROFILES_V7[this.activeBlueprint.rivalId];
        void this.twistTheater.playPressYourLuckGremlinBoard({
          spinsEarned: 2,
          playerCash: 1600,
          rivalName: rp?.name ?? 'Carmen Delgado',
          seed: 7,
        });
        window.setTimeout(() => {
          const well = document.querySelector<HTMLElement>('.wst7-pyl-center-well');
          const stage = document.querySelector<HTMLElement>('.wst7-gremlin-stage');
          if (well) well.dataset.mode = 'gremlin';
          if (stage) stage.dataset.state = 'gremlin-zonk';
        }, 80);
        return true;
      }
      if (qaView === 'VIP_BLUFF') {
        this.inQaQueryPreviewMode = true;
        void (async () => {
          try {
            await this.corpus.init();
          } catch {
            // Fallback to in-memory seed if init fails
          }
          if (this.disposed) return;
          const vipDraw = this.corpus.drawClueForTurn({
            category: ALL_CATEGORIES_V7[0],
            minDifficulty: 1,
            maxDifficulty: 3,
            preferredToyId: 'TOY_01_KNIFE_SWITCH',
            matchRetryNonce: 1966,
            recentEntities: [],
          });
          const scenario = generateVipBluffScenario({
            category: vipDraw.clue.category,
            clueStem: vipDraw.clue.stem,
            choices: vipDraw.clue.choices,
            answerIdx: vipDraw.clue.answerIdx,
            tileValue: 400,
            seed: 1966,
          });
          void openVipBluffModalV9({
            root: this.uiRoot,
            scenario,
            tileValue: 400,
            onPlayTapSfx: () => this.audio.playUiTap(),
          });
        })();
        return true;
      }
      if (qaView === 'CURTAIN_RAISER') {
        const rb = this.getActiveRuleBanner();
        const stageSpec = STAGE_WORLD_SPECS_V7[stg];
        void this.ui.playMatchCurtainRaiser({
          episodeCode: this.activeBlueprint.code,
          stageTitle: stageSpec.name,
          matchTitle: this.activeBlueprint.title,
          rivalId: this.activeBlueprint.rivalId,
          boardModeTitle: rb.modeTitle,
          boardRuleSummary: rb.ruleSummary,
          topologyBadge:
            topoOverride !== 'CLASSIC_OPEN'
              ? BOARD_UNLOCK_TOPOLOGY_SPECS_V7[topoOverride].badge
              : undefined,
          returningChampStreak: 2,
          scoutedWeak: [CAST_PROFILES_V7[this.activeBlueprint.rivalId].weakCategories[0]],
          durationMs: 60_000,
        });
        return true;
      }
      if (qaView === 'SCOUTING_NOTEBOOK') {
        this.discoverRivalWeakCategory(
          this.activeBlueprint.rivalId,
          CAST_PROFILES_V7[this.activeBlueprint.rivalId].weakCategories[0],
        );
        this.discoverRivalStrongCategory(
          this.activeBlueprint.rivalId,
          CAST_PROFILES_V7[this.activeBlueprint.rivalId].strongCategories[0],
        );
        this.discoverRivalTrait(this.activeBlueprint.rivalId);
        this.ui.openScoutingNotebookModal(this.activeBlueprint.rivalId);
        return true;
      }
      if (qaView === 'CANARY') {
        void this.ui.showCanaryEnvelope(this.activeBlueprint);
        return true;
      }
      if (qaView === 'PROP_SHOP') {
        this.ui.openPropTrunkModal(false);
        return true;
      }
      if (qaView === 'WAIVER') {
        void this.ui.showReleaseWaiver();
        return true;
      }
      if (qaView === 'ACT2_BUMPER') {
        void this.ui.playActBreakBumper({ durationMs: 60_000 });
        return true;
      }
      if (qaView === 'FINAL_WAGER') {
        this.turnNumber = 10;
        this.isFinalWagerPhase = true;
        this.playerMatchScore = 1850;
        this.rivalMatchScore = 1600;
        this.syncTopBroadcastBug();
        void this.ui.playFinalBroadcastWagerStage({
          episodeCode: this.activeBlueprint.code,
          category: 'DYNASTIES',
          playerCash: 1850,
          rivalCash: 1600,
          rivalId: this.activeBlueprint.rivalId,
          maxWager: 1850,
          isScoutedWeak: true,
        });
        return true;
      }
      if (qaView === 'FINAL_WAGER_REVEAL') {
        this.turnNumber = 10;
        this.isFinalWagerPhase = true;
        void this.ui.playFinalWagerShowdownReveal({
          category: 'DYNASTIES',
          trueAnswerDisplay: 'The Treaty of Tordesillas (1494)',
          ahaFactoid:
            'Pope Alexander VI’s meridian accidentally sliced eastern Brazil inside Portugal’s sphere six years before Cabral landed.',
          hostQuip:
            'Nailed the Final Showdown—fifty million viewers just stood up in their living rooms!',
          hostMood: 'WINK',
          rivalId: this.activeBlueprint.rivalId,
          cpuAnswerText: 'The Peace of Westphalia',
          cpuCorrect: false,
          cpuWager: 1400,
          prevRivalCash: 1600,
          finalRivalCash: 200,
          playerAnswerText: 'The Treaty of Tordesillas (1494)',
          playerCorrect: true,
          playerWager: 1400,
          prevPlayerCash: 1850,
          finalPlayerCash: 3250,
          dwellMs: 60_000,
        });
        return true;
      }
      if (qaView === 'WINNERS_CHECK') {
        const saveRef = this.campaign.getState();
        saveRef.grudgeBountyPool = 0;
        saveRef.careerMedalCounts = {
          SHUTOUT_STREAK: 2,
          WHEEL_HIGH_ROLLER: 1,
          NO_LIFELINE_PURIST: 3,
          RETURNING_CHAMP_CROWN: 2,
        };
        saveRef.masteredBoardModes = ['CLASSIC_TOTE', 'TIC_TAC_LINE', 'BIG_WHEEL_SHOWCASE'];
        // Exact reconciliation: $2,450 match + $225 (3-day crown) + $425 (4 medals: 100+100+125+100) = $3,100 certifiedPurse!
        const summary = this.campaign.recordEpisodeOutcome({
          blueprint: this.activeBlueprint,
          playerMatchScore: 2450,
          rivalMatchScore: 1600,
          respectedAmberTruce: true,
          poachedAmberTruce: false,
          canaryAction: 'BURNED',
          boothArrestsInMatch: 1,
          cleanBonusCash: 650,
          contrabandBonusCash: 0,
          seenEntityKeysInMatch: [],
          earnedTrophyIdsInMatch: [],
        });
        const nextQaBp = this.campaign.getCurrentEpisodeBlueprint();
        const nextQaRival = CAST_PROFILES_V7[nextQaBp.rivalId]?.name ?? 'Dotty Vance';
        this.vfx.burstFinaleCeremonySpotlight(2600, saveRef.settings.reducedMotion);
        this.stageWorld?.triggerFinaleSpotlightSweep?.(true);
        this.activeVaultRenderer?.setFinaleShowcaseBoost(true);
        void this.ui
          .playDualPurseCeremony(this.activeBlueprint, 2450, 1600, summary, {
            returningChampStreak: 3,
            newlyScoutedWeak: [CAST_PROFILES_V7[this.activeBlueprint.rivalId].weakCategories[0]],
            newlyScoutedStrong: [
              CAST_PROFILES_V7[this.activeBlueprint.rivalId].strongCategories[0],
            ],
            scoutedPlaystyleLabel: 'PROFESSOR (STEADY)',
            nextRivalName: nextQaRival,
            nextBoardModeTitle: 'HOLLYWOOD SQUARES · 3-IN-A-ROW',
            nextCliffhangerTeaser: this.resolveNextEpisodeCliffhangerTeaser(nextQaBp),
            allowBackstageCustomization: true,
            earnedCareerMedals: [
              'SHUTOUT_STREAK',
              'WHEEL_HIGH_ROLLER',
              'NO_LIFELINE_PURIST',
              'RETURNING_CHAMP_CROWN',
            ],
          })
          .then((choice) => {
            this.stageWorld?.triggerFinaleSpotlightSweep?.(false);
            this.activeVaultRenderer?.setFinaleShowcaseBoost(false);
            this.campaign.saveToStorage();
            this.persistShowrunnerMeta();
            if (choice === 'SAVE_AND_EXIT') {
              this.audio.playRubberStamp();
              this.returnToTitleHub();
              this.ui.showLiveToast(
                `✓ PROGRESS SAVED — READY FOR ${nextQaBp.code} ANYTIME!`,
                'emerald',
                3200,
              );
            }
          });
        return true;
      }
      return false;
    } catch {
      return false;
    }
  }

  private disposeActiveVaultRenderer(): void {
    if (this.activeVaultRenderer) {
      this.activeVaultRenderer.dispose();
      this.activeVaultRenderer = null;
    }
  }

  private disposeActiveContraption(): void {
    if (this.detachToyChoiceCapture) {
      this.detachToyChoiceCapture();
      this.detachToyChoiceCapture = null;
    }
    if (this.activeContraption) {
      this.activeContraption.dispose();
      this.activeContraption = null;
    }
  }

  private applyBroadcastSettings(settings: BroadcastSettingsV7): void {
    this.audio.applySettings(settings);
    this.engine.applySettings(settings);
    this.titleHub.setReducedMotion(settings.reducedMotion);
    this.twistTheater.setReducedMotion(settings.reducedMotion);
    this.vfx.setReducedMotion(settings.reducedMotion);
    this.pipMonitor.setReducedMotion(settings.reducedMotion);
    this.reboundPot.setReducedMotion(settings.reducedMotion);
    this.activeVaultRenderer?.setReducedMotion(settings.reducedMotion);
    if (typeof settings.autoPlayShowIntro === 'boolean') {
      setAutoPlayShowIntroEnabledV8(settings.autoPlayShowIntro);
    }
    if (typeof settings.muteAutoQuestionTips === 'boolean') {
      setAutoTipsMutedV8(settings.muteAutoQuestionTips);
    }
    this.announcer.setAccessibility({
      reducedMotion: settings.reducedMotion,
      highContrast: settings.highContrastBadges,
    });
    this.board.setVisualAccessibility({
      reducedMotion: settings.reducedMotion,
      highContrastBadges: settings.highContrastBadges,
    });
  }

  private refreshTitleHubView(playBootTuneIn?: boolean): void {
    const save = this.campaign.getState();
    const bp = this.campaign.getCurrentEpisodeBlueprint();
    const dailyBp = getTodayBroadcastBlueprintV7();
    const dailySave = getDailyBroadcastSaveV7(dailyBp.dateIso);
    const showroom = loadShowroomLedgerV9();
    const sweeps = loadSweepsStateV9();
    const sweepsActiveNight = sweeps.activeRun ? sweeps.currentNight : null;
    const pendingRematchEpisode = this.campaign.hasPendingRematch(bp.episodeNumber)
      ? bp.episodeNumber
      : save.pendingRematchEpisode ?? null;
    this.ui.hideTitleHub();
    this.ui.hideModalStage();
    this.ui.hideRivalTurnChyron();
    this.ui.setBoardModeBanner(null);
    this.announcer.setPhase('HUB');
    this.announcer.dismissImmediate();
    this.titleHub.hideAll();
    const staleHubStages = this.uiRoot.querySelectorAll('.ws66-title-stage, .ws9-hub-stage');
    staleHubStages.forEach((el) => el.remove());
    this.titleHub.showTitleHub({
      save,
      episodeBlueprint: bp,
      dailySave,
      dailyEpisodeNumber: dailyBp.dailyNumber,
      dailyDateLabel: dailyBp.displayDateShort,
      showroomCash: showroom.showroomCash,
      plinkoTokens: showroom.plinkoTokens,
      soundEnabled: (save.settings.masterVolume ?? 85) > 0,
      pendingRematchEpisode,
      sweepsActiveNight,
      isAudioUnlocked: this.audio.isAudioUnlocked(),
      ...(typeof playBootTuneIn === 'boolean' ? { playBootTuneIn } : {}),
    });
  }

  private generateFreshMatchSeed(salt = 0): number {
    const entropy =
      (Date.now() ^
        Math.floor(Math.random() * 0x7fffffff) ^
        Math.floor(performance.now() * 1000) ^
        Math.imul(salt + 1, 2654435761)) >>>
      0;
    return entropy || 19660601;
  }

  private async handleQuickPlayLaunch(
    selection?: QuickPlaySelectionV7,
    isRematch = false,
  ): Promise<void> {
    if (selection?.difficultyMode || selection?.questionTimerMode !== undefined) {
      const updated = this.campaign.updateSettings({
        ...(selection.difficultyMode ? { difficultyMode: selection.difficultyMode } : {}),
        ...(selection.questionTimerMode !== undefined
          ? { questionTimerMode: selection.questionTimerMode }
          : {}),
      });
      this.applyBroadcastSettings(updated);
    }
    this.activeCouchDirector = null;
    this.activeSweepsMatchContext = null;
    this.activeAntiWallMercy = null;
    this.isArchiveDailyReplay = false;
    this.activeBoothConfig = selection?.boothConfig ?? null;
    this.activeQuickPlaySelection = selection;
    if (!isRematch) {
      this.isQuickRematchPending = false;
      this.quickRematchNonce = 0;
    }
    this.activeMatchRetryNonce = isRematch ? this.quickRematchNonce : 0;

    const chosenMode: BoardPlayModeV9 | undefined =
      selection?.preferredModeV9 ?? selection?.preferredMode;
    this.activeQuickPlayPreferredMode = chosenMode;
    const preferredModeV7: BoardPlayModeV7 | undefined =
      chosenMode && !isR7BoardPlayModeV9(chosenMode) ? chosenMode : undefined;

    const save = this.campaign.getState();
    const freshSeed = this.generateFreshMatchSeed(
      save.episodesPlayed + 17 + this.quickRematchNonce * 13,
    );
    const baseCombo = drawCombinatorialBoardComboV7({
      episodeNumber: 2,
      fallbackBoardId: 'BOARD_01_FUNK_CROSSFADER',
      recentCombos: save.recentBoardCombos,
      preferredMode: preferredModeV7,
      seed: freshSeed,
    });
    const combo = {
      ...baseCombo,
      ...(chosenMode ? { boardModeV9: chosenMode } : {}),
    };
    const quickBp = this.buildQuickPlayBlueprint(baseCombo, freshSeed);
    if (!isRematch && !this.inQaQueryPreviewMode) {
      void this.audio.voices.playModeEntranceVoice('QUICK');
    }
    await this.startMatch(quickBp, true, false, combo);
  }

  private async replayShowIntroOverlay(): Promise<void> {
    const bp = this.activeBlueprint ?? this.campaign.getCurrentEpisodeBlueprint();
    const save = this.campaign.getState();
    const stageSpec = STAGE_WORLD_SPECS_V7[bp.stageId];
    const rivalProfile = CAST_PROFILES_V7[bp.rivalId] ?? CAST_PROFILES_V7.CARMEN_DELGADO;
    const ruleBanner = this.getActiveRuleBanner();
    preloadBroadcastIntroPlatesV8([bp.rivalId]);
    await playBroadcastShowIntroV8(this.uiRoot, {
      modeLabel: `PRIME-TIME CAMPAIGN · ${bp.code}`,
      episodeSubtitle: `${stageSpec.name.toUpperCase()} · IN LIVING COLOR`,
      boardFormatLabel: ruleBanner.modeTitle,
      rivalName: rivalProfile.name,
      rivalTitle: rivalProfile.title,
      rivalCastId: bp.rivalId,
      challengerName: resolveContestantProfileV12().displayName,
      reducedMotion: save.settings.reducedMotion,
      onPlayIntroFanfare: () => this.audio.playBroadcastShowIntroFanfare(),
      onPlayIntroVoice: () => {
        void this.audio.voices.playPoolVoice('POOL_TV_INTRO');
      },
      onStopIntroAudio: () => {
        this.audio.voices.stopCurrentVoice(0.05);
      },
    });
  }

  private async launchCampaignWithColdOpenIfNeeded(bp: EpisodeBlueprintV7): Promise<void> {
    const launchGen = ++this.matchGenerationId;
    this.activeCouchDirector = null;
    this.activeSweepsMatchContext = null;
    this.activeBoothConfig = null;
    this.isQuickRematchPending = false;
    this.isArchiveDailyReplay = false;

    if (this.campaign.hasPendingRematch(bp.episodeNumber)) {
      const rematch = this.campaign.startReturnChampionRematch(bp.episodeNumber);
      this.activeAntiWallMercy = rematch.mercy;
      this.activeMatchRetryNonce = rematch.matchRetryNonce;
      bp = rematch.blueprint;
    } else {
      this.activeAntiWallMercy = this.campaign.getAntiWallMercyForEpisode(bp.episodeNumber);
      this.activeMatchRetryNonce = 0;
    }

    const save = this.campaign.getState();
    this.campaign.ensureDefaultWaiverIfMissing();

    // Streamlined Episode 1 Flow: Story & Rules Cold-Open -> Straight to Board!
    // Respects `ws_v7_cold_open_seen_1` so returning players skip straight into gameplay.
    const shouldPlayColdOpen = !this.titleHub.hasCompletedColdOpen();

    if (shouldPlayColdOpen) {
      await this.titleHub.playStoryAndRulesColdOpen({
        episodeBlueprint: bp,
        onBeatChanged: (beat) => {
          void this.audio.voices.playColdOpenBeatVoice(beat);
        },
      });
      this.audio.voices.stopCurrentVoice(0.05);
      saveContestantProfileV12({ hasCustomized: true });
      if (this.disposed || launchGen !== this.matchGenerationId) return;
    } else {
      this.titleHub.hideAll();
      const isAutomatedHeadlessSkip =
        this.inQaQueryPreviewMode ||
        (typeof navigator !== 'undefined' && Boolean(navigator.webdriver));
      if (!loadContestantProfileV12().hasCustomized && !isAutomatedHeadlessSkip) {
        await openContestantCastingModalV12({
          root: this.uiRoot,
          onTapSfx: () => this.audio.playUiTap(),
          onConfirmSfx: () => this.audio.playTileSelect(),
        });
        saveContestantProfileV12({ hasCustomized: true });
        if (this.disposed || launchGen !== this.matchGenerationId) return;
      }
    }

    if (
      bp.episodeNumber === 2 &&
      !this.campaign.getState().waiverConfirmedByPlayer &&
      !this.inQaQueryPreviewMode
    ) {
      await this.ui.showReleaseWaiver();
      if (this.disposed || launchGen !== this.matchGenerationId) return;
    }

    if (bp.isCoupPivot) {
      const { chosenRegime } = await this.ui.showGreenRoomCallSheet(bp);
      if (this.disposed || launchGen !== this.matchGenerationId) return;
      this.chosenCoupRegimeForPivot = chosenRegime;
    }

    await this.startMatch(bp, false, false);
  }

  public async startDailyBroadcastMatch(explicitDateIso?: string): Promise<void> {
    const launchGen = ++this.matchGenerationId;
    const todayIso = getLocalDateIsoV7();
    const targetIso = explicitDateIso && explicitDateIso.trim() ? explicitDateIso.trim() : todayIso;
    const dailyBoardCfg = resolveDailyBroadcastBoardConfigV9(
      targetIso,
      this.activeBoothConfig ?? undefined,
    );
    this.activeCouchDirector = null;
    this.activeSweepsMatchContext = null;
    this.activeBoothConfig = null;
    this.activeAntiWallMercy = null;
    this.activeMatchRetryNonce = 0;
    this.isQuickRematchPending = false;
    const dailyBp =
      targetIso === todayIso
        ? getTodayBroadcastBlueprintV7()
        : buildDailyBroadcastBlueprintV7(targetIso);
    this.isArchiveDailyReplay = targetIso !== todayIso;
    this.activeDailyBlueprint = dailyBp;
    this.dailyTileHistory = [];
    this.titleHub.hideAll();
    // Guarantee 100% deterministic worldwide clue order across all shards BEFORE Turn 1 draws!
    await this.corpus.init();
    await this.corpus.warmSeasonShards();
    if (this.disposed || launchGen !== this.matchGenerationId) return;
    await this.startMatch(dailyBp, false, true, {
      playMode: dailyBoardCfg.boardPlayMode,
      boardModeV9: dailyBoardCfg.boardPlayModeV9,
      unlockTopology: dailyBoardCfg.unlockTopology,
      boardId: dailyBoardCfg.boardId,
      comboKey: dailyBp.comboKey,
    });
  }

  public returnToTitleHub(playBootTuneIn?: boolean): void {
    this.matchGenerationId += 1;
    this.blitzGenId += 1;
    this.isStandaloneBlitz = false;
    this.blitzCurrentClue = null;
    this.seenBlitzQids.clear();
    this.seenBlitzEntities.clear();
    this.clearBlitzCeremonyOverlay();
    this.ui.setBlitzHudMode({ active: false });
    this.activeCouchDirector = null;
    this.activeHotMicTurn = null;
    this.activeSweepsMatchContext = null;
    this.activeBoothConfig = null;
    this.isArchiveDailyReplay = false;
    this.coachModalOpen = false;
    this.pipMonitor.hide();
    this.reboundPot.resetPot();
    this.reboundPot.setVisible(false);
    this.audio.voices.stopCurrentVoice(0.05);
    this.disposeActiveContraption();
    this.twistTheater.cancelActive();
    this.ui.closeQuestionChassis();
    this.ui.hideUtilityModalStage();
    this.ui.hideModalStage();
    this.ui.hideTitleHub();
    this.ui.hideRivalTurnChyron();
    this.ui.hideReboundStealPrompt();
    this.uiRoot
      .querySelectorAll('.ws9-modal-backdrop, .wsv8-ccb-overlay, .wsv8-credits-overlay')
      .forEach((el) => el.remove());
    this.engine.setCardApertureOpen(false);
    this.engine.triggerRowCGlint(false);
    this.stageWorld?.resetRightCurtain?.();
    this.stageWorld?.triggerFinaleSpotlightSweep?.(false);
    this.activeVaultRenderer?.setFinaleShowcaseBoost(false);
    this.focusCameraOnTile(null, 0);
    this.audio.setClueSanctuaryActive(false);
    this.audio.setHighStakesClueActive(false);
    this.audio.setShowroomLoungeActive(false);
    this.audio.setShowpieceMusicActive(false);
    this.audio.setWinnersFinaleActive(false);
    this.audio.setTrapdoorBlitzActive(false);
    this.audio.setBellamySpiteChop(false);
    this.audio.setCensorMicHold(false, 0);
    this.audio.enterGreenRoom();

    this.phase = 'HUB';
    this.isQuickPlay = false;
    this.isDailyBroadcast = false;
    this.isFinalWagerPhase = false;
    this.activeFinalWagerResolveHandler = null;
    this.boothTellActive = false;
    this.censorHeld = false;
    this.setStudioSignAndCrowd('ON_THE_AIR', 'IDLE', 0, false);

    const bp = this.campaign.getCurrentEpisodeBlueprint();
    this.activeBlueprint = bp;
    // Pin Start Hub establishing shot to Studio 6A (`stage01_studio6a_scenic.webp`) so the 3D Studio 6A
    // marquee & wings always match their home cyclorama and never prefetch later stage02..10 plates on Hub boot!
    const hubBackdropBp: EpisodeBlueprintV7 = {
      ...bp,
      stageId: 'STAGE_01_IBC_DAYTIME_FUNK',
      season: 1,
      boardId: 'BOARD_01_FUNK_CROSSFADER',
    };
    this.mountStageAndBoardForBlueprint(hubBackdropBp, undefined, undefined, 'HUB_WIDE');
    // Keep live 3D Studio 6A + Upright Tote Monolith + 3D Hero Marquee visible in wide establishing shot!
    this.engine.boardMount.visible = true;
    this.engine.setStudioCameraZone('HUB_WIDE', true);
    const hubChampProfile = CAST_PROFILES_V7[bp.rivalId] ?? CAST_PROFILES_V7.CARMEN_DELGADO;
    this.engine.setPodiumMatchState(
      0,
      0,
      hubChampProfile.name,
      hubChampProfile.portraitAsset.split('/').pop(),
      true,
    );
    this.engine.renderFrameNow(1 / 60);
    this.ui.showTopBroadcastBug(false, false);
    this.refreshTitleHubView(playBootTuneIn);
  }

  private buildQuickPlayBlueprint(
    combo?: {
      readonly playMode: BoardPlayModeV7;
      readonly unlockTopology: BoardUnlockTopologyV7;
      readonly boardId: BoardIdV7;
    },
    seed = 1966,
  ): EpisodeBlueprintV7 {
    const base = this.campaign.getCurrentEpisodeBlueprint();
    const save = this.campaign.getState();
    const diffMode: DifficultyModeV7 = save.settings.difficultyMode ?? 'PRIMETIME_NORMAL';
    const boardId = combo?.boardId ?? 'BOARD_02_JUBILEE_HEX_BRIDGE';
    const spec = BOARD_SPECS_V7[boardId];

    // Pick an authentic 1960s Champion matching the selected Quick-Play Difficulty Tier!
    const tierTarget =
      diffMode === 'MATINEE_EASY'
        ? 1
        : diffMode === 'PRIMETIME_NORMAL'
          ? 2
          : diffMode === 'ALLSTAR_HARD'
            ? 3
            : 4;
    const availableRivals = ALL_RIVAL_IDS_V7.filter((id) => Boolean(CAST_PROFILES_V7[id]));
    const tierRivals = availableRivals.filter(
      (id) => (CAST_PROFILES_V7[id]?.seasonTier ?? 1) === tierTarget,
    );
    const pool = tierRivals.length > 0 ? tierRivals : availableRivals;
    const rivalIdx = (seed >>> 0) % Math.max(1, pool.length);
    const rivalId = pool[rivalIdx] ?? base.rivalId;
    const modeBanner =
      BOARD_MODE_RULE_BANNERS_V7[combo?.playMode ?? spec.playMode];

    return {
      ...base,
      episodeNumber: 2,
      season: (tierTarget as 1 | 2 | 3 | 4) ?? 1,
      code: 'QUICK',
      title: `${modeBanner.modeTitle} — ${spec.name}`,
      stageId: spec.homeStageId,
      boardId,
      twistId: spec.defaultTwistId,
      rivalId,
      coldOpenLine: this.campaign.composeQuickPlayColdOpen(rivalId),
      isRoadshow: false,
      isGoldenExitMatch: false,
      isVaultDrop: false,
      isCoupPivot: false,
      isFinale: false,
    };
  }

  private mountStageAndBoardForBlueprint(
    bp: EpisodeBlueprintV7,
    seedOffset?: number,
    comboOverride?: {
      readonly playMode: BoardPlayModeV7;
      readonly boardModeV9?: BoardPlayModeV9;
      readonly unlockTopology: BoardUnlockTopologyV7;
      readonly isCampaignEp1?: boolean;
    },
    targetZone: 'HUB_WIDE' | 'CENTER_TOTE' | 'LEFT_APPARATUS' | 'RIGHT_SHOWCASE' = 'CENTER_TOTE',
  ): void {
    const save = this.campaign.getState();
    const vw = this.canvasRoot.clientWidth || window.innerWidth;
    const vh = this.canvasRoot.clientHeight || window.innerHeight;
    this.board.setPortraitMode(vw < vh);
    const resolvedSeason: SeasonIdV7 =
      bp.season === 2 || bp.season === 3 || bp.season === 4 ? bp.season : 1;
    this.activeSeasonId = resolvedSeason;
    this.engine.boardMount.visible = true;
    const stageSpec = this.engine.setStageWorld(bp.stageId, resolvedSeason, targetZone);
    this.engine.setStudioCameraZone(targetZone, targetZone === 'HUB_WIDE');
    this.engine.setCoupRegime(
      targetZone === 'HUB_WIDE' || this.phase === 'HUB' ? 'NONE' : save.activeCoupRegime,
    );

    const rivalProfile = CAST_PROFILES_V7[bp.rivalId] ?? CAST_PROFILES_V7.CARMEN_DELGADO;
    const weakCats = bp.isFinale
      ? [...rivalProfile.weakCategories, ...CAST_PROFILES_V7.GRANT_BELLAMY.weakCategories]
      : rivalProfile.weakCategories;
    const notebook = this.getOrInitRivalNotebook(bp.rivalId);

    const resolvedModeV9: BoardPlayModeV9 =
      comboOverride?.boardModeV9 ??
      comboOverride?.playMode ??
      BOARD_SPECS_V7[bp.boardId]?.playMode ??
      'CLASSIC_TOTE';
    this.activeBoardModeV9 = resolvedModeV9;
    const dailyBoardCfg = this.isDailyBroadcast
      ? resolveDailyBroadcastBoardConfigV9(
          this.activeDailyBlueprint?.dateIso ?? new Date(),
          this.activeBoothConfig ?? undefined,
        )
      : null;
    const vetoedCategories: readonly CategoryIdV7[] = dailyBoardCfg
      ? dailyBoardCfg.vetoedCategories
      : (this.activeBoothConfig?.vetoedCategories ?? []);
    const vibePackId: VibePackIdV9 | undefined = dailyBoardCfg
      ? dailyBoardCfg.vibePackId
      : (this.activeBoothConfig?.vibePackId ?? undefined);
    const showroom = loadShowroomLedgerV9();

    BoardTwistsEngineV7.stageNextMatchOverrides({
      playModeOverride: comboOverride?.playMode,
      boardModeV9: resolvedModeV9,
      season: resolvedSeason,
      vetoedCategories,
      vibePackId,
      isDailyBroadcast: this.isDailyBroadcast,
      sweepsNight: this.activeSweepsMatchContext?.night,
      unlockTopology: comboOverride?.unlockTopology ?? 'CLASSIC_OPEN',
      scoutedWeakCategories: notebook.revealedWeak,
      cpuPlaystyle: rivalProfile.playstyle ?? DEFAULT_RIVAL_PLAYSTYLE_V7[bp.rivalId],
      cpuTemperament: rivalProfile.temperament ?? DEFAULT_RIVAL_TEMPERAMENT_V7[bp.rivalId],
      isCampaignEp1: comboOverride?.isCampaignEp1 ?? false,
      episodeNumber:
        this.isQuickPlay || this.isDailyBroadcast || this.activeSweepsMatchContext
          ? 4
          : bp.episodeNumber,
    });

    const loadSpec: Parameters<InteractiveBoard3DControllerV7['loadBoard']>[0] = {
      boardId: bp.boardId,
      twistId: bp.twistId,
      rivalId: bp.rivalId,
      rivalWeakCategories: weakCats,
      rivalStrongCategories: rivalProfile.strongCategories,
      tableBedHex: stageSpec.tableBedHex,
      trimVeneerHex: stageSpec.trimVeneerHex,
      trimAccentHex: stageSpec.trimAccentHex,
      seedOffset,
      season: resolvedSeason,
      trilonStyleId: showroom.equipped.TRILON_STYLE,
      vetoedCategories,
      vibePackId,
      boardPlayMode: resolvedModeV9,
    };
    this.board.loadBoard(loadSpec);
    this.board.setHeaderFasciaText(
      this.isDailyBroadcast ? 'DAILY BROADCAST · CATEGORIES' : 'ROUND 1 - CATEGORIES',
    );

    // Guarantee 1–2 VIP Bluff tiles on standard non-Couch / non-Blitz / non-Ep1 boards (only fallback if M3 seeded 0!)
    if (
      !this.activeCouchDirector &&
      !this.isStandaloneBlitz &&
      !(comboOverride?.isCampaignEp1 ?? false)
    ) {
      const tiles = this.board.getTiles();
      const hasVip = tiles.some(
        (t) =>
          t.tvTwistV9 === 'VIP_BLUFF' ||
          (t.tvTwist as ClassicTvTileTwistV9 | undefined) === 'VIP_BLUFF',
      );
      if (!hasVip) {
        const candidates = tiles.filter(
          (t) =>
            t.state === 'OPEN' &&
            !t.isVaultLocked &&
            !t.isTopologyLocked &&
            !t.isLiveWireLocked &&
            t.tvTwist === 'NONE',
        );
        if (candidates.length > 0) {
          const seedNum = (seedOffset ?? 1966) >>> 0;
          const idx1 = candidates[seedNum % candidates.length];
          idx1.tvTwistV9 = 'VIP_BLUFF';
          if (candidates.length >= 6) {
            const idx2 = candidates[(seedNum + 5) % candidates.length];
            if (idx2 && idx2.index !== idx1.index) {
              idx2.tvTwistV9 = 'VIP_BLUFF';
            }
          }
          this.board.refreshAllTilePlaques();
        }
      }
    }

    this.syncBoardSpotlightBeams();
    this.engine.fitBoardToViewport(vw, vh);
  }

  private getActiveRuleBanner(): {
    readonly mode: BoardPlayModeV7;
    readonly modeV9: BoardPlayModeV9;
    readonly modeTitle: string;
    readonly ruleSummary: string;
    readonly compactTitle?: string;
    readonly compactRuleSummary?: string;
  } {
    const r9 =
      this.board.getBoardModeRuleBannerV9?.() ??
      BOARD_MODE_RULE_BANNERS_V9[this.activeBoardModeV9] ??
      this.board.getBoardModeRuleBanner();
    const modeV9: BoardPlayModeV9 = r9.mode;
    const modeV7: BoardPlayModeV7 = isR7BoardPlayModeV9(modeV9) ? 'CLASSIC_TOTE' : modeV9;
    let modeTitle = r9.modeTitle;
    let ruleSummary = r9.ruleSummary;
    let compactTitle = r9.compactTitle ?? r9.modeTitle;
    let compactRuleSummary = r9.compactRuleSummary ?? r9.ruleSummary;

    if (modeV9 === 'PRESSURE_COOKER') {
      const mult = this.board.getPressureCookerMult?.() ?? 1;
      const multStr = `×${Number.isInteger(mult) ? mult.toFixed(1) : mult.toFixed(2).replace(/0$/, '')}`;
      modeTitle = `${r9.modeTitle} · ${multStr}`;
      compactTitle = `${compactTitle} · ${multStr}`;
      ruleSummary = `LIVE GAUGE ${multStr} — ${r9.ruleSummary}`;
      compactRuleSummary = `♨️ ${multStr} LIVE · MISS RESETS!`;
    } else if (modeV9 === 'BLIND_PURSE') {
      const envelopes =
        this.getLiveTwistsEngine()?.getBlindPurseRemainingEnvelopes(
          this.board.getTiles() as never,
        ) ?? [];
      if (envelopes.length > 0) {
        const hi = Math.max(...envelopes);
        const lo = Math.min(...envelopes);
        const envHint =
          lo === hi
            ? `${envelopes.length} LEFT ($${hi})`
            : `${envelopes.length} LEFT ($${lo}–$${hi})`;
        modeTitle = `${r9.modeTitle} · ${envHint}`;
        compactTitle = `${compactTitle} · ${envelopes.length} LEFT`;
        ruleSummary = r9.ruleSummary;
        compactRuleSummary = r9.compactRuleSummary ?? '💸 BLIND PURSE · CATEGORIES VISIBLE';
      }
    }

    return {
      mode: modeV7,
      modeV9,
      modeTitle,
      ruleSummary,
      compactTitle,
      compactRuleSummary,
    };
  }

  private toggleAudioMuteFromHub(): void {
    const save = this.campaign.getState();
    const currentlyMuted = (save.settings.masterVolume ?? 85) <= 0;
    const nextVol = currentlyMuted ? 85 : 0;
    const updated = this.campaign.updateSettings({ masterVolume: nextVol });
    this.applyBroadcastSettings(updated);
    if (this.phase === 'HUB') {
      this.refreshTitleHubView(false);
    }
    this.ui.showLiveToast(
      currentlyMuted ? '🔊 STUDIO SOUND RESTORED' : '🔇 STUDIO AUDIO MUTED',
      'brass',
      1800,
    );
  }

  private setStudioSignAndCrowd(
    signId: ReactiveSignIdV9,
    mood: CrowdMoodV9,
    durationMs = 2200,
    active = true,
  ): void {
    const stageContract = this.engine as unknown as Partial<StageEngineContract>;
    this.studioSignStates[signId] = active;
    stageContract.setReactiveSignState?.(signId, active, durationMs);
    if (this.signResetTimers[signId]) {
      window.clearTimeout(this.signResetTimers[signId]);
      delete this.signResetTimers[signId];
    }
    if (active && durationMs > 0 && signId !== 'ON_THE_AIR') {
      this.signResetTimers[signId] = window.setTimeout(() => {
        if (!this.disposed) {
          this.studioSignStates[signId] = false;
        }
      }, durationMs);
    }

    this.crowdMood = mood;
    stageContract.setCrowdMood?.(mood, durationMs);
    if (this.crowdMoodResetTimer !== null) {
      window.clearTimeout(this.crowdMoodResetTimer);
      this.crowdMoodResetTimer = null;
    }
    if (durationMs > 0 && mood !== 'IDLE') {
      this.crowdMoodResetTimer = window.setTimeout(() => {
        if (!this.disposed) {
          this.crowdMood = 'IDLE';
        }
      }, durationMs);
    }
  }

  public openTrophyVaultFromShowroom(): void {
    this.titleHub.hideAll();
    this.ui.openTrophyVaultModal(() => {
      if (!this.disposed && this.phase === 'HUB') {
        this.refreshTitleHubView(false);
      }
    });
  }

  public async openShowroomFlow(
    initialTab: 'PRIZES' | 'DEN' | 'STYLE' | 'PLINKO' = 'PRIZES',
  ): Promise<void> {
    this.titleHub.hideAll();
    this.ui.hideTitleHub();
    this.announcer.dismissImmediate();
    this.pipMonitor.hide();
    if (this.phase !== 'HUB') {
      this.ui.showTopBroadcastBug(false, false);
      this.ui.setBoardModeBanner(null);
    }
    this.engine.boardMount.visible = true;
    this.engine.setStudioCameraZone(
      initialTab === 'PLINKO' ? 'LEFT_APPARATUS' : 'RIGHT_SHOWCASE',
      true,
    );
    this.engine.setActiveWingOverlayMode(initialTab === 'PLINKO' ? 'PLINKO' : 'SHOWROOM');
    this.audio.setShowroomLoungeActive(true);
    if (!this.inQaQueryPreviewMode) {
      void this.audio.voices.playModeEntranceVoice('SHOWROOM');
    }
    const save = this.campaign.getState();
    const curEp = save.currentEpisode;
    const unlockedSet = new Set(save.unlockedTrophyIds);
    const trophyEntries = TROPHY_CATALOG_V7.map((t) => ({
      id: t.trophyId,
      title: t.name,
      description: `${t.subtitle} — ${t.unlockRuleText}`,
      unlocked: unlockedSet.has(t.trophyId),
    }));
    this.stageWorld?.resetRightCurtain?.();
    const onShowroomCurtainTap = (ev: Event): void => {
      const targetEl = ev.target as HTMLElement | null;
      const bayBtn = targetEl?.closest<HTMLElement>('.ws12-velvet-curtain-btn');
      if (bayBtn && bayBtn.dataset.revealing === 'true') {
        const bayIdx = Math.max(0, Math.min(2, Number(bayBtn.dataset.bay || '1') - 1));
        this.stageWorld?.triggerRightCurtainReveal?.({
          chosenBay: bayIdx,
          peekMs: 350,
          durationMs: 1400,
          skip: this.campaign.getState().settings.reducedMotion,
        });
        return;
      }
      if (targetEl?.closest('.ws9-curtain-section[data-theater-active="true"]')) {
        this.stageWorld?.skipRightCurtainReveal?.();
      } else if (targetEl?.closest('.ws9-curtain-section .ws9-btn-gold')) {
        this.stageWorld?.resetRightCurtain?.();
      }
    };
    this.uiRoot.addEventListener('click', onShowroomCurtainTap);
    try {
      await openShowroomModalV9({
        root: this.uiRoot,
        initialTab,
        currentEpisode: curEp,
        trophyEntries,
        onOpenTrophyVault: () => this.openTrophyVaultFromShowroom(),
        onCosmeticEquipped: (_kind, _itemId) => {
          this.audio.playTrophyUnlockChime();
          this.setStudioSignAndCrowd('APPLAUSE', 'OVATION', 2000);
          this.syncTopBroadcastBug();
          if (this.phase === 'HUB') {
            this.mountStageAndBoardForBlueprint(
              this.activeBlueprint,
              undefined,
              undefined,
              'RIGHT_SHOWCASE',
            );
            this.engine.boardMount.visible = true;
            this.engine.setStudioCameraZone('RIGHT_SHOWCASE', true);
            this.engine.renderFrameNow(1 / 60);
          }
        },
        onPreviewBuzzerChime: (chimeId) => {
          void this.unlockAudioAndSyncHub();
          this.audio.playEquippedBuzzerChime(chimeId, false);
        },
        onPlayTapSfx: () => {
          void this.unlockAudioAndSyncHub();
          this.audio.playUiTap();
        },
        onPlayCurtainResultSfx: (outcome) => {
          this.stageWorld?.skipRightCurtainReveal?.();
          this.audio.playAnswerReveal(outcome !== 'ZONK', outcome === 'ZONK');
          void this.audio.voices.playPoolVoice(
            outcome === 'ZONK' ? 'POOL_CURTAIN_ZONK' : 'POOL_CURTAIN_GRAND',
            { minCooldownMs: 1200 },
          );
        },
        onTriggerSignAndCrowd: (sign, mood) => {
          this.setStudioSignAndCrowd(sign, mood, 2200);
        },
        onPegNote: (idx, isDefl) => {
          this.audio.playPlinkoPegNote(idx, isDefl);
        },
        onPlinkoBucketSfx: (isJackpot) => {
          this.audio.playPlinkoBucketResult(isJackpot);
        },
        onPlinkoOpenStateChange: (plinkoOpen) => {
          if (this.disposed) return;
          if (plinkoOpen) {
            this.engine.setStudioCameraZone('LEFT_APPARATUS', true);
            this.engine.setActiveWingOverlayMode('PLINKO');
          } else {
            this.engine.setStudioCameraZone('RIGHT_SHOWCASE', true);
            this.engine.setActiveWingOverlayMode('SHOWROOM');
          }
        },
      });
    } finally {
      this.uiRoot.removeEventListener('click', onShowroomCurtainTap);
      this.stageWorld?.resetRightCurtain?.();
    }
    if (!this.disposed) {
      this.audio.setShowroomLoungeActive(false);
      this.engine.setActiveWingOverlayMode('NONE');
      this.engine.setStudioCameraZone(this.phase === 'HUB' ? 'HUB_WIDE' : 'CENTER_TOTE', true);
      if (this.phase === 'BOARD_SELECT') {
        this.ui.showTopBroadcastBug(true, this.isStandaloneBlitz);
        this.syncTopBroadcastBug();
        if (!this.isStandaloneBlitz) {
          this.ui.setBoardModeBanner(this.getActiveRuleBanner());
        }
      }
    }
    if (
      !this.disposed &&
      this.phase === 'HUB' &&
      !this.ui.isUtilityModalOpen() &&
      !this.ui.isAnyModalOpen()
    ) {
      this.refreshTitleHubView(false);
    }
  }

  public async openPlinkoStandaloneFlow(): Promise<void> {
    this.titleHub.hideAll();
    this.ui.hideTitleHub();
    this.announcer.dismissImmediate();
    this.pipMonitor.hide();
    if (this.phase !== 'HUB') {
      this.ui.showTopBroadcastBug(false, false);
      this.ui.setBoardModeBanner(null);
    }
    this.engine.boardMount.visible = true;
    this.engine.setStudioCameraZone('LEFT_APPARATUS', true);
    this.engine.setActiveWingOverlayMode('PLINKO');
    await openStarburstPlinkoModalV9({
      root: this.uiRoot,
      mode: 'SHOWROOM_TOKEN_OR_CASH',
      onPegNote: (idx, isDefl) => {
        this.audio.playPlinkoPegNote(idx, isDefl);
      },
      onPlayTapSfx: () => {
        void this.unlockAudioAndSyncHub();
        this.audio.playUiTap();
      },
      onPlinkoBucketSfx: (isJackpot) => {
        this.audio.playPlinkoBucketResult(isJackpot);
      },
      onDropComplete: (outcome) => {
        if (outcome.cashWonSC >= 200 || outcome.bucketIndex === 2) {
          this.setStudioSignAndCrowd('APPLAUSE', 'OVATION', 2600);
        }
      },
    });
    if (!this.disposed) {
      this.audio.setShowroomLoungeActive(false);
      this.engine.setActiveWingOverlayMode('NONE');
      this.engine.setStudioCameraZone(this.phase === 'HUB' ? 'HUB_WIDE' : 'CENTER_TOTE', true);
      if (this.phase === 'BOARD_SELECT') {
        this.ui.showTopBroadcastBug(true, this.isStandaloneBlitz);
        this.syncTopBroadcastBug();
        if (!this.isStandaloneBlitz) {
          this.ui.setBoardModeBanner(this.getActiveRuleBanner());
        }
      }
    }
    if (
      !this.disposed &&
      this.phase === 'HUB' &&
      !this.ui.isUtilityModalOpen() &&
      !this.ui.isAnyModalOpen()
    ) {
      this.refreshTitleHubView(false);
    }
  }

  public async openSweepsWeekFlow(): Promise<void> {
    this.titleHub.hideAll();
    this.ui.hideTitleHub();
    this.audio.setShowroomLoungeActive(true);
    if (!this.inQaQueryPreviewMode) {
      void this.audio.voices.playModeEntranceVoice('SWEEPS');
    }
    await openSweepsWeekModalV9({
      root: this.uiRoot,
      onLaunchNightMatch: ({ night, isRevengeMatch }) => {
        this.audio.setShowroomLoungeActive(false);
        void this.launchSweepsNightMatch(night, isRevengeMatch);
      },
      onPlayTapSfx: () => {
        void this.unlockAudioAndSyncHub();
        this.audio.playUiTap();
      },
      onPegNote: (idx, isDefl) => {
        this.audio.playPlinkoPegNote(idx, isDefl);
      },
      onPlinkoBucketSfx: (isJackpot) => {
        this.audio.playPlinkoBucketResult(isJackpot);
      },
      onClose: () => {
        this.audio.setShowroomLoungeActive(false);
        if (!this.disposed && this.phase === 'HUB') {
          this.refreshTitleHubView(false);
        }
      },
    });
  }

  private async launchSweepsNightMatch(
    night: SweepsNightNumberV9,
    isRevengeMatch: boolean,
  ): Promise<void> {
    const sweeps = loadSweepsStateV9();
    if (!sweeps.activeRun) {
      startNewSweepsWeekV9();
    }
    const spec = SWEEPS_NIGHT_SPECS_V9[night - 1] ?? SWEEPS_NIGHT_SPECS_V9[0];
    const season = (((night - 1) % 4) + 1) as SeasonIdV7;
    const freshSeed = this.generateFreshMatchSeed(night * 73 + (isRevengeMatch ? 911 : 17));
    const save = this.campaign.getState();
    const recentCombos = save.recentBoardCombos ?? [];
    const recentModes = recentCombos.map(
      (entry) => String(entry).split('::')[0] as BoardPlayModeV9,
    );
    const modeV9 = pickAntiRepeatBoardModeV9({
      sweepsNight: night,
      season,
      recentModes,
      seed: freshSeed,
    });
    const baseCombo = drawCombinatorialBoardComboV7({
      episodeNumber: 2 + night,
      fallbackBoardId: 'BOARD_01_FUNK_CROSSFADER',
      recentCombos,
      preferredMode: isR7BoardPlayModeV9(modeV9) ? undefined : modeV9,
      seed: freshSeed,
    });
    this.activeCouchDirector = null;
    this.activeBoothConfig = null;
    this.activeAntiWallMercy = null;
    this.activeMatchRetryNonce = isRevengeMatch ? 1 : 0;
    this.isQuickRematchPending = false;
    this.isArchiveDailyReplay = false;
    this.activeSweepsMatchContext = { night, isRevengeMatch };

    const baseBp = this.buildQuickPlayBlueprint(baseCombo, freshSeed);
    const sweepsRivals = ALL_RIVAL_IDS_V7.filter(
      (id) => (CAST_PROFILES_V7[id]?.seasonTier ?? 1) === season,
    );
    const sweepsRivalId =
      sweepsRivals[freshSeed % Math.max(1, sweepsRivals.length)] ?? baseBp.rivalId;
    const sweepsBp: EpisodeBlueprintV7 = {
      ...baseBp,
      season,
      code: spec.dayLabel,
      title: `${spec.dayLabel} · ${spec.boardHint}`,
      rivalId: sweepsRivalId,
      coldOpenLine: this.campaign.composeQuickPlayColdOpen(sweepsRivalId),
    };
    await this.startMatch(sweepsBp, true, false, {
      ...baseCombo,
      boardModeV9: modeV9,
    });
  }

  private toggleTurboMode(): void {
    this.turboModeEnabled = !this.turboModeEnabled;
    if (this.turboModeEnabled && this.phase === 'RIVAL_TURN') {
      this.rivalTurnSkipRequested = true;
    }
    this.audio.playUiTap();
    this.syncTopBroadcastBug();
    this.ui.showLiveToast(
      this.turboModeEnabled
        ? '⚡ TURBO BROADCAST ON — 4× BOARD ANIMATIONS & INSTANT RIVAL'
        : '📺 STANDARD STUDIO PACE RESTORED',
      'brass',
      2000,
    );
  }

  private computeMercyBellState(): 'NONE' | 'TKO_WIN' | 'CONCEDE_REMATCH' {
    if (
      this.isDailyBroadcast ||
      this.activeCouchDirector ||
      this.isStandaloneBlitz ||
      this.phase !== 'BOARD_SELECT' ||
      this.turnNumber < 7 ||
      this.turnNumber > 9
    ) {
      return 'NONE';
    }
    const lead = this.playerMatchScore - this.rivalMatchScore;
    if (
      (this.turnNumber === 7 && lead >= 1400) ||
      (this.turnNumber === 8 && lead >= 1000) ||
      (this.turnNumber >= 9 && lead >= 750)
    ) {
      return 'TKO_WIN';
    }
    if (
      (this.turnNumber === 7 && -lead >= 1600) ||
      (this.turnNumber === 8 && -lead >= 1200)
    ) {
      return 'CONCEDE_REMATCH';
    }
    return 'NONE';
  }

  private async handleTriggerTkoWin(): Promise<void> {
    if (this.phase !== 'BOARD_SELECT' || this.computeMercyBellState() !== 'TKO_WIN') return;
    const gen = this.matchGenerationId;
    this.audio.playEpisodeCeremonyFanfare(true);
    this.setStudioSignAndCrowd('APPLAUSE', 'OVATION', 2800);
    creditShowroomCashV9(300, 'Runaway TKO Mercy Bell Bonus');
    this.ui.showLiveToast(
      '🔔 RUNAWAY TKO! +$300 SHOWROOM CASH BONUS!',
      'emerald',
      2400,
    );
    await this.finishMatchCeremony(gen);
  }

  private async handleConcedeRematch(): Promise<void> {
    if (this.computeMercyBellState() !== 'CONCEDE_REMATCH') return;
    const gen = ++this.matchGenerationId;
    this.audio.playKnifeSwitch();
    this.setStudioSignAndCrowd('JACKPOT', 'SYMPATHY', 1800);
    this.disposeActiveContraption();
    this.ui.closeQuestionChassis();
    this.ui.hideRivalTurnChyron();
    this.ui.resetTopScoreRollers();

    if (this.activeSweepsMatchContext) {
      const ctx = this.activeSweepsMatchContext;
      this.activeSweepsMatchContext = null;
      const res = resolveSweepsNightResultV9({
        won: false,
        matchPurse: this.playerMatchScore,
        isRevengeMatch: ctx.isRevengeMatch,
      });
      this.ui.showLiveToast(
        `🔔 CONCEDED · +$${res.showroomCashAwarded} SHOWROOM DOLLARS BANKED`,
        'brass',
        2600,
      );
      await this.launchSweepsNightMatch(ctx.night, true);
      return;
    }

    const consolationSc = computeMatchShowroomCashV9({
      matchPurse: this.playerMatchScore,
      won: false,
      mode: this.isQuickPlay ? 'QUICK' : 'CAMPAIGN',
    });
    if (consolationSc > 0) {
      creditShowroomCashV9(consolationSc, 'Mercy Bell Consolation');
    }

    if (this.isQuickPlay) {
      this.quickRematchNonce += 1;
      this.isQuickRematchPending = true;
      this.ui.showLiveToast(
        `🔔 CONCEDED · +$${consolationSc} SHOWROOM · INSTANT REMATCH!`,
        'brass',
        2400,
      );
      await this.handleQuickPlayLaunch(this.activeQuickPlaySelection, true);
      return;
    }

    // Campaign Mercy Concede -> record honest loss cleanly (sets pendingRematchEpisode & increments consecutive losses) & launch Return Champion Rematch
    const saveBefore = this.campaign.getState();
    saveBefore.returningChampStreak = 0;
    this.campaign.recordEpisodeOutcome({
      blueprint: this.activeBlueprint,
      playerMatchScore: this.playerMatchScore,
      rivalMatchScore: Math.max(this.rivalMatchScore, this.playerMatchScore + 100),
      respectedAmberTruce: this.respectedAmberTruceInMatch && !this.poachedAmberTruceInMatch,
      poachedAmberTruce: this.poachedAmberTruceInMatch,
      canaryAction: this.pocketedCanaryThisMatch ? 'POCKETED' : 'BURNED',
      boothArrestsInMatch: this.boothArrestsInMatch,
      cleanBonusCash: this.cleanBonusCashInMatch,
      contrabandBonusCash: this.contrabandBonusCashInMatch,
      seenEntityKeysInMatch: this.seenEntitiesInMatch,
      earnedTrophyIdsInMatch: Array.from(this.earnedTrophiesInMatch),
      chosenCoupRegime: this.chosenCoupRegimeForPivot,
    });
    const rematch = this.campaign.startReturnChampionRematch(this.activeBlueprint.episodeNumber);
    this.activeAntiWallMercy = rematch.mercy;
    this.activeMatchRetryNonce = rematch.matchRetryNonce;
    this.ui.showLiveToast(
      `🔔 CONCEDED · +$${consolationSc} SHOWROOM · RETURN CHAMPION REMATCH!`,
      'brass',
      2400,
    );
    if (this.disposed || gen !== this.matchGenerationId) return;
    await this.startMatch(rematch.blueprint, false, false);
  }

  private handleArmHotMic(): void {
    if (this.phase !== 'BOARD_SELECT' || !this.activeCouchDirector) return;
    if (this.activeCouchDirector.hotMicArmed) {
      this.activeCouchDirector.disarmHotMic();
      this.audio.playUiTap();
      this.ui.showLiveToast('🎙️ HOT MIC DISARMED', 'brass', 1500);
    } else if (this.activeCouchDirector.armHotMic()) {
      this.audio.playKnifeSwitch();
      this.setStudioSignAndCrowd('JACKPOT', 'GASP', 1800);
      this.ui.showLiveToast(
        '🔥 HOT MIC ARMED! Pick any tile to ambush your Couch Opponent (10s Spotlight)!',
        'crimson',
        2600,
      );
    }
    this.syncTopBroadcastBug();
  }

  private clearBlitzCeremonyOverlay(): void {
    if (this.blitzCeremonyBackdropEl) {
      this.blitzCeremonyBackdropEl.remove();
      this.blitzCeremonyBackdropEl = null;
    }
  }

  public async startSixtySecondBlitz(
    boothConfig?: BroadcastBoothConfigV9,
  ): Promise<void> {
    const gen = ++this.matchGenerationId;
    const blitzGen = ++this.blitzGenId;
    this.clearBlitzCeremonyOverlay();
    this.disposeActiveContraption();
    this.twistTheater.cancelActive();
    this.titleHub.hideAll();
    this.ui.hideTitleHub();
    this.ui.closeQuestionChassis();
    this.ui.hideUtilityModalStage();
    this.ui.hideModalStage();
    this.ui.hideRivalTurnChyron();
    this.ui.hideReboundStealPrompt();
    this.ui.setBoardModeBanner(null);

    this.activeCouchDirector = null;
    this.activeHotMicTurn = null;
    this.activeSweepsMatchContext = null;
    this.activeAntiWallMercy = null;
    this.activeBoothConfig = boothConfig ?? null;
    this.isQuickPlay = false;
    this.isDailyBroadcast = false;
    this.isStandaloneBlitz = true;
    this.isBlitzPhase = true;
    this.isFinalWagerPhase = false;
    this.totalTurnsInCurrentMatch = 1;
    this.turnNumber = 1;
    this.blitzTimeRemainingSec = 60.0;
    this.blitzScore = 0;
    this.blitzHits = 0;
    this.blitzStreak = 0;
    this.blitzPassesUsed = 0;
    this.blitzPassCooldownSec = 0;
    this.blitzTransitionBusy = true;
    this.blitzCluesAnswered = 0;
    this.blitzBestStreak = 0;
    this.blitzLastTickedSec = 99;
    this.blitzLastCooldownHudRounded = -1;
    this.blitzCurrentClue = null;
    this.playerMatchScore = 0;
    this.rivalMatchScore = 0;
    this.seenEntitiesInMatch = [];
    this.seenBlitzQids.clear();
    this.seenBlitzEntities.clear();

    // Sync Blitz HUD & top broadcast bug synchronously BEFORE async corpus loading
    // so frame 0 after clicking `play-blitz` hides `rivalBoxEl`, `turboBugBtn`, & `censorPaddleBtn`.
    this.syncBlitzHud();
    this.ui.showTopBroadcastBug(true, false);
    this.syncTopBroadcastBug();

    await this.corpus.init();
    await Promise.race([
      this.corpus.warmSeasonShards().catch(() => {}),
      sleepMs(4000),
    ]);
    if (this.disposed || gen !== this.matchGenerationId || blitzGen !== this.blitzGenId) {
      return;
    }

    const save = this.campaign.getState();
    const blitzSeed = this.generateFreshMatchSeed(6060 + save.episodesPlayed * 13);
    this.corpus.resetMatchCadence(blitzSeed);

    this.engine.setStudioCameraZone('CENTER_TOTE', true);
    const stageContract = this.engine as unknown as Partial<StageEngineContract>;
    stageContract.setStageWorld?.(this.activeBlueprint.stageId, this.activeBlueprint.season);
    this.engine.boardMount.visible = false;
    this.engine.setCardApertureOpen(true);
    this.setStudioSignAndCrowd('JACKPOT', 'IDLE', 0, false);
    this.setStudioSignAndCrowd('ON_THE_AIR', 'GASP', 0, true);
    this.audio.setStageWorld(this.activeBlueprint.stageId);
    this.audio.setTrapdoorBlitzActive(true);
    this.audio.setClueSanctuaryActive(false);

    this.blitzTransitionBusy = false;
    await this.serveNextBlitzClue(gen, blitzGen);
  }

  private getBlitzStreakMultiplier(streak: number): number {
    if (streak >= 12) return 2.5;
    if (streak >= 8) return 2.0;
    if (streak >= 5) return 1.5;
    if (streak >= 3) return 1.25;
    return 1.0;
  }

  private syncBlitzHud(): void {
    const passesLeftFree = Math.max(0, 3 - this.blitzPassesUsed);
    const cooldownRounded = Math.ceil(this.blitzPassCooldownSec);
    this.blitzLastCooldownHudRounded = cooldownRounded;
    this.ui.setBlitzHudMode({
      active: true,
      passesRemaining: passesLeftFree,
      passCooldownSec: this.blitzPassCooldownSec,
      nextPassCostSec: this.blitzPassesUsed >= 3 ? 2 : 0,
      hits: this.blitzHits,
      streakMult: this.getBlitzStreakMultiplier(this.blitzStreak),
    });
  }

  private hasTwoPaddleOrPlaceholderChoiceV7(clue: ClueRecordV7): boolean {
    if (isTwoPaddleCardStyleV7(clue.cardStyle)) return true;
    if (!Array.isArray(clue.choices) || clue.choices.length < 4) return true;
    const placeholderRe =
      /mars touches|both waited|mercury is closer|exact tie between|same exact tuesday|neither until|neither before|exact same scale|weight hits infinity|same exact month|same launch keynote|never passes eighty|wait[—\-\s]+not until|exact zero repeats|both tie evenly|both tie at|exact equal speed|sound dies inside metal|same year debut|whisper hits 110|both debuted same year|strik(?:es|e) nowhere/i;
    return clue.choices.some((c) => placeholderRe.test(String(c)));
  }

  private async serveNextBlitzClue(gen: number, blitzGen: number): Promise<void> {
    if (
      this.disposed ||
      gen !== this.matchGenerationId ||
      blitzGen !== this.blitzGenId ||
      !this.isStandaloneBlitz
    ) {
      return;
    }
    if (this.blitzTimeRemainingSec <= 0) {
      await this.finishStandaloneBlitz(blitzGen);
      return;
    }

    const save = this.campaign.getState();
    const catPool = this.corpus.resolveAllowedCategories({
      vibePackId: this.activeBoothConfig?.vibePackId,
      vetoedCategories: this.activeBoothConfig?.vetoedCategories,
      isDailyBroadcast: false,
    });
    const baseCatIdx =
      ((this.blitzCluesAnswered + this.blitzPassesUsed) * 7 +
        Math.floor(Math.random() * catPool.length)) %
      catPool.length;
    const isAlreadySeenInBlitz = (clue: ClueRecordV7): boolean =>
      this.seenBlitzQids.has(clue.qid) || this.seenBlitzEntities.has(clue.canonicalEntityKey);
    const isAcceptableBlitzDraw = (clue: ClueRecordV7): boolean =>
      !this.hasTwoPaddleOrPlaceholderChoiceV7(clue) && !isAlreadySeenInBlitz(clue);

    const skippedKeys = new Set<string>([
      ...save.recentEntityKeys.slice(-80),
      ...this.seenBlitzEntities,
      ...this.seenEntitiesInMatch,
    ]);

    let draw = this.corpus.drawClueForTurn({
      category: catPool[baseCatIdx] ?? 'HEADLINES',
      minDifficulty: 1,
      maxDifficulty: 3,
      preferredDifficulties: [1, 2, 3],
      forceClassicFourChoice: true,
      excludeTwoPaddle: true,
      isBlitz: true,
      vibePackId: this.activeBoothConfig?.vibePackId,
      vetoedCategories: this.activeBoothConfig?.vetoedCategories,
      recentEntities: Array.from(skippedKeys).slice(-160),
    });

    // Cycle across catPool & retry nonces to reject BOTH 2-paddle placeholders AND any clue/entity already served in this Blitz run!
    if (!isAcceptableBlitzDraw(draw.clue)) {
      let bestFallbackNonTwoPaddle = !this.hasTwoPaddleOrPlaceholderChoiceV7(draw.clue)
        ? draw
        : null;
      skippedKeys.add(draw.clue.canonicalEntityKey);
      const maxTries = Math.max(12, catPool.length * 2);
      for (let attempt = 1; attempt <= maxTries; attempt += 1) {
        const altCat = catPool[(baseCatIdx + attempt) % catPool.length] ?? 'HEADLINES';
        const candidate = this.corpus.drawClueForTurn({
          category: altCat,
          minDifficulty: 1,
          maxDifficulty: 3,
          preferredDifficulties: [1, 2, 3],
          forceClassicFourChoice: true,
          excludeTwoPaddle: true,
          isBlitz: true,
          matchRetryNonce: attempt,
          vibePackId: this.activeBoothConfig?.vibePackId,
          vetoedCategories: this.activeBoothConfig?.vetoedCategories,
          recentEntities: Array.from(skippedKeys).slice(-160),
        });
        if (!this.hasTwoPaddleOrPlaceholderChoiceV7(candidate.clue) && !bestFallbackNonTwoPaddle) {
          bestFallbackNonTwoPaddle = candidate;
        }
        if (isAcceptableBlitzDraw(candidate.clue)) {
          draw = candidate;
          break;
        }
        skippedKeys.add(candidate.clue.canonicalEntityKey);
        if (attempt === maxTries && bestFallbackNonTwoPaddle) {
          draw = bestFallbackNonTwoPaddle;
        }
      }
    }

    this.blitzCurrentClue = draw.clue;
    this.activeClue = draw.clue;
    this.activeToyId = 'TOY_01_KNIFE_SWITCH';
    this.seenBlitzQids.add(draw.clue.qid);
    this.seenBlitzEntities.add(draw.clue.canonicalEntityKey);
    if (!this.seenEntitiesInMatch.includes(draw.clue.canonicalEntityKey)) {
      this.seenEntitiesInMatch.push(draw.clue.canonicalEntityKey);
    }
    this.phase = 'QUESTION_OPEN';
    this.blitzTransitionBusy = false;
    this.isAnswerLockingIn = false;

    const curMult = this.getBlitzStreakMultiplier(this.blitzStreak);
    const toyMountEl = this.ui.openQuestionChassis({
      clue: draw.clue,
      baseChips: 100,
      liveMultPreview: curMult,
      countdownSeconds: Math.max(1, Math.ceil(this.blitzTimeRemainingSec)),
      totalCountdownSeconds: 75,
      noTimerMode: false,
      isWheelhouse: false,
      hasAmberTruce: false,
      tvTwist: 'NONE',
      isShowcaseFormat: false,
      fiftyFiftyAvailable: false,
      audiencePollAvailable: false,
      freeSwapAvailable: false,
      onUseFiftyFifty: undefined,
      onUseAudiencePoll: undefined,
      onUseFreeSwap: undefined,
      isAct3Showdown: false,
      hostIntroLine:
        this.blitzCluesAnswered === 0
          ? '⚡ 60-SECOND BLITZ — HIT = +3.0s · WRONG = -4.0s!'
          : '',
      hostMood: 'INTENSE',
    });

    this.ui.updateQuestionCountdown(Math.max(0, this.blitzTimeRemainingSec));
    this.disposeActiveContraption();
    const stageSpec = STAGE_WORLD_SPECS_V7[this.activeBlueprint.stageId];
    const resolvedBlitzCardStyle = isTwoPaddleCardStyleV7(draw.clue.cardStyle)
      ? draw.clue.cardStyle
      : 'CLASSIC_CUE';
    this.activeContraption = mountTactileContraptionV7(
      toyMountEl,
      draw.clue,
      'TOY_01_KNIFE_SWITCH',
      {
        pruneActive: false,
        canaryTickIdx: null,
        uvLoupeActive: false,
        hasPatentCyanotypeTube: false,
        equippedRelicIds: [],
        dayJob: null,
        cardStyle: resolvedBlitzCardStyle,
        isClutchMoment: this.blitzTimeRemainingSec <= 10,
        turboMode: true,
        reducedMotion: save.settings.reducedMotion,
        highContrastBadges: save.settings.highContrastBadges,
        brassAccentHex: stageSpec.trimAccentHex,
        onTactileSfx: (ev) => this.playContraptionSfx(ev),
        onLockInStart: () => {
          this.isAnswerLockingIn = true;
          this.playAnswerLockInAudio(this.blitzTimeRemainingSec <= 10);
        },
        onRevealFlash: () => {},
      },
      (resolution) => {
        void this.resolveBlitzClue(gen, blitzGen, resolution.isCorrect);
      },
    );
  }

  private async resolveBlitzClue(
    gen: number,
    blitzGen: number,
    isCorrect: boolean,
  ): Promise<void> {
    if (
      this.disposed ||
      gen !== this.matchGenerationId ||
      blitzGen !== this.blitzGenId ||
      !this.isStandaloneBlitz ||
      this.blitzTransitionBusy
    ) {
      return;
    }
    this.blitzTransitionBusy = true;
    this.blitzCluesAnswered += 1;

    if (isCorrect) {
      this.blitzHits += 1;
      this.blitzStreak += 1;
      this.blitzBestStreak = Math.max(this.blitzBestStreak, this.blitzStreak);
      const mult = this.getBlitzStreakMultiplier(this.blitzStreak);
      this.blitzScore += Math.round(100 * mult);
      this.playerMatchScore = this.blitzScore;
      this.blitzTimeRemainingSec = Math.min(75.0, this.blitzTimeRemainingSec + 3.0);
      this.ui.showBlitzTimeDelta(3);
      this.audio.playAnswerReveal(true, false);
      this.setStudioSignAndCrowd('APPLAUSE', 'OVATION', 1600);
    } else {
      this.blitzStreak = 0;
      this.blitzTimeRemainingSec = Math.max(0, this.blitzTimeRemainingSec - 4.0);
      this.ui.showBlitzTimeDelta(-4);
      this.audio.playAnswerReveal(false, false);
      if (this.studioSignStates.JACKPOT) {
        this.setStudioSignAndCrowd('JACKPOT', 'SYMPATHY', 0, false);
      }
      this.setStudioSignAndCrowd('ON_THE_AIR', 'SYMPATHY', 1200);
    }

    this.syncBlitzHud();
    this.syncTopBroadcastBug();
    this.ui.updateQuestionCountdown(Math.max(0, this.blitzTimeRemainingSec));

    await sleepMs(240);
    if (
      this.disposed ||
      gen !== this.matchGenerationId ||
      blitzGen !== this.blitzGenId ||
      !this.isStandaloneBlitz
    ) {
      return;
    }
    this.disposeActiveContraption();
    this.ui.closeQuestionChassis();
    if (this.blitzTimeRemainingSec <= 0) {
      await this.finishStandaloneBlitz(blitzGen);
    } else {
      await this.serveNextBlitzClue(gen, blitzGen);
    }
  }

  private handleBlitzPass(): void {
    if (
      !this.isStandaloneBlitz ||
      this.blitzTransitionBusy ||
      this.blitzPassCooldownSec > 0 ||
      this.blitzTimeRemainingSec <= 0
    ) {
      return;
    }
    const gen = this.matchGenerationId;
    const blitzGen = this.blitzGenId;
    this.blitzPassesUsed += 1;
    this.blitzStreak = 0;
    if (this.blitzPassesUsed <= 3) {
      this.blitzPassCooldownSec = 1.5;
    } else {
      this.blitzTimeRemainingSec = Math.max(0, this.blitzTimeRemainingSec - 2.0);
      this.ui.showBlitzTimeDelta(-2);
    }
    this.audio.playKnifeSwitch();
    this.syncBlitzHud();
    this.ui.closeQuestionChassis();
    if (this.blitzTimeRemainingSec <= 0) {
      void this.finishStandaloneBlitz(blitzGen);
    } else {
      void this.serveNextBlitzClue(gen, blitzGen);
    }
  }

  private async finishStandaloneBlitz(blitzGen: number): Promise<void> {
    if (this.disposed || blitzGen !== this.blitzGenId || !this.isStandaloneBlitz) return;
    this.isStandaloneBlitz = false;
    this.isBlitzPhase = false;
    this.blitzTransitionBusy = false;
    this.blitzCurrentClue = null;
    this.seenBlitzQids.clear();
    this.seenBlitzEntities.clear();
    this.phase = 'CEREMONY';
    this.disposeActiveContraption();
    this.ui.closeQuestionChassis();
    this.ui.setBlitzHudMode({ active: false });
    this.ui.showTopBroadcastBug(false, false);
    this.audio.setTrapdoorBlitzActive(false);
    this.engine.setCardApertureOpen(false);

    const wonToken = this.blitzHits >= 15;
    if (wonToken) {
      awardPlinkoTokensV9(1);
    }
    const scEarned = computeBlitzShowroomCashV9(this.blitzScore, this.blitzHits);
    if (scEarned > 0) {
      creditShowroomCashV9(scEarned, '60-Second Blitz');
    }
    recordMatchCompletedStatV8({
      tsIso: new Date().toISOString(),
      matchType: 'BLITZ_60',
      label: '60s BLITZ',
      boardPlayMode: 'CLASSIC_TOTE',
      rivalName: 'STUDIO CLOCK',
      playerCash: this.blitzScore,
      rivalCash: 0,
      won: this.blitzHits >= 10,
      cluesAnswered: Math.max(1, this.blitzCluesAnswered),
      cluesCorrect: this.blitzHits,
      bestMatchStreak: this.blitzBestStreak,
    });
    this.audio.playEpisodeCeremonyFanfare(this.blitzHits >= 8);
    this.setStudioSignAndCrowd('APPLAUSE', this.blitzHits >= 10 ? 'OVATION' : 'IDLE', 2800);

    this.clearBlitzCeremonyOverlay();
    const backdrop = document.createElement('div');
    backdrop.className = 'ws9-modal-backdrop';
    backdrop.innerHTML = `
      <section class="ws9-winners-circle-card" role="dialog" aria-modal="true" aria-label="60-Second Blitz Results">
        <header class="ws9-shell-header">
          <div>
            <div class="ws9-shell-kicker">60-SECOND BLITZ · TIME’S UP!</div>
            <h2 class="ws9-shell-title">⚡ $${this.blitzScore.toLocaleString()} BLITZ PURSE</h2>
          </div>
        </header>
        <div class="ws9-shell-body">
          <div class="ws9-pill-badge" style="background:#fef3c7;border-color:#d9a441;color:#6e3b23;">
            HITS: <strong>${this.blitzHits}</strong> &nbsp;·&nbsp; BEST STREAK: <strong>${this.blitzBestStreak}×</strong> &nbsp;·&nbsp; +$${scEarned.toLocaleString()} SHOWROOM CASH
          </div>
          ${
            wonToken
              ? '<div class="ws9-pill-badge" style="background:#dcfce7;border-color:#15803d;color:#14532d;">🟡 15+ HITS BONUS: +1 STARBURST PLINKO TOKEN AWARDED!</div>'
              : '<div class="ws9-pill-badge">Hit 15+ clues in one Blitz to win a Bonus Starburst Plinko Token!</div>'
          }
        </div>
        <footer class="ws9-shell-footer">
          <button type="button" class="ws9-btn ws9-btn-cream" data-blitz-act="hub">🏠 TITLE HUB</button>
          <button type="button" class="ws9-btn ws9-btn-tangerine" data-blitz-act="again">🔁 PLAY BLITZ AGAIN</button>
        </footer>
      </section>
    `;
    const againBtn = backdrop.querySelector<HTMLButtonElement>('[data-blitz-act="again"]');
    const hubBtn = backdrop.querySelector<HTMLButtonElement>('[data-blitz-act="hub"]');
    againBtn?.addEventListener('click', () => {
      this.audio.playTileSelect();
      this.clearBlitzCeremonyOverlay();
      void this.startSixtySecondBlitz(this.activeBoothConfig ?? undefined);
    });
    hubBtn?.addEventListener('click', () => {
      this.audio.playUiTap();
      this.clearBlitzCeremonyOverlay();
      this.returnToTitleHub();
    });
    this.uiRoot.appendChild(backdrop);
    this.blitzCeremonyBackdropEl = backdrop;
  }

  // --------------------------------------------------------------------------
  // Live Broadcast Match Lifecycle (10-Turn Show OR 6-Turn Daily 1966 Broadcast)
  // --------------------------------------------------------------------------

  public async startMatch(
    blueprint: EpisodeBlueprintV7,
    quickPlay = false,
    dailyBroadcast = false,
    explicitCombo?: {
      readonly playMode: BoardPlayModeV7;
      readonly boardModeV9?: BoardPlayModeV9;
      readonly unlockTopology: BoardUnlockTopologyV7;
      readonly boardId: BoardIdV7;
      readonly comboKey: string;
    },
  ): Promise<void> {
    const gen = ++this.matchGenerationId;
    this.blitzGenId += 1;
    this.isStandaloneBlitz = false;
    this.activeHotMicTurn = null;
    this.clearBlitzCeremonyOverlay();
    this.ui.setBlitzHudMode({ active: false });
    this.disposeActiveContraption();
    this.twistTheater.cancelActive();
    this.titleHub.hideAll();
    this.ui.hideTitleHub();
    this.ui.closeQuestionChassis();
    this.ui.hideUtilityModalStage();
    this.ui.hideModalStage();
    this.ui.hideRivalTurnChyron();
    this.ui.hideReboundStealPrompt();

    const save = this.campaign.getState();
    const isCampaignEp1 =
      !quickPlay && !dailyBroadcast && blueprint.episodeNumber === 1 && save.episodesPlayed === 0;

    this.activeMatchSeedOffset =
      dailyBroadcast && this.activeDailyBlueprint
        ? this.activeDailyBlueprint.dailySeed
        : this.generateFreshMatchSeed(blueprint.episodeNumber * 97 + save.episodesPlayed * 31);

    // Draw Non-Repeating Combinatorial Board Mode × Unlock Topology (`S01E01` = `CLASSIC_TOTE + CLASSIC_OPEN`)
    const combo =
      explicitCombo ??
      drawCombinatorialBoardComboV7({
        episodeNumber: blueprint.episodeNumber,
        isCampaignEp1,
        fallbackBoardId: blueprint.boardId,
        recentCombos: dailyBroadcast ? [] : save.recentBoardCombos,
        seed: this.activeMatchSeedOffset,
      });

    if (!dailyBroadcast) {
      if (!Array.isArray(save.recentBoardCombos)) save.recentBoardCombos = [];
      save.recentBoardCombos.push(combo.comboKey);
      save.recentBoardCombos = save.recentBoardCombos.slice(-18);
      this.persistShowrunnerMeta();
    }

    const hasAuthoredSignatureTwist =
      blueprint.twistId === 'TWIST_13_AMBER_CHALK_TRUCE' ||
      blueprint.twistId === 'TWIST_14_RIVAL_WHEELHOUSE_BOUNTY' ||
      blueprint.twistId === 'TWIST_15_SOLENOID_RIGGED_GAMBIT' ||
      blueprint.twistId === 'TWIST_16_DOUBLE_STAKE_CORNER';
    const shouldSyncBoard =
      combo.boardId !== blueprint.boardId && !blueprint.isFinale && !blueprint.isVaultDrop;
    const shouldSyncHomeStage = shouldSyncBoard && quickPlay;
    const effectiveBp: EpisodeBlueprintV7 = shouldSyncBoard
      ? {
          ...blueprint,
          boardId: combo.boardId,
          stageId: shouldSyncHomeStage
            ? BOARD_SPECS_V7[combo.boardId].homeStageId
            : blueprint.stageId,
          twistId: hasAuthoredSignatureTwist
            ? blueprint.twistId
            : BOARD_SPECS_V7[combo.boardId].defaultTwistId,
        }
      : blueprint;

    this.activeBlueprint = effectiveBp;
    this.activePlayMode = combo.playMode;
    this.activeUnlockTopology = combo.unlockTopology;
    this.isQuickPlay = quickPlay && !dailyBroadcast;
    this.isDailyBroadcast = dailyBroadcast;
    this.totalTurnsInCurrentMatch =
      dailyBroadcast && this.activeDailyBlueprint
        ? this.activeDailyBlueprint.recommendedTurns
        : TOTAL_TURNS_PER_MATCH;

    this.turnNumber = 1;
    this.playerMatchScore = 0;
    this.rivalMatchScore = 0;
    this.currentStreak = 0;
    this.lastAnswerMissedInMatch = false;
    this.cpuStreak = 0;
    this.cpuTiltTurnsRemaining = 0;
    this.rivalFrozenTurnsRemaining = 0;
    this.correctCountInMatch = 0;
    this.cluesAnsweredInMatch = 0;
    this.blitzCorrectCount = 0;
    this.isBlitzPhase = false;
    this.isAct3Showdown = false;
    this.isFinalWagerPhase = false;
    this.activeFinalWagerResolveHandler = null;
    this.activeMysteryChipsMult = 1.0;
    this.pendingNextTurnWheelMult = 1.0;
    this.activeSecretSquareBonusMult = 0;

    this.fiftyFiftyAvailableInMatch = true;
    this.audiencePollAvailableInMatch = true;
    this.freeSwapAvailableInMatch = true;
    this.finalWagerShieldArmedInMatch = false;
    this.activeNoTimerInTurn = false;
    this.coachModalOpen = false;
    this.activeTurnLifelineUsed = null;
    this.gremlinHitCountPlayerInMatch = 0;
    this.gremlinHitCountRivalInMatch = 0;
    this.usedLifelineInMatch = false;
    this.reboundPot.resetPot();
    this.reboundPot.setVisible(true);
    this.pipMonitor.hide();
    this.maxStreakInMatch = 0;
    this.crackedVaultOrSafeInMatch = false;
    this.bigWheelHighRollInMatch = false;
    this.dodgedGremlinInMatch = false;
    this.wonClutchTurn10InMatch = false;
    this.prunedChoiceIndicesInTurn = [];
    this.newlyScoutedWeakInMatch = [];
    this.newlyScoutedStrongInMatch = [];
    this.pendingDiscoveryBannerText = null;

    this.respectedAmberTruceInMatch = false;
    this.poachedAmberTruceInMatch = false;
    this.pocketedCanaryThisMatch = false;
    this.canaryPendingNextTurn = false;
    this.boothArrestsInMatch = 0;
    this.cleanBonusCashInMatch = 0;
    this.contrabandBonusCashInMatch = 0;
    this.claimedDomainsInMatch.clear();
    this.seenEntitiesInMatch = [];
    this.earnedTrophiesInMatch.clear();
    this.censorCharge01 = 0;
    this.censorShieldChargedThisMatch = false;
    this.ui.updateCensorPaddleProgress(0, false);
    this.ui.setSabotageWarningActive(false);
    this.boothTellActive = false;
    this.boothTellRemainingSec = 0;

    // Progressive UI Unlocks: Episode 1 & Daily Broadcast hide Prop Shop & Cheat/Mic buttons!
    const unlockProps =
      !dailyBroadcast && (this.isQuickPlay || effectiveBp.episodeNumber >= 2 || save.episodesPlayed >= 1);
    const unlockCheatAndMic =
      !dailyBroadcast && (this.isQuickPlay || effectiveBp.episodeNumber >= 2 || save.episodesPlayed >= 1);
    this.ui.setProgressiveUnlocks({
      showPropsButton: unlockProps,
      showCheatAndMicControls: unlockCheatAndMic,
      isQuickPlay: this.isQuickPlay,
      isDailyBroadcast: dailyBroadcast,
    });

    this.corpus.resetMatchCadence(this.activeMatchSeedOffset);
    this.cpuHeelDirector.resetForMatch({
      matchSeed: this.activeMatchSeedOffset,
      rivalId: effectiveBp.rivalId,
      episodeNumber: effectiveBp.episodeNumber,
      seasonTier: effectiveBp.season,
      totalTurns: this.totalTurnsInCurrentMatch,
      isQuickPlay: this.isQuickPlay,
      isDailyBroadcast: dailyBroadcast,
    });

    // Warm season corpus shard in background
    void this.corpus.warmSeasonShards(effectiveBp.season);

    const rivalProfile = CAST_PROFILES_V7[effectiveBp.rivalId] ?? CAST_PROFILES_V7.CARMEN_DELGADO;
    this.activeJuryBallot =
      !dailyBroadcast && effectiveBp.season === 4
        ? this.campaign.evaluateVipJuryBallot(effectiveBp.rivalId)
        : null;

    // Calibrate Rival expected match score fairly around uncapped Chips × Mult economy
    const juryEvBoost = this.activeJuryBallot?.rivalEvBonusRatio ?? 0;
    const seasonScale = 0.88 + (effectiveBp.season - 1) * 0.08;
    const turnsRatio = this.totalTurnsInCurrentMatch / TOTAL_TURNS_PER_MATCH;
    this.rivalExpectedMatchScore = Math.round(
      3100 * turnsRatio * (rivalProfile.baseAccuracy + juryEvBoost) * seasonScale,
    );

    this.mountStageAndBoardForBlueprint(
      effectiveBp,
      this.activeMatchSeedOffset,
      {
        playMode: combo.playMode,
        boardModeV9: (combo as { boardModeV9?: BoardPlayModeV9 }).boardModeV9,
        unlockTopology: combo.unlockTopology,
        isCampaignEp1,
      },
    );
    this.engine.setVipJuryState(
      Boolean(this.activeJuryBallot?.active),
      Boolean(this.activeJuryBallot?.active),
    );
    this.engine.setCardApertureOpen(false);
    this.focusCameraOnTile(null, 0);

    // Engage genre-honest 16-bar Showband stage music & episode chart variant
    this.setStudioSignAndCrowd('ON_THE_AIR', 'IDLE', 0, true);
    this.audio.resetEpisodeMusicRotation();
    this.audio.setCoupRegime(save.activeCoupRegime);
    this.audio.setBellamySpiteChop(false);
    this.audio.setTrapdoorBlitzActive(false);
    this.audio.setClueSanctuaryActive(false);
    this.audio.setStageWorld(effectiveBp.stageId);
    const hasBespokeStageArrangement =
      effectiveBp.season >= 3 ||
      effectiveBp.stageId === 'STAGE_07_1969_MONTE_CARLO_CASINO' ||
      effectiveBp.stageId === 'STAGE_08_WORLDS_FAIR_GEODESIC' ||
      effectiveBp.stageId === 'STAGE_10_SOVEREIGN_SANCTUM';
    if (!hasBespokeStageArrangement) {
      this.setSongChartVariantSafe((effectiveBp.episodeNumber - 1) % 5);
    }

    if (gen !== this.matchGenerationId) return;

    this.ui.resetTopScoreRollers();
    this.ui.showTopBroadcastBug(true, false);
    this.syncTopBroadcastBug();

    const ruleBanner = this.getActiveRuleBanner();
    const notebook = this.getOrInitRivalNotebook(effectiveBp.rivalId);
    const stageSpec = STAGE_WORLD_SPECS_V7[effectiveBp.stageId];

    // Optional 10-Second 1966 Network TV Show Intro (Skip on Episode 1 so Cold Open rolls directly onto lit stage!)
    const autoIntroEnabled =
      save.settings.autoPlayShowIntro !== false && isAutoPlayShowIntroEnabledV8();
    const isCouchMode = Boolean(this.activeCouchDirector);
    const isEp1DirectToStage =
      !dailyBroadcast && !this.isQuickPlay && !isCouchMode && effectiveBp.episodeNumber === 1;

    if (!this.inQaQueryPreviewMode) {
      await this.audio.ensureMatchAudioReady();
      if (this.disposed || gen !== this.matchGenerationId) return;
    }

    if (
      !isEp1DirectToStage &&
      !this.skipCurtainRaiserOnce &&
      !this.inQaQueryPreviewMode &&
      autoIntroEnabled
    ) {
      const introModeLabel = isCouchMode
        ? '2-PLAYER COUCH SHOWDOWN'
        : dailyBroadcast
          ? `DAILY 1966 BROADCAST #${this.activeDailyBlueprint?.dailyNumber ?? 1}`
          : this.isQuickPlay
            ? 'QUICK SHOW BROADCAST'
            : `PRIME-TIME CAMPAIGN · ${effectiveBp.code}`;
      preloadBroadcastIntroPlatesV8([effectiveBp.rivalId]);
      await playBroadcastShowIntroV8(this.uiRoot, {
        modeLabel: introModeLabel,
        episodeSubtitle: `${stageSpec.name.toUpperCase()} · IN LIVING COLOR`,
        boardFormatLabel: ruleBanner.modeTitle,
        rivalName: isCouchMode
          ? (this.activeCouchDirector?.spec.podium2.name ?? rivalProfile.name)
          : rivalProfile.name,
        rivalTitle: isCouchMode ? 'Podium 2 Challenger' : rivalProfile.title,
        rivalCastId: isCouchMode
          ? (this.activeCouchDirector?.spec.podium2.avatarId ?? effectiveBp.rivalId)
          : effectiveBp.rivalId,
        challengerName: isCouchMode
          ? (this.activeCouchDirector?.spec.podium1.name ?? 'PODIUM 1')
          : resolveContestantProfileV12().displayName,
        challengerCastId: isCouchMode ? this.activeCouchDirector?.spec.podium1.avatarId : undefined,
        durationMs: this.turboModeEnabled ? 2800 : this.isQuickPlay ? 3600 : undefined,
        reducedMotion: save.settings.reducedMotion,
        onPlayIntroFanfare: () => this.audio.playBroadcastShowIntroFanfare(),
        onPlayIntroVoice: () => {
          if (dailyBroadcast) {
            void this.audio.voices.playCue('VO_DAILY_BROADCAST_OPEN');
          } else {
            void this.audio.voices.playPoolVoice('POOL_TV_INTRO');
          }
        },
        onStopIntroAudio: () => {
          this.audio.voices.stopCurrentVoice(0.05);
        },
      });
      if (this.disposed || gen !== this.matchGenerationId) return;
      // Sync user toggle if flipped inside the TV intro header
      const afterToggle = isAutoPlayShowIntroEnabledV8();
      if (afterToggle !== save.settings.autoPlayShowIntro) {
        this.campaign.updateSettings({ autoPlayShowIntro: afterToggle });
      }
    } else if (!isEp1DirectToStage && !this.skipCurtainRaiserOnce && !isCouchMode) {
      // Fast ~3s Skippable 'In Living Color' Curtain-Raiser when 10s TV Intro is toggled off!
      this.triggerApplauseSign(2.4);
      if (dailyBroadcast) {
        void this.audio.voices.playCue('VO_DAILY_BROADCAST_OPEN');
      } else {
        void this.audio.voices.playPoolVoice('POOL_COLD_OPEN');
      }
      await this.ui.playMatchCurtainRaiser({
        episodeCode: dailyBroadcast
          ? `DAILY #${this.activeDailyBlueprint?.dailyNumber ?? 1}`
          : effectiveBp.code,
        stageTitle: stageSpec.name,
        matchTitle: effectiveBp.title,
        rivalId: effectiveBp.rivalId,
        boardModeTitle: ruleBanner.modeTitle,
        boardRuleSummary: ruleBanner.ruleSummary,
        topologyBadge:
          this.activeUnlockTopology !== 'CLASSIC_OPEN'
            ? BOARD_UNLOCK_TOPOLOGY_SPECS_V7[this.activeUnlockTopology].badge
            : undefined,
        returningChampStreak: !quickPlay && !dailyBroadcast ? save.returningChampStreak ?? 0 : 0,
        scoutedWeak: notebook.revealedWeak,
        scoutedStrong: notebook.revealedStrong,
        traitRevealed: notebook.traitRevealed,
        playstyle: rivalProfile.playstyle ?? DEFAULT_RIVAL_PLAYSTYLE_V7[effectiveBp.rivalId],
        temperament: rivalProfile.temperament ?? DEFAULT_RIVAL_TEMPERAMENT_V7[effectiveBp.rivalId],
        quoteLine: effectiveBp.coldOpenLine.line,
      });
      if (this.disposed || gen !== this.matchGenerationId) return;
    }
    this.skipCurtainRaiserOnce = false;

    if (isCouchMode && this.activeCouchDirector) {
      await this.activeCouchDirector.playTurnHandoffBanner(
        this.uiRoot,
        1,
        this.totalTurnsInCurrentMatch,
        {
          reducedMotion: save.settings.reducedMotion,
          onTapSfx: () => this.audio.playUiTap(),
          onSwooshSfx: () => this.audio.playTileSelect(),
        },
      );
      if (this.disposed || gen !== this.matchGenerationId) return;
    }

    // Announce the active 1966 Board Gameplay Mode & Trigger Eye-Guess Memory Flash after Coach!
    this.ui.setActiveBoardTwist(effectiveBp.twistId);
    this.ui.setBoardModeBanner(
      isEp1DirectToStage
        ? { ...ruleBanner, legendLine: '★ = Bonus Spin · +0.5x = Tile Multiplier' }
        : ruleBanner,
    );
    this.instantBargainOfferedInMatch = false;
    this.announcer.resetForNewEpisode({
      blueprint: effectiveBp,
      rivalId: effectiveBp.rivalId,
      stageId: effectiveBp.stageId,
      isDailyBroadcast: dailyBroadcast,
      dailyEpisodeNumber: this.activeDailyBlueprint?.dailyNumber,
    });
    this.announcer.setPhase('BOARD_SELECT');
    if (dailyBroadcast && this.skipCurtainRaiserOnce) {
      void this.audio.voices.playCue('VO_DAILY_BROADCAST_OPEN');
    } else if (!isCouchMode && !this.inQaQueryPreviewMode) {
      const introGen = gen;
      const introRivalId = effectiveBp.rivalId;
      window.setTimeout(() => {
        if (!this.disposed && introGen === this.matchGenerationId && this.phase === 'BOARD_SELECT') {
          void this.audio.voices.playRivalChampionVoice(introRivalId, 'INTRO', {
            minCooldownMs: 900,
          });
        }
      }, 320);
    }
    if (ruleBanner.mode === 'EYE_GUESS_MEMORY') {
      this.announcer.onBoardModeHighlight('EYE_GUESS_MEMORY', {
        blueprint: effectiveBp,
        rivalId: effectiveBp.rivalId,
      });
    } else if (ruleBanner.mode === 'BIG_WHEEL_SHOWCASE') {
      this.announcer.onBigWheelSpin({
        blueprint: effectiveBp,
        rivalId: effectiveBp.rivalId,
      });
    } else if (ruleBanner.mode === 'PRESS_YOUR_LUCK_GREMLIN') {
      this.announcer.onClassicTvTwist('PRESS_LUCK_SPIN', {
        blueprint: effectiveBp,
        rivalId: effectiveBp.rivalId,
      });
    } else if (this.isQuickPlay && ruleBanner.mode !== 'CLASSIC_TOTE') {
      this.announcer.onBoardModeHighlight(ruleBanner.mode, {
        blueprint: effectiveBp,
        rivalId: effectiveBp.rivalId,
      });
    } else {
      this.announcer.onEpisodeKickoff({
        blueprint: effectiveBp,
        rivalId: effectiveBp.rivalId,
        isDailyBroadcast: dailyBroadcast,
        dailyEpisodeNumber: this.activeDailyBlueprint?.dailyNumber,
      });
    }

    this.beginBoardSelectTurn();

    // Non-nagging 1st-occurrence-ONLY Board Format Cue Card (skip Classic Tote right after Ep 1 Cold Open!)
    if (!this.inQaQueryPreviewMode && !(isEp1DirectToStage && this.activePlayMode === 'CLASSIC_TOTE')) {
      const boardGuideKey = resolveBoardModeGuideKeyV8(this.activePlayMode);
      await maybeOpenFirstTimeCoachV8(this.uiRoot, boardGuideKey, {
        muteGlobalSetting: Boolean(save.settings.muteAutoQuestionTips),
        reducedMotion: save.settings.reducedMotion,
        onTapSfx: () => this.audio.playUiTap(),
        onMuteAutoTipsChange: (muted) => {
          this.campaign.updateSettings({ muteAutoQuestionTips: muted });
        },
      });
      if (this.disposed || gen !== this.matchGenerationId) return;
    }
    if (ruleBanner.mode === 'EYE_GUESS_MEMORY') {
      this.board.triggerEyeGuessMemoryFlash(2.4);
    }
  }

  private syncBoardChainPerspective(): void {
    if (this.activeCouchDirector) {
      const owner: ChainOwnerV13 =
        this.activeCouchDirector.activePodium === 1 ? 'RIVAL' : 'PLAYER';
      this.board.setActiveChainOwner(owner, {
        isCouchMode: true,
        playerShortLabel: this.activeCouchDirector.spec.podium1.name,
        rivalShortLabel: this.activeCouchDirector.spec.podium2.name,
      });
    } else {
      this.board.setActiveChainOwner('PLAYER', {
        isCouchMode: false,
        playerShortLabel: 'YOU',
        rivalShortLabel: 'RIVAL',
      });
    }
  }

  private buildQuestionChainStakesV13(opts: {
    readonly selfChain: ScrabbleChainEvaluationV13;
    readonly oppChain: ScrabbleChainEvaluationV13;
    readonly tileCash: number;
    readonly livePotCash: number;
    readonly isCouchMode: boolean;
    readonly isReboundSteal?: boolean;
  }): { readonly strip: string; readonly tone: 'chain' | 'bridge' | 'block' | 'rebound' | 'pot' | 'risk' } {
    const { selfChain, oppChain, tileCash, livePotCash, isCouchMode, isReboundSteal } = opts;
    const fmtMult = (m: number): string => (m === Math.floor(m) ? `${m}.0×` : `${m}×`);
    const winParts: string[] = [];

    if (selfChain.clusterSize >= 2) {
      const bonusPart =
        selfChain.totalChainFlatCash > 0 ? ` +$${selfChain.totalChainFlatCash.toLocaleString()}` : '';
      const prefix = selfChain.isIslandMerge
        ? `⚡ BRIDGE ${selfChain.clusterSize}-CHAIN`
        : selfChain.clusterSize >= 6
          ? '🔗 BLACKOUT 6+'
          : `🔗 ${selfChain.clusterSize}-CHAIN`;
      winParts.push(`${prefix} (${fmtMult(selfChain.multiplier)}${bonusPart})`);
    }
    if (livePotCash > 0) {
      winParts.push(`🪙 SCOOP $${livePotCash.toLocaleString()} POT`);
    }
    if (!isReboundSteal && oppChain.clusterSize >= 3 && oppChain.adjacentOwnedCount >= 1) {
      winParts.push(`⚠️ BLOCKS ${isCouchMode ? 'OPP' : 'RIVAL'} ${oppChain.clusterSize}-CHAIN`);
    }

    if (isReboundSteal) {
      return {
        strip: `⚡ STEAL WIN: ${winParts.join(' · ') || `CLAIM $${tileCash} SQUARE`} · MISS: $0 LOST (POT STAYS HOT)`,
        tone: 'rebound',
      };
    }

    const missText = isCouchMode
      ? `MISS: $${tileCash} → POT ($0 LOST)`
      : `MISS: $${tileCash} → POT + RIVAL SHOT`;

    if (winParts.length > 0) {
      const tone = selfChain.isIslandMerge
        ? 'bridge'
        : selfChain.clusterSize >= 2
          ? 'chain'
          : oppChain.clusterSize >= 3
            ? 'block'
            : 'pot';
      return {
        strip: `WIN: ${winParts.join(' · ')} · ${missText}`,
        tone,
      };
    }
    return {
      strip: missText,
      tone: 'risk',
    };
  }

  private buildPostAnswerChainBadgesV13(opts: {
    readonly scored: boolean;
    readonly chainEval: ScrabbleChainEvaluationV13;
    readonly reboundScoopedCash: number;
    readonly priorHotPotCash?: number;
    readonly tilePotDropCash: number;
    readonly potTotalNow: number;
    readonly rivalFirstName: string;
    readonly isCouchMode: boolean;
    readonly isReboundSteal?: boolean;
  }): PostAnswerChainBadgeV13[] {
    const badges: PostAnswerChainBadgeV13[] = [];
    const {
      scored,
      chainEval,
      reboundScoopedCash,
      priorHotPotCash,
      tilePotDropCash,
      potTotalNow,
      rivalFirstName,
      isCouchMode,
      isReboundSteal,
    } = opts;
    if (scored) {
      if (isReboundSteal) {
        badges.push({ label: '⚡ REBOUND STEAL!', tone: 'gold' });
      }
      if (chainEval.clusterSize >= 2) {
        const multTxt =
          chainEval.multiplier === Math.floor(chainEval.multiplier)
            ? `${chainEval.multiplier}.0×`
            : `${chainEval.multiplier}×`;
        badges.push({
          label:
            chainEval.clusterSize >= 6
              ? `🔗 STUDIO BLACKOUT · ${multTxt} +$${chainEval.chainFlatBonus.toLocaleString()}`
              : `🔗 ${chainEval.clusterSize}-CHAIN · ${multTxt} +$${chainEval.chainFlatBonus.toLocaleString()}`,
          tone: 'cyan',
        });
      }
      if (chainEval.bridgeBonusCash > 0) {
        badges.push({
          label: `${chainEval.isIslandMerge ? '⚡ BRIDGE MERGE' : '⚡ DOUBLE-BRIDGE'} +$${chainEval.bridgeBonusCash.toLocaleString()}`,
          tone: 'gold',
        });
      }
      if (reboundScoopedCash > 0) {
        const extraHotPot = Math.max(0, Math.round(priorHotPotCash ?? 0));
        const potLabel = isReboundSteal
          ? extraHotPot > 0
            ? `🪙 POT $${reboundScoopedCash.toLocaleString()} (+$${extraHotPot.toLocaleString()} EXTRA)`
            : `🪙 $${reboundScoopedCash.toLocaleString()} POT CLAIMED`
          : `🪙 POT SCOOPED +$${reboundScoopedCash.toLocaleString()}`;
        badges.push({
          label: potLabel,
          tone: 'emerald',
        });
      }
    } else if (isReboundSteal) {
      badges.push({
        label: `🪙 $0 LOST · $${potTotalNow.toLocaleString()} POT STAYS LIVE!`,
        tone: 'gold',
      });
    } else {
      badges.push({
        label: `🪙 +$${tilePotDropCash.toLocaleString()} → REBOUND POT ($${potTotalNow.toLocaleString()})`,
        tone: 'gold',
      });
      if (!isCouchMode) {
        badges.push({
          label: `⚡ ${rivalFirstName.toUpperCase()} REBOUND SHOT NEXT!`,
          tone: 'cerise',
        });
      }
    }
    return badges;
  }

  private beginBoardSelectTurn(): void {
    this.phase = 'BOARD_SELECT';
    this.boardSelectArmedAtMs = performance.now() + 90;
    this.pointerDownPos = null;
    this.lastDragClientPos = null;
    this.activePointers.clear();
    this.pinchInitialDist = null;
    this.gestureDidPanOrPinch = false;
    this.activeTileIndex = null;
    this.activeClue = null;
    this.ui.hideRivalTurnChyron();
    this.ui.hideReboundStealPrompt();
    this.focusCameraOnTile(null, 0);

    // Sync v13 Scrabble Chain perspective (handles both Solo/Campaign and Couch 2P P1/P2!)
    this.syncBoardChainPerspective();

    // Sync turnNumber into BoardTwistsEngine so CLUTCH_SHARK & ROVING_SPOTLIGHT stay exact
    const twists = this.getLiveTwistsEngine();
    twists?.updateRuntimeMatchFlags(
      {
        turnNumber: this.turnNumber,
        isAct3Showdown: this.isAct3Showdown,
        isPortraitMode: this.board.isPortraitLayout(),
      },
      this.board.getTiles() as never,
    );
    this.board.refreshAllTilePlaques();
    this.syncBoardSpotlightBeams();

    // Safety guard: guarantee clickable unlocked 3D tiles are always available on every turn!
    const countUnlockedPlayable = (): number =>
      this.board
        .getTiles()
        .filter(
          (t) =>
            (t.state === 'OPEN' || t.state === 'BLITZ_SURVIVOR') &&
            !t.isVaultLocked &&
            !t.isTopologyLocked &&
            !t.isLiveWireLocked,
        ).length;

    if (countUnlockedPlayable() === 0) {
      this.board.reRackFreshWave(2);
      if (this.isAct3Showdown) {
        twists?.applyAct3DoubleDollarsBoost(this.board.getTiles() as never);
      }
      if (countUnlockedPlayable() === 0) {
        const openCandidates = this.board
          .getTiles()
          .filter((t) => t.state === 'OPEN' || t.state === 'BLITZ_SURVIVOR');
        for (const t of openCandidates.slice(0, 3)) {
          t.isVaultLocked = false;
          t.isTopologyLocked = false;
          t.isLiveWireLocked = false;
        }
      }
      this.board.refreshAllTilePlaques();
      if (this.activePlayMode === 'EYE_GUESS_MEMORY') {
        this.board.triggerEyeGuessMemoryFlash(2.2);
      }
      this.syncBoardSpotlightBeams();
    }

    // Preview Rival's intended 3D tile with floating crimson OverheadCrosshair
    this.board.previewRivalIntent();

    // Check Stage 07 / Finale Bellamy Spite Chop when player leads by >= $300 in Round 3+
    const rivalProfile =
      CAST_PROFILES_V7[this.activeBlueprint.rivalId] ?? CAST_PROFILES_V7.CARMEN_DELGADO;
    const allowEpisode2Controls =
      !this.isDailyBroadcast &&
      (this.isQuickPlay ||
        this.activeBlueprint.episodeNumber >= 2 ||
        this.campaign.getState().episodesPlayed >= 1);
    const shouldSpiteChop =
      allowEpisode2Controls &&
      !this.censorShieldChargedThisMatch &&
      this.turnNumber >= 7 &&
      this.playerMatchScore - this.rivalMatchScore >= 300 &&
      (this.activeBlueprint.stageId === 'STAGE_07_1969_MONTE_CARLO_CASINO' ||
        this.activeBlueprint.isFinale ||
        rivalProfile.role === 'RIVAL_HEEL');
    this.audio.setBellamySpiteChop(shouldSpiteChop);
    this.ui.setSabotageWarningActive(shouldSpiteChop);

    // Trigger live Booth Cheat Tell on Heel Rivals in Ep 2+ so player can catch it!
    if (allowEpisode2Controls) {
      this.maybeTriggerBoothCheatTell();
    } else {
      this.clearBoothCheatTell();
    }

    // Keep side-rail hidden unless an active tell or sabotage is actually happening (fixes Tablet overlap!)
    this.ui.showTopBroadcastBug(true, this.boothTellActive || shouldSpiteChop);

    this.syncTopBroadcastBug();
  }

  private maybeTriggerBoothCheatTell(): void {
    const rival =
      CAST_PROFILES_V7[this.activeBlueprint.rivalId] ?? CAST_PROFILES_V7.CARMEN_DELGADO;
    const save = this.campaign.getState();
    const assist = evaluatePreTurnRelicHooksV7(
      { waiverPruneIdx: 0, domain: 'SCI_TECH' },
      this.turnNumber,
      save.waiver,
      save.equippedRelics,
    );
    const channel: CheatTellChannelV7 =
      rival.cheatChannel !== 'HONEST' ? rival.cheatChannel : 'SOLENOID_SPARK';
    const hasMatchingSpotterRelic = assist.spotsCheatChannels.includes(channel);
    const tellSpec = this.cpuHeelDirector.getTellTelegraphSpec(this.turnNumber, {
      playerCash: this.playerMatchScore,
      rivalCash: this.rivalMatchScore,
      hasMatchingSpotterRelic,
    });
    const isTellTurn =
      tellSpec.active ||
      (this.activeBlueprint.isFinale && (this.turnNumber === 3 || this.turnNumber === 7));

    if (!isTellTurn) {
      this.clearBoothCheatTell();
      return;
    }

    const activeChannel: CheatTellChannelV7 = tellSpec.active ? tellSpec.channel : channel;
    this.boothTellActive = true;
    this.boothTellChannel = activeChannel;
    this.boothTellRemainingSec = tellSpec.active
      ? tellSpec.windowDurationSec
      : hasMatchingSpotterRelic
        ? 12.0
        : 8.0;
    this.boothTellSparkAccumSec = 0;

    if (activeChannel === 'ROW_C_GLINT') {
      this.engine.triggerRowCGlint(true);
    } else if (activeChannel === 'FRESNEL_LAMP') {
      this.engine.triggerFresnelTell(true);
    } else {
      const riggedTile =
        this.board.getTiles().find((t) => t.isRiggedSolenoid && t.state === 'OPEN') ??
        this.board.getTiles().find((t) => t.state === 'OPEN');
      if (riggedTile) {
        const wp = this.board.getTileWorldPosition(riggedTile.index);
        this.engine.triggerSolenoidSpark(wp, 34);
      }
    }

    this.audio.playCheatTell(activeChannel);
    if (tellSpec.suggestedVoiceCue) {
      void this.audio.voices.playCue(tellSpec.suggestedVoiceCue);
    }
    if (tellSpec.reactionPip) {
      this.pipMonitor.showReaction(tellSpec.reactionPip);
    }
    this.ui.setRivalEmotion('TELL');
    this.ui.setBoothTellActive(true);
  }

  private clearBoothCheatTell(): void {
    this.boothTellActive = false;
    this.boothTellChannel = null;
    this.boothTellRemainingSec = 0;
    this.engine.triggerRowCGlint(false);
    this.ui.setBoothTellActive(false);
  }

  private handleBoothArrest(): void {
    void this.unlockAudioAndSyncHub();
    if (this.phase !== 'BOARD_SELECT' && this.phase !== 'QUESTION_OPEN') return;

    if (this.boothTellActive) {
      this.clearBoothCheatTell();
      this.audio.playBoothArrestSiren();
      this.triggerApplauseSign(2.4);
      this.boothArrestsInMatch += 1;
      const hasSignet = this.campaign
        .getState()
        .equippedRelics.some((r) => r.relicId === 'relic_subpoena_wax_signet');
      const bust = this.cpuHeelDirector.recordBoothBust({
        turnNumber: this.turnNumber,
        hasSubpoenaSignet: hasSignet,
      });
      this.cpuTiltTurnsRemaining = bust.tiltTurns;
      let toastMsg: string;
      if (this.isQuickPlay) {
        const quickBonus = bust.signetBoostedBountyCash;
        this.playerMatchScore += quickBonus;
        toastMsg = bust.lockoutBanner
          ? `${bust.lockoutBanner} +$${quickBonus} MATCH BONUS!`
          : `BOOTH FEED INTERCEPTED! +$${quickBonus} MATCH BONUS!`;
      } else {
        // `recordLiveBoothArrest` credits Clean Purse directly — do NOT also add to `playerMatchScore`!
        const res = this.campaign.recordLiveBoothArrest(this.activeBlueprint.rivalId);
        this.earnedTrophiesInMatch.add('trophy_s1_08');
        toastMsg = bust.lockoutBanner
          ? `${bust.lockoutBanner} +$${res.cleanBountyCash} CLEAN PURSE BANKED!`
          : `BOOTH FEED INTERCEPTED! +$${res.cleanBountyCash} CLEAN PURSE BANKED!`;
      }
      this.announcer.onBoothRiggingBusted({
        rivalId: this.activeBlueprint.rivalId,
      });
      void this.audio.voices.playPoolVoice('POOL_BOOTH_BUSTED');
      this.pipMonitor.showReaction(bust.reactionPip);
      this.ui.setRivalEmotion(bust.emotion);
      this.syncTopBroadcastBug(bust.emotion);
      this.ui.showLiveToast(toastMsg, 'emerald', 2800);
    } else {
      this.audio.playKnifeSwitch();
      this.ui.showLiveToast(
        'NO CHEAT ACTIVE — Press ONLY when Rival flashes LIVE TELL (+$150–$300 Clean Purse)!',
        'brass',
        2600,
      );
    }
  }

  private handleCensorPaddleHold(held: boolean): void {
    void this.unlockAudioAndSyncHub();
    this.censorHeld = held;
    if (!held) {
      this.audio.setCensorMicHold(false, this.censorCharge01);
    }
  }

  private resolveTurnDifficultyPlan(
    tile: BoardTileNodeV7,
    _turn: number,
  ): {
    readonly minDifficulty: DifficultyTierV7;
    readonly maxDifficulty: DifficultyTierV7;
    readonly preferredDifficulties?: readonly DifficultyTierV7[];
    readonly difficultyWeights: Partial<Record<DifficultyTierV7, number>>;
  } {
    const diffMode = this.campaign.getState().settings.difficultyMode ?? 'PRIMETIME_NORMAL';
    const nominalChips =
      tile.nominalBaseChips ??
      (this.isAct3Showdown &&
      tile.tvTwist !== 'BLIND_CATEGORY' &&
      tile.tvTwist !== 'LOCKED_VAULT'
        ? Math.round((tile.baseChips / 1.5) / 50) * 50
        : tile.baseChips);
    const isHighStakesTile =
      tile.tvTwist === 'LOCKED_VAULT' ||
      tile.tvTwist === 'BLIND_CATEGORY' ||
      tile.tierY >= 0.3 ||
      nominalChips >= 400;
    const isCampaign = !this.isQuickPlay && !this.isDailyBroadcast && !this.activeCouchDirector;

    return resolveEpisodeDifficultyPlanV11({
      episodeNumber: this.activeBlueprint.episodeNumber,
      isCampaign,
      nominalChips,
      isHighStakesTile,
      isVaultDrop: this.activeBlueprint.isVaultDrop,
      difficultyMode: diffMode,
      lastAnswerMissed: this.lastAnswerMissedInMatch,
    });
  }

  // --------------------------------------------------------------------------
  // 2 Classic Studio Lifelines (✂️ 50/50 Cut & 📊 Studio Audience Poll)
  // --------------------------------------------------------------------------

  private isAnswerLockingIn = false;
  private lastAnswerMissedInMatch = false;
  private qaCardStyleOverride: NonNullable<ClueRecordV7['cardStyle']> | null = null;
  private prunedChoiceIndicesInTurn: number[] = [];
  private maxStreakInMatch = 0;
  private crackedVaultOrSafeInMatch = false;
  private bigWheelHighRollInMatch = false;
  private dodgedGremlinInMatch = false;
  private wonClutchTurn10InMatch = false;
  private usedLifelineInMatch = false;

  private activeCardStyleInTurn: NonNullable<ClueRecordV7['cardStyle']> | undefined = undefined;

  private handleUseFiftyFiftyLifeline(): void {
    const couchCanFifty = this.activeCouchDirector
      ? this.activeCouchDirector.canUseFiftyFifty()
      : this.fiftyFiftyAvailableInMatch;
    if (
      this.phase !== 'QUESTION_OPEN' ||
      this.isAnswerLockingIn ||
      (!this.activeNoTimerInTurn && this.remainingClueSec <= 0.25) ||
      !couchCanFifty ||
      !this.activeClue ||
      isTwoPaddleCardStyleV7(this.activeCardStyleInTurn)
    ) {
      return;
    }
    if (this.activeCouchDirector) {
      this.activeCouchDirector.consumeFiftyFifty();
    } else {
      this.fiftyFiftyAvailableInMatch = false;
    }
    this.usedLifelineInMatch = true;
    this.activeTurnLifelineUsed = 'FIFTY_FIFTY';
    this.syncCurrentQuestionLifelines();
    this.audio.playLifelineCue('FIFTY_FIFTY');
    void this.audio.voices.playPoolVoice('POOL_LIFELINE_5050');

    const pruned = this.activeContraption?.applyFiftyFiftyPrune?.() ?? [];
    if (pruned.length > 0) {
      for (const pIdx of pruned) {
        if (!this.prunedChoiceIndicesInTurn.includes(pIdx)) {
          this.prunedChoiceIndicesInTurn.push(pIdx);
        }
      }
    } else {
      // Defensive DOM fallback if a custom choice view hasn't pruned 2 wrong buttons yet
      const clue = this.activeClue;
      const mount = this.ui.getToyMountElement();
      const wrongBtns = Array.from(
        mount.querySelectorAll<HTMLButtonElement>('button[data-choice-idx]'),
      ).filter((b) => Number(b.dataset.choiceIdx) !== clue.answerIdx && !b.disabled);
      for (const btn of wrongBtns.slice(0, 2)) {
        btn.disabled = true;
        btn.style.opacity = '0.38';
        const cIdx = Number(btn.dataset.choiceIdx);
        if (!Number.isNaN(cIdx) && !this.prunedChoiceIndicesInTurn.includes(cIdx)) {
          this.prunedChoiceIndicesInTurn.push(cIdx);
        }
      }
    }
    this.ui.showLiveToast('50/50 STUDIO CUT — 2 WRONG OPTIONS CLEARED!', 'emerald', 1900);
  }

  private handleUseAudiencePollLifeline(): void {
    const couchCanPoll = this.activeCouchDirector
      ? this.activeCouchDirector.canUseAudiencePoll()
      : this.audiencePollAvailableInMatch;
    if (
      this.phase !== 'QUESTION_OPEN' ||
      this.isAnswerLockingIn ||
      (!this.activeNoTimerInTurn && this.remainingClueSec <= 0.25) ||
      !couchCanPoll ||
      !this.activeClue
    ) {
      return;
    }
    if (this.activeCouchDirector) {
      this.activeCouchDirector.consumeAudiencePoll();
    } else {
      this.audiencePollAvailableInMatch = false;
    }
    this.usedLifelineInMatch = true;
    this.activeTurnLifelineUsed = 'AUDIENCE_POLL';
    this.syncCurrentQuestionLifelines();
    this.audio.playLifelineCue('AUDIENCE_POLL');
    void this.audio.voices.playPoolVoice('POOL_LIFELINE_POLL');

    const clue = this.activeClue;
    const pcts = this.computeStudioAudiencePollPercentages(clue);
    this.activeContraption?.showAudiencePollOverlay?.(pcts);

    const hasOnPadPercentBars =
      this.activeToyId === 'TOY_01_KNIFE_SWITCH' ||
      this.activeToyId === 'TOY_02_CONFIDENCE_PNEUMATIC' ||
      this.activeToyId === 'TOY_06_FUSE_WIRE_SNIPPER' ||
      this.activeToyId === 'TOY_14_FOUR_SHUTTER_REEL';
    if (!hasOnPadPercentBars) {
      const summary = `STUDIO AUDIENCE (${pcts[clue.answerIdx]}%): Lean toward “${clue.choices[clue.answerIdx].slice(0, 24)}”`;
      this.ui.setQuestionPollSummary(summary);
    }
  }

  private syncCurrentQuestionLifelines(): void {
    const allowFifty = !isTwoPaddleCardStyleV7(this.activeCardStyleInTurn);
    const fiftyAvail =
      allowFifty &&
      (this.activeCouchDirector
        ? this.activeCouchDirector.canUseFiftyFifty()
        : this.fiftyFiftyAvailableInMatch);
    const pollAvail = this.activeCouchDirector
      ? this.activeCouchDirector.canUseAudiencePoll()
      : this.audiencePollAvailableInMatch;
    const swapAvail = !this.isFinalWagerPhase && this.freeSwapAvailableInMatch;
    this.ui.syncLifelineButtons(fiftyAvail, pollAvail, swapAvail);
  }

  private formatShowcaseDisplayClue(clue: ClueRecordV7, toyId: ToyIdV7): ClueRecordV7 {
    if (toyId === 'TOY_07_MAIL_SORTER' && clue.sorter) {
      return {
        ...clue,
        stem: `Studio Mailroom Sort — Route each slip into “${clue.sorter.chuteALabel}” or “${clue.sorter.chuteBLabel}.”`,
      };
    }
    if (toyId === 'TOY_08_CHRONOLOGY_RAIL' && clue.chronology) {
      return {
        ...clue,
        stem: `Time-Line Showcase — Place these ${clue.chronology.events.length} milestones in order from earliest to latest.`,
      };
    }
    if (toyId === 'TOY_14_FOUR_SHUTTER_REEL') {
      return {
        ...clue,
        stem: 'Progressive Shutter Wall — Solve in fewer clues for up to 2.0× cash!',
      };
    }
    if (toyId === 'TOY_09_SWITCHBOARD_PATCHBAY') {
      const cleaned = clue.patchbay
        ? clue.stem.replace(/\s*[—–-]\s*which fourth\b[^?]*\?\s*$/i, '!').trim()
        : '';
      return {
        ...clue,
        stem:
          cleaned ||
          'Studio Control Patchbay — Match each Left Line to its rightful Studio Jack!',
      };
    }
    if (toyId === 'TOY_04_BALANCE_SCALE' && !clue.balance) {
      return {
        ...clue,
        stem: `${clue.stem.trim()} Pair the True Answer (60 G) + Counterweight (40 G) to balance 100 G!`,
      };
    }
    if (toyId === 'TOY_12_CONSPIRACY_LASSO' && !clue.lasso) {
      return {
        ...clue,
        stem: 'Studio Corkboard — Pin red yarn across the 3 connected Studio Cards!',
      };
    }
    return clue;
  }

  private mountTurnContraption(
    toyMountEl: HTMLElement,
    clue: ClueRecordV7,
    toyId: ToyIdV7,
    ctx: Parameters<typeof mountTactileContraptionV7>[3],
  ): MountedTactileContraptionV7 {
    return toyId === 'TOY_14_FOUR_SHUTTER_REEL'
      ? mountFourShutterLadderDeluxeV8(
          toyMountEl,
          clue,
          (res) => void this.resolvePlayerTurn(res),
          ctx,
        )
      : mountTactileContraptionV7(
          toyMountEl,
          clue,
          toyId,
          ctx,
          (res) => void this.resolvePlayerTurn(res),
        );
  }

  private async runBargainCurtainFlow(
    opts: Omit<
      Parameters<typeof runCurtainCallBargainShowpieceV8>[1],
      'onBellSfx' | 'onBuySfx' | 'onNoSaleSfx'
    >,
  ) {
    this.instantBargainOfferedInMatch = true;
    this.ui.clearTransientPreBargainToast();
    this.announcer.dismissImmediate();
    this.pipMonitor.hide();
    void this.audio.voices.playPoolVoice('POOL_BARGAIN_OPEN');
    this.engine.setStudioCameraZone('RIGHT_SHOWCASE');
    this.engine.setActiveWingOverlayMode('BARGAIN');
    this.stageWorld?.resetRightCurtain?.();
    const res = await runCurtainCallBargainShowpieceV8(this.uiRoot, {
      ...opts,
      onBellSfx: () => {
        this.audio.showpieceFoley.playCurtainCallBargainBell();
        this.stageWorld?.triggerRightCurtainReveal?.({
          chosenBay: 1,
          peekMs: 350,
          durationMs: 1400,
          skip: Boolean(opts.reducedMotion),
        });
      },
      onBuySfx: () => {
        this.stageWorld?.skipRightCurtainReveal?.();
        this.audio.showpieceFoley.playBargainSoldKaChing();
        void this.audio.voices.playPoolVoice('POOL_BARGAIN_SOLD');
      },
      onNoSaleSfx: () => {
        this.stageWorld?.skipRightCurtainReveal?.();
        this.audio.showpieceFoley.playBargainNoSalePass();
        void this.audio.voices.playPoolVoice('POOL_BARGAIN_NOSALE');
      },
    });
    this.stageWorld?.resetRightCurtain?.();
    this.engine.setActiveWingOverlayMode('NONE');
    this.engine.setStudioCameraZone('CENTER_TOTE');
    return res;
  }

  private handleUseFreeSwapLifeline(): void {
    if (
      this.phase !== 'QUESTION_OPEN' ||
      this.isFinalWagerPhase ||
      this.isAnswerLockingIn ||
      (!this.activeNoTimerInTurn && this.remainingClueSec <= 0.25) ||
      !this.freeSwapAvailableInMatch ||
      !this.activeClue ||
      this.activeTileIndex === null
    ) {
      return;
    }
    const tile = this.board.getTile(this.activeTileIndex);
    if (!tile) return;

    this.freeSwapAvailableInMatch = false;
    this.usedLifelineInMatch = true;
    this.activeTurnLifelineUsed = 'FREE_SWAP';
    this.audio.playLifelineCue('FREE_SWAP');
    void this.audio.voices.playPoolVoice('POOL_LIFELINE_SWAP');

    const save = this.campaign.getState();
    const diffPlan = this.resolveTurnDifficultyPlan(tile, this.turnNumber);
    const swapDraw = this.corpus.drawClueForTurn({
      category: tile.category,
      minDifficulty: diffPlan.minDifficulty,
      maxDifficulty: diffPlan.maxDifficulty,
      preferredDifficulties: diffPlan.preferredDifficulties,
      difficultyWeights: diffPlan.difficultyWeights,
      preferredToyId: this.activeToyId,
      forceClassicFourChoice: this.activeToyId === 'TOY_01_KNIFE_SWITCH',
      excludeTwoPaddle: this.activeToyId === 'TOY_01_KNIFE_SWITCH',
      forceShowcaseBonus: this.activeToyId !== 'TOY_01_KNIFE_SWITCH',
      isBlitz: this.isBlitzPhase,
      vibePackId: this.isDailyBroadcast ? undefined : this.activeBoothConfig?.vibePackId,
      vetoedCategories: this.isDailyBroadcast
        ? undefined
        : this.activeBoothConfig?.vetoedCategories,
      skillDial: this.activeCouchDirector?.getActiveSkillDial(),
      matchRetryNonce: this.activeMatchRetryNonce,
      recentEntities: [...save.recentEntityKeys, ...this.seenEntitiesInMatch],
    });

    this.activeClue = swapDraw.clue;
    this.activeToyId = swapDraw.selectedToy;
    this.activeCardStyleInTurn = swapDraw.selectedCardStyle ?? swapDraw.clue.cardStyle;
    this.seenEntitiesInMatch.push(swapDraw.clue.canonicalEntityKey);
    this.prunedChoiceIndicesInTurn = [];

    // Reset clock generously on the freshly swapped question!
    const isShowcaseSelected = swapDraw.selectedToy !== 'TOY_01_KNIFE_SWITCH';
    const configuredSec = resolveQuestionTimerSecondsV8(save.settings.questionTimerMode, {
      isBlitzPhase: this.isBlitzPhase,
    });
    if (configuredSec === null) {
      this.activeNoTimerInTurn = true;
      this.remainingClueSec = Number.POSITIVE_INFINITY;
    } else {
      this.activeNoTimerInTurn = false;
      const bonusShowcase = isShowcaseSelected && configuredSec === 30 ? 36 : configuredSec;
      this.remainingClueSec = bonusShowcase;
    }
    this.lastTickedWholeSec = 99;
    this.clueOpenedAtMs = performance.now();

    const displayClue = this.formatShowcaseDisplayClue(swapDraw.clue, swapDraw.selectedToy);

    this.disposeActiveContraption();
    const allowFiftyFiftyOnCard = !isTwoPaddleCardStyleV7(this.activeCardStyleInTurn);
    const couchCanFiftySwap = this.activeCouchDirector
      ? this.activeCouchDirector.canUseFiftyFifty()
      : this.fiftyFiftyAvailableInMatch;
    const couchCanPollSwap = this.activeCouchDirector
      ? this.activeCouchDirector.canUseAudiencePoll()
      : this.audiencePollAvailableInMatch;
    const swapSelfOwner: ChainOwnerV13 =
      this.activeCouchDirector?.activePodium === 1 ? 'RIVAL' : 'PLAYER';
    const swapOppOwner: ChainOwnerV13 = swapSelfOwner === 'PLAYER' ? 'RIVAL' : 'PLAYER';
    const swapSelfChain = this.board.getScrabbleChainEval(this.activeTileIndex, swapSelfOwner);
    const swapOppChain = this.board.getScrabbleChainEval(this.activeTileIndex, swapOppOwner);
    const swapStakes = this.buildQuestionChainStakesV13({
      selfChain: swapSelfChain,
      oppChain: swapOppChain,
      tileCash: tile.baseChips,
      livePotCash: this.reboundPot.getPotCash(),
      isCouchMode: Boolean(this.activeCouchDirector),
    });

    const toyMountEl = this.ui.openQuestionChassis({
      clue: displayClue,
      baseChips: tile.baseChips,
      liveMultPreview: Math.max(1.0, swapSelfChain.multiplier),
      countdownSeconds: Number.isFinite(this.remainingClueSec) ? this.remainingClueSec : 30,
      totalCountdownSeconds: Number.isFinite(this.remainingClueSec) ? this.remainingClueSec : 30,
      noTimerMode: this.activeNoTimerInTurn,
      isWheelhouse: tile.isWheelhouse,
      hasAmberTruce: tile.hasAmberTruce,
      tvTwist: tile.tvTwist ?? 'NONE',
      isShowcaseFormat: isShowcaseSelected,
      showcaseFormatName: isShowcaseSelected
        ? TOY_CONTRAPTION_META_V7[swapDraw.selectedToy]?.name
        : undefined,
      chainStakesStrip: swapStakes.strip,
      chainStakesTone: swapStakes.tone,
      fiftyFiftyAvailable: couchCanFiftySwap && allowFiftyFiftyOnCard,
      audiencePollAvailable: couchCanPollSwap,
      freeSwapAvailable: false,
      onUseFiftyFifty: allowFiftyFiftyOnCard ? () => this.handleUseFiftyFiftyLifeline() : undefined,
      onUseAudiencePoll: () => this.handleUseAudiencePollLifeline(),
      onUseFreeSwap: () => this.handleUseFreeSwapLifeline(),
      plainMicroTip: getQuestionPlainMicroTipV8(swapDraw.selectedToy, this.activeCardStyleInTurn),
      onOpenQuestionCoach: () => {
        void this.handleOpenQuestionCoachOnDemand();
      },
      isAct3Showdown: this.isAct3Showdown,
      hostIntroLine: 'Fresh cue card dealt from Control Booth A—take your shot!',
      hostMood: 'WINK',
    });

    const stageSpec = STAGE_WORLD_SPECS_V7[this.activeBlueprint.stageId];
    const contraptionCtx = {
      pruneActive: false,
      canaryTickIdx: null,
      uvLoupeActive: false,
      hasPatentCyanotypeTube: false,
      equippedRelicIds: this.isDailyBroadcast ? [] : save.equippedRelics.map((r) => r.relicId),
      dayJob: this.isDailyBroadcast ? null : (save.waiver?.dayJob ?? null),
      cardStyle: this.activeCardStyleInTurn,
      isClutchMoment: this.activeClutchMomentInTurn,
      turboMode: this.turboModeEnabled,
      reducedMotion: save.settings.reducedMotion,
      highContrastBadges: save.settings.highContrastBadges,
      brassAccentHex: stageSpec.trimAccentHex,
      onTactileSfx: (ev: TactileSfxEventV7) => this.playContraptionSfx(ev),
      onLockInStart: (clutch: boolean) => {
        this.isAnswerLockingIn = true;
        this.ui.syncLifelineButtons(false, false, false);
        this.playAnswerLockInAudio(clutch);
      },
      onRevealFlash: (isCorrect: boolean) => {
        this.playedRevealOnPadThisTurn = true;
        this.audio.playAnswerReveal(isCorrect, false);
      },
    };
    this.activeContraption = this.mountTurnContraption(
      toyMountEl,
      swapDraw.clue,
      swapDraw.selectedToy,
      contraptionCtx,
    );
    this.ui.showLiveToast('FREE SWAP USED — FRESH STUDIO QUESTION DEALT!', 'emerald', 2000);
  }

  private buildQuestionCoachOpts(reducedMotion: boolean) {
    return {
      reducedMotion,
      onPauseClock: () => {
        this.coachModalOpen = true;
      },
      onResumeClock: () => {
        this.coachModalOpen = false;
        const resumeMs = performance.now();
        this.clueOpenedAtMs = resumeMs;
        this.lastCanvasTileTapMs = resumeMs;
        this.lastQuestionPointerDownMs = -9999;
        this.ui.rearmQuestionInputWindow(320);
        this.activeContraption?.rearmInputWindow?.(320);
      },
      onTapSfx: () => this.audio.playUiTap(),
      onMuteAutoTipsChange: (muted: boolean) => {
        this.campaign.updateSettings({ muteAutoQuestionTips: muted });
      },
    };
  }

  private async maybeShowFirstTimeQuestionCoach(
    toyId: ToyIdV7,
    cardStyle?: NonNullable<ClueRecordV7['cardStyle']>,
  ): Promise<void> {
    if (this.inQaQueryPreviewMode || toyId === 'TOY_01_KNIFE_SWITCH') return;
    const save = this.campaign.getState();
    const guideKey = resolveQuestionGuideKeyV8(toyId, cardStyle);
    await maybeOpenFirstTimeCoachV8(this.uiRoot, guideKey, {
      muteGlobalSetting: Boolean(save.settings.muteAutoQuestionTips),
      ...this.buildQuestionCoachOpts(save.settings.reducedMotion),
    });
  }

  private async handleOpenQuestionCoachOnDemand(): Promise<void> {
    const save = this.campaign.getState();
    const guideKey = resolveQuestionGuideKeyV8(this.activeToyId, this.activeCardStyleInTurn);
    this.audio.playUiTap();
    await openStudioCoachOnDemandV8(
      this.uiRoot,
      guideKey,
      this.buildQuestionCoachOpts(save.settings.reducedMotion),
    );
  }

  private openCareerStatsDashboard(): void {
    const save = this.campaign.getState();
    const dailySave = getDailyBroadcastSaveV7();
    const rawLedger = loadCareerStatsLedgerV8(save, dailySave);
    const totalPurse =
      Math.max(0, Math.floor(save.cleanPurseCash ?? 0)) +
      Math.max(0, Math.floor(save.contrabandTrunkCash ?? 0));
    const ledger =
      rawLedger.totalMatchesPlayed === 0 && (save.episodesPlayed > 0 || save.episodesWon > 0)
        ? {
            ...rawLedger,
            totalMatchesPlayed: Math.max(save.episodesPlayed, save.episodesWon),
            totalMatchesWon: save.episodesWon,
            lifetimeCashEarned: Math.max(rawLedger.lifetimeCashEarned, totalPurse),
            bestAnswerStreakEver: Math.max(
              rawLedger.bestAnswerStreakEver,
              save.returningChampStreak ?? 0,
            ),
            bestMatchWinStreakEver: Math.max(
              rawLedger.bestMatchWinStreakEver,
              save.returningChampStreak ?? 0,
            ),
          }
        : rawLedger;
    openCareerStatsDashboardModalV8(this.uiRoot, {
      ledger,
      dailyStreak: dailySave.currentStreak,
      bestDailyStreak: dailySave.bestStreak,
      onPracticeCategory: () => {
        void this.handleQuickPlayLaunch();
      },
      onLaunchBoardMode: (mode) => {
        void this.handleQuickPlayLaunch({ preferredModeV9: mode });
      },
    });
  }

  private openDailyBroadcastTapeVault(): void {
    const dailySave = getDailyBroadcastSaveV7();
    const entries = buildDailyArchiveCatalogV8(14);
    openBroadcastTapeVaultDrawerV8(this.uiRoot, {
      entries,
      currentStreak: dailySave.currentStreak,
      bestStreak: dailySave.bestStreak,
      onPlayDateIso: (dateIso) => {
        void this.startDailyBroadcastMatch(dateIso);
      },
    });
  }

  private async shareOrDownloadWalnutTvCard(): Promise<void> {
    const dailyBp = this.activeDailyBlueprint ?? getTodayBroadcastBlueprintV7();
    const dailySave = getDailyBroadcastSaveV7(dailyBp.dateIso);
    const todayRes = dailySave.todayResult;
    const pCash = todayRes?.playerCash ?? this.playerMatchScore;
    const rCash = todayRes?.rivalCash ?? this.rivalMatchScore;
    const won = todayRes ? todayRes.won : pCash >= rCash;
    const rivalName =
      CAST_PROFILES_V7[dailyBp.rivalId]?.name ??
      CAST_PROFILES_V7[this.activeBlueprint.rivalId]?.name ??
      'Studio Champion';
    const stageTitle = STAGE_WORLD_SPECS_V7[dailyBp.stageId].name;
    const boardModeTitle =
      BOARD_MODE_RULE_BANNERS_V9[dailyBp.boardPlayModeV9]?.modeTitle ??
      BOARD_MODE_RULE_BANNERS_V7[dailyBp.boardPlayMode].modeTitle;
    const percentile = computeDailyPercentileRankV8({
      dailyNumber: dailyBp.dailyNumber,
      playerCash: pCash,
      rivalCash: rCash,
      won,
    });
    const tokens =
      todayRes?.tileHistory && todayRes.tileHistory.length > 0
        ? todayRes.tileHistory
        : this.dailyTileHistory.length > 0
          ? this.dailyTileHistory
          : (['WIN', 'SECRET_WIN', 'VAULT_WIN', 'MYSTERY_WIN', 'SHOWCASE_WIN'] as const);
    const canvas = renderWalnutConsoleTvShareCanvasV8({
      episodeNumber: dailyBp.dailyNumber,
      dateLabel: dailyBp.displayDateShort,
      playerCash: pCash,
      rivalCash: rCash,
      rivalName,
      stageTitle,
      boardModeTitle,
      won,
      streakCount: dailySave.currentStreak,
      isArchiveTape: this.isArchiveDailyReplay,
      percentile,
      tileEmojisOrTokens: tokens,
    });
    const shareText =
      todayRes?.shareText ??
      formatDailyBroadcastEmojiShareCardV7({
        episodeNumber: dailyBp.dailyNumber,
        dateIso: dailyBp.dateIso,
        playerCash: pCash,
        rivalCash: rCash,
        won,
        currentStreak: dailySave.currentStreak,
        tileHistory: [...tokens],
      });
    const outcome = await shareWalnutTvCardImageV8(
      canvas,
      shareText,
      `worlds-smartest-daily-${dailyBp.dailyNumber}.png`,
    );
    if (outcome === 'DOWNLOADED_PNG' || outcome === 'WEB_SHARED') {
      this.ui.showLiveToast('1080×1080 WALNUT CONSOLE TV CARD SAVED!', 'emerald', 2400);
    }
  }

  private async playBroadcastEndCreditsNow(endingIdOverride?: string): Promise<void> {
    const save = this.campaign.getState();
    const dailySave = getDailyBroadcastSaveV7();
    const ledger = loadCareerStatsLedgerV8(save, dailySave);
    const lastMatch =
      ledger.recentMatches.length > 0
        ? ledger.recentMatches[ledger.recentMatches.length - 1]
        : null;
    const rivalProf =
      CAST_PROFILES_V7[this.activeBlueprint.rivalId] ?? CAST_PROFILES_V7.CARMEN_DELGADO;

    const inLiveOrRecentMatch = this.cluesAnsweredInMatch > 0 || this.playerMatchScore > 0;
    const resolvedPlayerCash = inLiveOrRecentMatch
      ? this.playerMatchScore
      : (lastMatch?.playerCash ??
        Math.max(0, (save.cleanPurseCash ?? 0) + (save.contrabandTrunkCash ?? 0)));
    const resolvedRivalCash = inLiveOrRecentMatch
      ? this.rivalMatchScore
      : (lastMatch?.rivalCash ?? 0);
    const resolvedAccPct = inLiveOrRecentMatch
      ? Math.round((this.correctCountInMatch / Math.max(1, this.cluesAnsweredInMatch)) * 100)
      : lastMatch && lastMatch.cluesAnswered > 0
        ? Math.round((lastMatch.cluesCorrect / lastMatch.cluesAnswered) * 100)
        : ledger.totalCluesAnswered > 0
          ? Math.round((ledger.totalCluesCorrect / ledger.totalCluesAnswered) * 100)
          : save.episodesPlayed > 0
            ? Math.round((save.episodesWon / save.episodesPlayed) * 100)
            : 100;
    const resolvedStreak = inLiveOrRecentMatch
      ? Math.max(1, this.maxStreakInMatch, this.currentStreak)
      : Math.max(
          1,
          lastMatch?.bestMatchStreak ?? ledger.bestAnswerStreakEver,
          save.returningChampStreak ?? 0,
        );
    const resolvedDidWin = inLiveOrRecentMatch
      ? this.playerMatchScore >= this.rivalMatchScore
      : (lastMatch?.won ?? (save.episodesWon > 0 || resolvedPlayerCash >= resolvedRivalCash));

    await play1966EndCreditsV8(this.uiRoot, {
      didWin: resolvedDidWin,
      modeLabel: inLiveOrRecentMatch
        ? this.isDailyBroadcast
          ? `DAILY 1966 BROADCAST #${this.activeDailyBlueprint?.dailyNumber ?? 1}`
          : this.isQuickPlay
            ? 'STUDIO 6A QUICK SHOW'
            : `PRIME-TIME CAMPAIGN · ${this.activeBlueprint.code}`
        : `CAREER BROADCAST · ${save.episodesWon} WINS`,
      playerName: this.activeCouchDirector
        ? this.activeCouchDirector.spec.podium1.name
        : resolveContestantProfileV12().displayName,
      playerCash: resolvedPlayerCash,
      rivalName: inLiveOrRecentMatch
        ? (this.activeCouchDirector ? this.activeCouchDirector.spec.podium2.name : rivalProf.name)
        : (lastMatch?.rivalName ?? rivalProf.name),
      rivalCash: resolvedRivalCash,
      rivalCastId: this.activeBlueprint.rivalId,
      bestStreakInMatch: resolvedStreak,
      accuracyPct: resolvedAccPct,
      endingId: endingIdOverride,
      reducedMotion: save.settings.reducedMotion,
      onPlayCreditsTheme: () => this.audio.playEndCreditsTheme(),
      onPlaySignoffVoice: () => {
        void this.audio.voices.playPoolVoice('POOL_CREDITS_SIGNOFF');
      },
    });
  }

  private async playGremlinCartoonShowpiece(opts: {
    readonly isPlayerVictim: boolean;
    readonly victimName: string;
    readonly scoreBefore: number;
    readonly cashLost: number;
    readonly skitIdOverride?: GremlinSkitIdV8;
    readonly previewOnly?: boolean;
  }): Promise<void> {
    const skitId: GremlinSkitIdV8 =
      opts.skitIdOverride && ALL_GREMLIN_SKIT_IDS_V8.includes(opts.skitIdOverride)
        ? opts.skitIdOverride
        : ALL_GREMLIN_SKIT_IDS_V8[this.gremlinSkitCursor % ALL_GREMLIN_SKIT_IDS_V8.length];
    if (!opts.previewOnly) {
      this.gremlinSkitCursor += 1;
    }
    const newCount = opts.previewOnly
      ? 1
      : opts.isPlayerVictim
        ? ++this.gremlinHitCountPlayerInMatch
        : ++this.gremlinHitCountRivalInMatch;
    const save = this.campaign.getState();
    this.board.triggerGremlinBoardPopup(skitId, save.settings.reducedMotion);
    this.audio.showpieceFoley.playGremlinSkitChoreography(skitId, save.settings.reducedMotion);
    await playGremlinCartoonSkitV8(this.uiRoot, {
      skitId,
      victimName: opts.victimName,
      isPlayerVictim: opts.isPlayerVictim,
      scoreBefore: opts.scoreBefore,
      cashLost: Math.abs(opts.cashLost),
      newGremlinCount: newCount,
      reducedMotion: save.settings.reducedMotion,
      onPlayFoghorn: () => this.audio.showpieceFoley.playGremlinBrassFoghornCut(),
      onPlayBoing: () => this.audio.showpieceFoley.playPodiumGremlinBoing(newCount),
      onPlayVoiceSting: (sId) => {
        void this.audio.voices.playGremlinSkitVoice(sId);
      },
    });
    this.audio.showpieceFoley.stopActiveSkit(0.04);
    this.audio.voices.stopCurrentVoice(0.04);
  }

  private async openCouchPartyFlow(
    initialSpec?: CouchShowdownLaunchSpecV8 | CouchShowdownLaunchSpecV9,
  ): Promise<void> {
    const save = this.campaign.getState();
    this.titleHub.hideAll();
    this.ui.hideTitleHub();
    const chosenSpec =
      initialSpec ??
      (await openCouchPartySetupSheetV8(this.uiRoot, {
        reducedMotion: save.settings.reducedMotion,
        onTapSfx: () => this.audio.playUiTap(),
        onDiceSfx: () => this.audio.playSplitFlapTick(),
        onLaunchSfx: () => this.audio.playTitleShowtimeFanfare(),
        onVoiceCue: (cueId) => {
          void this.audio.voices.playCue(cueId);
        },
      }));
    if (!chosenSpec) {
      if (this.phase === 'HUB') this.refreshTitleHubView(false);
      return;
    }
    if (chosenSpec.questionTimerMode !== undefined) {
      const updated = this.campaign.updateSettings({
        questionTimerMode: chosenSpec.questionTimerMode,
      });
      this.applyBroadcastSettings(updated);
    }
    this.activeCouchDirector = new CouchPartyMatchDirectorV8(chosenSpec);
    this.activeSweepsMatchContext = null;
    this.activeAntiWallMercy = null;
    this.activeMatchRetryNonce = 0;
    this.activeBoothConfig = (chosenSpec as CouchShowdownLaunchSpecV9).boothConfig ?? null;
    this.isArchiveDailyReplay = false;
    const seed = this.generateFreshMatchSeed(chosenSpec.totalTurns * 43);
    const chosenModeV9 = chosenSpec.boardPlayMode as BoardPlayModeV9 | undefined;
    const preferredV7: BoardPlayModeV7 | undefined =
      chosenModeV9 && !isR7BoardPlayModeV9(chosenModeV9) ? chosenModeV9 : undefined;
    const baseCombo = drawCombinatorialBoardComboV7({
      episodeNumber: 2,
      fallbackBoardId: 'BOARD_02_JUBILEE_HEX_BRIDGE',
      recentCombos: [],
      preferredMode: preferredV7,
      seed,
    });
    const combo = {
      ...baseCombo,
      ...(chosenModeV9 ? { boardModeV9: chosenModeV9 } : {}),
    };
    const couchRivalId: RivalIdV7 = ALL_RIVAL_IDS_V7.includes(
      chosenSpec.podium2.avatarId as RivalIdV7,
    )
      ? (chosenSpec.podium2.avatarId as RivalIdV7)
      : 'CARMEN_DELGADO';
    const baseBp = this.buildQuickPlayBlueprint(baseCombo, seed);
    const couchBp: EpisodeBlueprintV7 = {
      ...baseBp,
      code: '2P COUCH',
      title: `${chosenSpec.podium1.name} vs. ${chosenSpec.podium2.name}`,
      stageId: chosenSpec.stageId,
      rivalId: couchRivalId,
    };
    await this.startMatch(couchBp, true, false, combo);
    this.totalTurnsInCurrentMatch = chosenSpec.totalTurns;
    this.syncTopBroadcastBug();
  }

  private computeStudioAudiencePollPercentages(
    clue: ClueRecordV7,
  ): readonly [number, number, number, number] {
    const seed = (clue.qid * 73 + this.turnNumber * 19 + 11) % 9;
    const trueLead =
      clue.difficulty <= 2 ? 66 + seed : clue.difficulty === 3 ? 54 + seed : 45 + seed;
    const runnerUp = Math.min(34, Math.max(12, Math.round((100 - trueLead) * 0.48)));
    const third = Math.max(5, Math.round((100 - trueLead - runnerUp) * 0.56));
    const fourth = Math.max(2, 100 - trueLead - runnerUp - third);

    const raw: [number, number, number, number] = [0, 0, 0, 0];
    raw[clue.answerIdx] = trueLead;
    const trapIdx =
      clue.poisonedFixIdx !== clue.answerIdx
        ? clue.poisonedFixIdx
        : (((clue.answerIdx + 1) % 4) as 0 | 1 | 2 | 3);
    raw[trapIdx] = runnerUp;

    const restIndices = ([0, 1, 2, 3] as const).filter(
      (i) => i !== clue.answerIdx && i !== trapIdx,
    );
    raw[restIndices[0] ?? 0] = third;
    raw[restIndices[1] ?? 1] = fourth;

    // Zero out any choices already eliminated by 50/50 Cut or Fact-Checker so stem & pads match 100%!
    const prunedSet = new Set<number>(this.prunedChoiceIndicesInTurn);
    const activeIndices = ([0, 1, 2, 3] as const).filter((i) => !prunedSet.has(i));
    if (activeIndices.length > 0 && activeIndices.length < 4) {
      const activeSum = activeIndices.reduce<number>((acc, idx) => acc + Math.max(1, raw[idx]), 0);
      const norm: [number, number, number, number] = [0, 0, 0, 0];
      let allocated = 0;
      for (let k = 0; k < activeIndices.length; k++) {
        const idx = activeIndices[k];
        if (k === activeIndices.length - 1) {
          norm[idx] = Math.max(0, 100 - allocated);
        } else {
          const share = Math.round((Math.max(1, raw[idx]) / Math.max(1, activeSum)) * 100);
          norm[idx] = share;
          allocated += share;
        }
      }
      return norm;
    }
    return raw;
  }

  // --------------------------------------------------------------------------
  // Big Wheel & Press-Your-Luck Studio Gremlin Helpers
  // --------------------------------------------------------------------------

  private async applyPlayerBigWheelResult(
    res: BigWheelSpinResultV7,
    screenPt?: { xPx: number; yPx: number },
    carryDoubleToNextTurn = false,
  ): Promise<void> {
    if (res.cashValue >= 500 || res.kind === 'DOUBLE') {
      this.bigWheelHighRollInMatch = true;
    }
    const couchDirector = this.activeCouchDirector;
    const couchPodiumIdx: 0 | 1 = couchDirector ? couchDirector.activePodium : 0;
    const isP2 = Boolean(couchDirector && couchPodiumIdx === 1);

    switch (res.kind) {
      case 'CASH': {
        if (isP2) {
          this.rivalMatchScore = Math.max(0, this.rivalMatchScore + res.cashValue);
        } else {
          this.playerMatchScore = Math.max(0, this.playerMatchScore + res.cashValue);
        }
        couchDirector?.setCash(0, this.playerMatchScore);
        couchDirector?.setCash(1, this.rivalMatchScore);
        this.vfx.burstLivingColorConfetti('MEDIUM', screenPt);
        this.triggerApplauseSign(2.4);
        break;
      }
      case 'DOUBLE': {
        const factor = Math.max(2.0, 1 + res.multBonus);
        if (carryDoubleToNextTurn) {
          if (couchDirector) {
            couchDirector.armNextTile2x(couchPodiumIdx);
          } else {
            this.pendingNextTurnWheelMult = Math.min(4.0, this.pendingNextTurnWheelMult * factor);
          }
          this.ui.showLiveToast('🎡 2× DOUBLE DOLLARS ARMED FOR YOUR NEXT CLUE!', 'emerald', 2200);
        } else {
          this.activeMysteryChipsMult = Math.min(4.0, this.activeMysteryChipsMult * factor);
        }
        this.vfx.burstLivingColorConfetti('MEDIUM', screenPt);
        break;
      }
      case 'STEAL': {
        const amt = Math.max(150, Math.abs(res.cashValue) || 250);
        if (isP2) {
          const swiped = Math.min(this.playerMatchScore, amt);
          this.rivalMatchScore += swiped;
          this.playerMatchScore = Math.max(0, this.playerMatchScore - swiped);
        } else {
          const swiped = Math.min(this.rivalMatchScore, amt);
          this.playerMatchScore += swiped;
          this.rivalMatchScore = Math.max(0, this.rivalMatchScore - swiped);
          this.cpuTiltTurnsRemaining = 2;
        }
        couchDirector?.setCash(0, this.playerMatchScore);
        couchDirector?.setCash(1, this.rivalMatchScore);
        this.vfx.burstLivingColorConfetti('MEDIUM', screenPt);
        break;
      }
      case 'LIFELINE': {
        if (couchDirector) {
          if (couchDirector.fiftyFiftyUsed[couchPodiumIdx]) {
            couchDirector.fiftyFiftyUsed[couchPodiumIdx] = false;
          } else if (couchDirector.audiencePollUsed[couchPodiumIdx]) {
            couchDirector.audiencePollUsed[couchPodiumIdx] = false;
          } else {
            if (isP2) {
              this.rivalMatchScore += 200;
            } else {
              this.playerMatchScore += 200;
            }
            couchDirector.setCash(0, this.playerMatchScore);
            couchDirector.setCash(1, this.rivalMatchScore);
          }
        } else if (!this.fiftyFiftyAvailableInMatch) {
          this.fiftyFiftyAvailableInMatch = true;
        } else if (!this.audiencePollAvailableInMatch) {
          this.audiencePollAvailableInMatch = true;
        } else if (!this.freeSwapAvailableInMatch) {
          this.freeSwapAvailableInMatch = true;
        } else {
          this.playerMatchScore += 200;
        }
        break;
      }
      case 'GREMLIN': {
        const scoreBefore = isP2 ? this.rivalMatchScore : this.playerMatchScore;
        const loss = Math.round((scoreBefore * 0.25) / 25) * 25;
        if (isP2) {
          this.rivalMatchScore = Math.max(0, this.rivalMatchScore - loss);
        } else {
          this.playerMatchScore = Math.max(0, this.playerMatchScore - loss);
        }
        couchDirector?.setCash(0, this.playerMatchScore);
        couchDirector?.setCash(1, this.rivalMatchScore);
        couchDirector?.recordGremlinHit(couchPodiumIdx, 0);
        this.syncTopBroadcastBug();
        await this.playGremlinCartoonShowpiece({
          isPlayerVictim: true,
          victimName: couchDirector ? couchDirector.getActivePlayer().name : 'YOU',
          scoreBefore,
          cashLost: loss,
        });
        break;
      }
    }
    this.syncTopBroadcastBug();
  }

  private async runCpuPassedOrEarnedGremlinSpins(
    spinsCount: number,
    gen: number,
    allowPassBackToPlayer = true,
  ): Promise<void> {
    if (spinsCount <= 0) return;
    const rivalProfile =
      CAST_PROFILES_V7[this.activeBlueprint.rivalId] ?? CAST_PROFILES_V7.CARMEN_DELGADO;
    void this.audio.voices.playPoolVoice('POOL_LIGHT_BOARD', { minCooldownMs: 2500 });
    const cpuRes = await this.twistTheater.playPressYourLuckGremlinBoard({
      spinsEarned: spinsCount,
      playerCash: this.rivalMatchScore,
      rivalCash: this.playerMatchScore,
      rivalName: rivalProfile.name,
      autoCpuMode: true,
      seed: (this.activeMatchSeedOffset + this.turnNumber * 47 + spinsCount) >>> 0,
      onBounceTick: () => this.audio.playSplitFlapTick(),
      onGremlinZonk: () => this.playGremlinZonkSfx(),
    });
    if (this.disposed || gen !== this.matchGenerationId) return;

    if (cpuRes.hitGremlin) {
      // -40% CPU Studio Gremlin blowup!
      const rivalScoreBefore = cpuRes.gremlinScoreBefore ?? this.rivalMatchScore;
      const zapDelta =
        cpuRes.gremlinZapLoss !== undefined
          ? cpuRes.gremlinZapLoss
          : Math.abs(cpuRes.netCashDelta);
      this.rivalMatchScore = Math.max(0, this.rivalMatchScore + cpuRes.netCashDelta);
      this.cpuTiltTurnsRemaining = 2;
      this.cpuStreak = 0;
      this.triggerApplauseSign(2.4);
      this.announcer.onGremlinZonk({
        rivalId: this.activeBlueprint.rivalId,
        rivalName: rivalProfile.name,
        victim: 'RIVAL',
      });
      this.syncTopBroadcastBug('BREAKDOWN');
      this.ui.hideRivalTurnChyron();
      await this.playGremlinCartoonShowpiece({
        isPlayerVictim: false,
        victimName: rivalProfile.name,
        scoreBefore: rivalScoreBefore,
        cashLost: zapDelta,
      });
      if (this.disposed || gen !== this.matchGenerationId) return;
      void this.audio.voices.playPoolVoice('POOL_GREMLIN_GLEE', { minCooldownMs: 3000 });
      this.ui.showLiveToast(
        `⚡ STUDIO GREMLIN ZAPPED ${rivalProfile.name.toUpperCase()} (${zapDelta > 0 ? `-$${zapDelta.toLocaleString()}` : '-40%'})!`,
        'emerald',
        2400,
      );
      return;
    }

    if (cpuRes.netCashDelta !== 0 || cpuRes.rivalCashDelta !== 0) {
      this.rivalMatchScore = Math.max(0, this.rivalMatchScore + cpuRes.netCashDelta);
      if (cpuRes.rivalCashDelta !== 0) {
        this.playerMatchScore = Math.max(0, this.playerMatchScore + cpuRes.rivalCashDelta);
      }
      this.syncTopBroadcastBug();
    }

    // If the CPU passed remaining live spins back to the Player, play them out on the Player!
    if (cpuRes.passedSpinsToRival > 0 && allowPassBackToPlayer) {
      void this.audio.voices.playCue('VO_TWIST_LIGHT_BOARD_PASS');
      this.ui.showLiveToast(
        `⚡ ${rivalProfile.name.toUpperCase()} PASSED ${cpuRes.passedSpinsToRival} LIVE SPIN${cpuRes.passedSpinsToRival > 1 ? 'S' : ''} TO YOU!`,
        'crimson',
        2200,
      );
      const passBackBefore = this.playerMatchScore;
      const passBackRes = await this.twistTheater.playPressYourLuckGremlinBoard({
        spinsEarned: cpuRes.passedSpinsToRival,
        playerCash: this.playerMatchScore,
        rivalCash: this.rivalMatchScore,
        rivalName: rivalProfile.name,
        seed: (this.activeMatchSeedOffset + this.turnNumber * 89 + 19) >>> 0,
        onBounceTick: () => this.audio.playSplitFlapTick(),
        onGremlinZonk: () => this.playGremlinZonkSfx(),
      });
      if (this.disposed || gen !== this.matchGenerationId) return;
      this.playerMatchScore = Math.max(0, this.playerMatchScore + passBackRes.netCashDelta);
      if (passBackRes.rivalCashDelta !== 0) {
        this.rivalMatchScore = Math.max(0, this.rivalMatchScore + passBackRes.rivalCashDelta);
      }
      if (passBackRes.hitGremlin) {
        this.announcer.onGremlinZonk({
          rivalId: this.activeBlueprint.rivalId,
          rivalName: rivalProfile.name,
          victim: 'PLAYER',
        });
        this.syncTopBroadcastBug();
        await this.playGremlinCartoonShowpiece({
          isPlayerVictim: true,
          victimName: 'YOU',
          scoreBefore: passBackRes.gremlinScoreBefore ?? passBackBefore,
          cashLost:
            passBackRes.gremlinZapLoss !== undefined
              ? passBackRes.gremlinZapLoss
              : Math.abs(passBackRes.netCashDelta),
        });
        if (this.disposed || gen !== this.matchGenerationId) return;
      } else if (passBackRes.netCashDelta > 0) {
        this.dodgedGremlinInMatch = true;
      }
      this.syncTopBroadcastBug();
    }
  }

  // --------------------------------------------------------------------------
  // Direct 3D Tile Selection -> Twists -> Question -> High-Contrast Solari -> Rival
  // --------------------------------------------------------------------------

  public async selectBoardTile(
    tileIndex: number,
    preferredToyOverride?: ToyIdV7,
  ): Promise<void> {
    if (this.phase !== 'BOARD_SELECT') return;
    let tile = this.board.getTile(tileIndex);
    if (!tile || (tile.state !== 'OPEN' && tile.state !== 'BLITZ_SURVIVOR')) return;

    const gen = this.matchGenerationId;
    const screenPt = this.getTileScreenCoordinates(tileIndex);

    // 1a. Check 🔒 LOCKED_VAULT padlock before consuming turn!
    if (tile.isVaultLocked && !preferredToyOverride) {
      this.board.triggerLockedVaultFeedback(tileIndex);
      this.audio.playDialDetent();
      this.vfx.spawnFloatingScorePop(
        screenPt.xPx,
        screenPt.yPx,
        '🔒 VAULT LOCKED',
        'WIN ADJACENT TILE OR 2-STREAK',
        'GOLD',
      );
      return;
    }

    // 1b. Check Topology Lock (`PYRAMID_CLIMB`, `KEY_AND_SAFE`, `CENTER_STARBURST`, `ROVING_SPOTLIGHT`)!
    if (tile.isTopologyLocked && !preferredToyOverride) {
      this.board.triggerLockedVaultFeedback(tileIndex);
      this.audio.playDialDetent();
      const topoMsg =
        this.activeUnlockTopology === 'KEY_AND_SAFE'
          ? 'WIN A 🗝️ BRASS KEY SQUARE FIRST!'
          : this.activeUnlockTopology === 'PYRAMID_CLIMB'
            ? 'WIN AN ADJACENT LOWER TIER SQUARE!'
            : this.activeUnlockTopology === 'CENTER_STARBURST'
              ? 'WIN AN ADJACENT CENTER HUB SQUARE!'
              : 'WAIT FOR THE 🔦 ROVING SPOTLIGHT!';
      this.vfx.spawnFloatingScorePop(
        screenPt.xPx,
        screenPt.yPx,
        '🔒 TIER SHUTTERED',
        topoMsg,
        'GOLD',
      );
      return;
    }

    this.phase = 'QUESTION_OPEN';
    this.isAnswerLockingIn = false;
    this.activeTurnLifelineUsed = null;
    this.pipMonitor.hide();
    this.audio.voices.stopCurrentVoice(0.05);
    this.announcer.setPhase('QUESTION_OPEN');
    this.ui.setBoardModeBanner(null);
    this.activeTileIndex = tileIndex;
    const couchArmedMult = this.activeCouchDirector
      ? this.activeCouchDirector.consumeNextTile2xMultiplier()
      : 1;
    this.activeMysteryChipsMult = Math.min(4.0, this.pendingNextTurnWheelMult * couchArmedMult);
    this.pendingNextTurnWheelMult = 1.0;
    this.activeSecretSquareBonusMult = 0;
    this.pendingDiscoveryBannerText = null;
    this.playedRevealOnPadThisTurn = false;
    this.board.setHoveredTile(null);
    this.board.triggerTileDetentPress(tileIndex);
    this.playTileSelectFlipSfx();
    this.focusCameraOnTile(tileIndex, 0.045);
    this.engine.setStageCharacterPoses('POINTING', 'LOCKING', 5.0);

    // 2a. Unseal `$600 · ???` BLIND_CATEGORY or `CAT · $???` MYSTERY_CASH shutter on tap!
    const twists = this.getLiveTwistsEngine();
    const unsealed = twists?.revealBlindOrMysteryTile(
      tileIndex,
      this.board.getTiles() as never,
    );
    if (unsealed?.wasBlindCategory || unsealed?.wasMysteryCash) {
      this.board.triggerTrilonFlip(tileIndex, 0, 0.42);
      this.board.refreshAllTilePlaques();
      tile = this.board.getTile(tileIndex) ?? tile;
      this.announcer.onClassicTvTwist(
        unsealed.wasBlindCategory ? 'BLIND_CATEGORY' : 'MYSTERY_CASH',
        {
          rivalId: this.activeBlueprint.rivalId,
          category: tile.category,
        },
      );
    }

    // 2b. Check ⭐ SECRET_SQUARE (Hidden 1966 Daily Double!)
    const secretReveal = this.board.revealSecretSquare(tileIndex);
    if (secretReveal.wasSecretSquare) {
      this.activeSecretSquareBonusMult = secretReveal.multBonus;
      const maybeSecSfx = (
        this.audio as unknown as { playSecretSquareFanfare?: () => void }
      ).playSecretSquareFanfare;
      if (typeof maybeSecSfx === 'function') {
        maybeSecSfx.call(this.audio);
      } else {
        this.audio.playTrophyUnlockChime();
      }
      void this.audio.voices.playPoolVoice('POOL_SECRET_SQUARE');
      this.triggerApplauseSign(2.4);
      this.engine.triggerStageCelebrationWave(2.2);
      this.engine.setStageCharacterPoses('APPLAUDING', 'CELEBRATING', 2.4);
      this.vfx.burstSpotlightBeams('MEDIUM');
      this.vfx.burstLivingColorConfetti('MEDIUM', screenPt);
      this.vfx.flashStudioAudienceBulbs({ count: 14, durationMs: 900 });
      this.announcer.onSecretSquareDiscovery({
        rivalId: this.activeBlueprint.rivalId,
        category: tile.category,
      });
      if (!preferredToyOverride) {
        await this.twistTheater.flashSecretSquareBanner(secretReveal.headline);
        if (this.disposed || gen !== this.matchGenerationId) return;
      }
    }

    // 3a. Check 🎡 BIG_WHEEL_SPIN (Flickable 20-Wedge 1966 Studio Big Wheel!)
    if (tile.tvTwist === 'BIG_WHEEL_SPIN' && !preferredToyOverride) {
      void this.audio.voices.playPoolVoice('POOL_BIG_WHEEL');
      this.announcer.onBigWheelSpin({
        rivalId: this.activeBlueprint.rivalId,
        category: tile.category,
      });
      const wheelRes = await this.twistTheater.playBigWheelSpin({
        seed: (this.activeMatchSeedOffset + this.turnNumber * 31 + tileIndex) >>> 0,
        onPegTick: (s) => this.playBigWheelPegTickSfx(s),
      });
      if (this.disposed || gen !== this.matchGenerationId) return;
      if (wheelRes.kind === 'GREMLIN') {
        this.announcer.onGremlinZonk({
          rivalId: this.activeBlueprint.rivalId,
          victim: 'PLAYER',
        });
      } else if (wheelRes.kind === 'DOUBLE') {
        void this.audio.voices.playCue('VO_TWIST_BIG_WHEEL_DOUBLE');
        this.announcer.onBigWheelSpin({
          rivalId: this.activeBlueprint.rivalId,
          isJackpot: true,
        });
      } else if (wheelRes.cashValue >= 750) {
        void this.audio.voices.playCue('VO_TWIST_BIG_WHEEL_JACKPOT');
        this.announcer.onBigWheelSpin({
          rivalId: this.activeBlueprint.rivalId,
          isJackpot: true,
        });
      }
      await this.applyPlayerBigWheelResult(wheelRes, screenPt, false);
      if (this.disposed || gen !== this.matchGenerationId) return;
      tile = this.board.getTile(tileIndex) ?? tile;
    }

    // 3b. Check ❓ MYSTERY_CURTAIN (Interactive 3-Door Let's Make a Deal Stage Pick!)
    if (tile.tvTwist === 'MYSTERY_CURTAIN' && !preferredToyOverride) {
      const doorsPreview = this.board.previewMysteryCurtainDoors(tileIndex);
      void this.audio.voices.playPoolVoice('POOL_MYSTERY_CURTAIN');
      this.announcer.onClassicTvTwist('MYSTERY_CURTAIN', {
        rivalId: this.activeBlueprint.rivalId,
        category: tile.category,
      });
      const chosenCurtainNum = await this.twistTheater.playMysteryCurtainDoorPick(doorsPreview);
      if (this.disposed || gen !== this.matchGenerationId) return;

      const curtain = this.board.rollMysteryCurtainOutcome(tileIndex, chosenCurtainNum);
      // Note: `BoardTwistsEngineV7.evaluateTileModifiers` ALREADY applies `2x` on `DOUBLE_CHIPS` —
      // never multiply `activeMysteryChipsMult` a second time!
      const curtainCouch = this.activeCouchDirector;
      const curtainPodiumIdx: 0 | 1 = curtainCouch ? curtainCouch.activePodium : 0;
      const isCurtainP2 = Boolean(curtainCouch && curtainPodiumIdx === 1);
      if (curtain.kind === 'STEAL_FROM_RIVAL') {
        if (isCurtainP2) {
          const swiped = Math.min(this.playerMatchScore, Math.abs(curtain.rivalCashDelta));
          this.rivalMatchScore = Math.max(0, this.rivalMatchScore + swiped);
          this.playerMatchScore = Math.max(0, this.playerMatchScore - swiped);
        } else {
          const swiped = Math.min(this.rivalMatchScore, Math.abs(curtain.rivalCashDelta));
          this.playerMatchScore = Math.max(0, this.playerMatchScore + swiped);
          this.rivalMatchScore = Math.max(0, this.rivalMatchScore - swiped);
          this.cpuTiltTurnsRemaining = 2;
        }
        curtainCouch?.setCash(0, this.playerMatchScore);
        curtainCouch?.setCash(1, this.rivalMatchScore);
        this.syncTopBroadcastBug();
      } else if (curtain.instantCashDelta !== 0 || curtain.rivalCashDelta !== 0) {
        if (isCurtainP2) {
          this.rivalMatchScore = Math.max(0, this.rivalMatchScore + curtain.instantCashDelta);
          this.playerMatchScore = Math.max(0, this.playerMatchScore + curtain.rivalCashDelta);
        } else {
          this.playerMatchScore = Math.max(0, this.playerMatchScore + curtain.instantCashDelta);
          this.rivalMatchScore = Math.max(0, this.rivalMatchScore + curtain.rivalCashDelta);
        }
        curtainCouch?.setCash(0, this.playerMatchScore);
        curtainCouch?.setCash(1, this.rivalMatchScore);
        this.syncTopBroadcastBug();
      }
      this.vfx.burstLivingColorConfetti('MEDIUM', screenPt);
      tile = this.board.getTile(tileIndex) ?? tile;
    } else if (tile.tvTwist === 'OPPONENT_CHOICE') {
      void this.audio.voices.playCue('VO_TWIST_OPPONENT_CHOICE');
      this.announcer.onClassicTvTwist('OPPONENT_CHOICE', {
        rivalId: this.activeBlueprint.rivalId,
        category: tile.category,
      });
    }

    const save = this.campaign.getState();
    const diffPlan = this.resolveTurnDifficultyPlan(tile, this.turnNumber);

    // 3c. Check 🔥 2P Couch PASS THE HOT MIC! ambush
    this.activeHotMicTurn = null;
    let isHotMicTurn = false;
    let hotMicSkillDial = this.activeCouchDirector?.getActiveSkillDial();
    if (this.activeCouchDirector?.hotMicArmed && !preferredToyOverride) {
      const hm = this.activeCouchDirector.consumeHotMicForTurn();
      this.activeHotMicTurn = {
        saboteur: hm.saboteur,
        receiver: hm.receiver,
        tileIndex,
        tileValue: tile.baseChips,
      };
      isHotMicTurn = true;
      hotMicSkillDial = hm.receiverSkillDial;
      const saboteurName =
        hm.saboteur === 0
          ? this.activeCouchDirector.spec.podium1.name
          : this.activeCouchDirector.spec.podium2.name;
      const receiverName =
        hm.receiver === 0
          ? this.activeCouchDirector.spec.podium1.name
          : this.activeCouchDirector.spec.podium2.name;
      this.syncTopBroadcastBug();
      this.setStudioSignAndCrowd('JACKPOT', 'GASP', 2400);
      await playHotMicPrivacyHandoffCard(this.uiRoot, {
        saboteurName,
        receiverName,
        receiverIndex: hm.receiver,
        tileValue: tile.baseChips,
        categoryLabel: getFriendlyCategoryLabelV7(tile.category),
        reducedMotion: save.settings.reducedMotion,
        onTapSfx: () => this.audio.playUiTap(),
      });
      if (this.disposed || gen !== this.matchGenerationId) return;
    }

    // 3d. Check 🎭 1966 CELEBRITY VIP BLUFF Square (Trust vs Call Bluff)
    const isVipBluffTile =
      !isHotMicTurn &&
      !preferredToyOverride &&
      !this.activeCouchDirector &&
      !this.isBlitzPhase &&
      (tile.tvTwistV9 === 'VIP_BLUFF' ||
        (tile.tvTwist as ClassicTvTileTwistV9 | undefined) === 'VIP_BLUFF');

    if (isVipBluffTile) {
      const isValidFourChoiceVipClue = (c: ClueRecordV7): boolean =>
        c.choices.length === 4 &&
        c.supportedToys.includes('TOY_01_KNIFE_SWITCH') &&
        !/^(Pair left wire|Connect each|Match each|Balance the beam|Sort into|Studio Control Patchbay|Studio Mailroom Sort)/i.test(
          c.stem.trim(),
        );
      let vipDraw = this.corpus.drawClueForTurn({
        category: tile.category,
        minDifficulty: diffPlan.minDifficulty,
        maxDifficulty: diffPlan.maxDifficulty,
        preferredDifficulties: diffPlan.preferredDifficulties,
        difficultyWeights: diffPlan.difficultyWeights,
        preferredToyId: 'TOY_01_KNIFE_SWITCH',
        forceClassicFourChoice: true,
        excludeTwoPaddle: true,
        ignoreSeenLedger: this.isDailyBroadcast,
        vibePackId: this.isDailyBroadcast ? undefined : this.activeBoothConfig?.vibePackId,
        vetoedCategories: this.isDailyBroadcast
          ? undefined
          : this.activeBoothConfig?.vetoedCategories,
        matchRetryNonce: this.activeMatchRetryNonce,
        recentEntities: this.isDailyBroadcast
          ? this.seenEntitiesInMatch
          : [...save.recentEntityKeys, ...this.seenEntitiesInMatch],
      });
      for (let retryIdx = 1; retryIdx <= 4 && !isValidFourChoiceVipClue(vipDraw.clue); retryIdx += 1) {
        const retryCat =
          retryIdx <= 2
            ? tile.category
            : ALL_CATEGORIES_V7[
                (Math.max(0, ALL_CATEGORIES_V7.indexOf(tile.category)) + retryIdx) %
                  ALL_CATEGORIES_V7.length
              ];
        vipDraw = this.corpus.drawClueForTurn({
          category: retryCat,
          minDifficulty: 1,
          maxDifficulty: 5,
          preferredToyId: 'TOY_01_KNIFE_SWITCH',
          forceClassicFourChoice: true,
          excludeTwoPaddle: true,
          ignoreSeenLedger: true,
          matchRetryNonce: this.activeMatchRetryNonce + retryIdx * 31,
          recentEntities: [...this.seenEntitiesInMatch, vipDraw.clue.canonicalEntityKey],
        });
      }
      this.seenEntitiesInMatch.push(vipDraw.clue.canonicalEntityKey);

      const scenario = generateVipBluffScenario({
        vipId: tile.vipId,
        category: tile.category,
        clueStem: vipDraw.clue.stem,
        choices: vipDraw.clue.choices,
        answerIdx: vipDraw.clue.answerIdx,
        tileValue: tile.baseChips,
        seed: (this.activeMatchSeedOffset + this.turnNumber * 41 + tileIndex) >>> 0,
      });

      const vipChainEval = this.board.getScrabbleChainEval(tileIndex, 'PLAYER');
      const vipPotBefore = this.reboundPot.getPotCash();
      const vipChainLabel =
        vipChainEval.clusterSize >= 2
          ? vipChainEval.isIslandMerge
            ? `⚡ BRIDGE ${vipChainEval.clusterSize}-CHAIN (${vipChainEval.multiplier}× +$${vipChainEval.totalChainFlatCash.toLocaleString()})`
            : `🔗 ${vipChainEval.clusterSize}-CHAIN (${vipChainEval.multiplier}× +$${vipChainEval.totalChainFlatCash.toLocaleString()})`
          : undefined;

      this.setStudioSignAndCrowd('JACKPOT', 'GASP', 2400);
      if (!save.settings.reducedMotion) {
        this.focusCameraOnTile(tileIndex, 0.065);
      }
      const bluffOutcome = await openVipBluffModalV9({
        root: this.uiRoot,
        scenario,
        tileValue: tile.baseChips,
        v13Context: {
          chainMultiplier: vipChainEval.multiplier,
          chainFlatBonus: vipChainEval.totalChainFlatCash,
          chainBadgeLabel: vipChainLabel,
          reboundPotCash: vipPotBefore,
        },
        onPlayTapSfx: () => this.audio.playUiTap(),
      });
      if (this.disposed || gen !== this.matchGenerationId) return;

      const wonBluff =
        bluffOutcome.outcomeKind === 'HONEST_TRUSTED' ||
        bluffOutcome.outcomeKind === 'BLUFF_CAUGHT';
      const caught = bluffOutcome.outcomeKind === 'BLUFF_CAUGHT';
      const honest = !bluffOutcome.wasBluff;
      const preBluffTwist = tile.tvTwist;
      const preBluffTwistV9: ClassicTvTileTwistV9 = tile.tvTwistV9 ?? 'VIP_BLUFF';
      const vipTileCash = tile.baseChips;

      this.cluesAnsweredInMatch += 1;
      this.board.claimPlayerTile(tileIndex, wonBluff, 'PLAYER');
      const vipModeBonus = this.board.evaluateBoardModePostClaim(tileIndex, wonBluff);
      const vipR7Bonus = isR7BoardPlayModeV9(this.board.getActiveBoardModeV9())
        ? this.board.resolvePostTurnBoardModeV9(tileIndex, 'PLAYER', wonBluff)
        : null;

      let vipTotalGain = 0;
      let vipScoopedPot = 0;
      if (wonBluff) {
        this.correctCountInMatch += 1;
        this.currentStreak += 1;
        this.maxStreakInMatch = Math.max(this.maxStreakInMatch, this.currentStreak);
        if (this.reboundPot.hasActivePot()) {
          vipScoopedPot = this.reboundPot.scoopPot('LEFT', 'YOU');
        }
        const vipBaseScaled =
          Math.round((Math.max(0, bluffOutcome.deltaCash) * vipChainEval.multiplier) / 25) * 25 +
          vipChainEval.totalChainFlatCash;
        vipTotalGain =
          vipBaseScaled +
          vipScoopedPot +
          Math.max(0, vipModeBonus.bonusCash) +
          Math.max(0, vipR7Bonus?.bonusCash ?? 0);
        this.playerMatchScore += vipTotalGain;
        if (vipChainEval.clusterSize >= 2) {
          this.board.pulseScrabbleChainCluster(vipChainEval.clusterIndices, 'PLAYER', 2.2);
        }
      } else {
        // v13 Rebound Pot Law: $0 deducted from banked score; tile value drops straight into Live Rebound Pot!
        this.currentStreak = 0;
        this.reboundPot.addMissToPot(vipTileCash);
      }

      this.audio.playVipBluffOutcome(caught, honest);
      if (wonBluff) {
        this.setStudioSignAndCrowd('APPLAUSE', 'OVATION', 2400);
        this.triggerApplauseSign(2.4);
        this.vfx.burstLivingColorConfetti(
          vipChainEval.clusterSize >= 4 || vipScoopedPot > 0 ? 'JACKPOT' : 'MEDIUM',
          screenPt,
        );
      } else if (bluffOutcome.outcomeKind === 'BLUFF_TRUSTED') {
        this.setStudioSignAndCrowd('LAUGH', 'LAUGH', 2200);
      } else {
        this.setStudioSignAndCrowd('JACKPOT', 'SYMPATHY', 1800);
      }

      if (vipModeBonus.bannerHeadline && wonBluff) {
        this.ui.showLiveToast(vipModeBonus.bannerHeadline, 'emerald', 2600);
      } else if (vipR7Bonus?.bannerHeadline && wonBluff) {
        this.ui.showLiveToast(vipR7Bonus.bannerHeadline, 'emerald', 2600);
      }
      if (this.isDailyBroadcast) {
        this.dailyTileHistory.push(
          classifyDailyTileOutcomeV7({
            scored: wonBluff,
            tvTwist: preBluffTwist,
            tvTwistV9: preBluffTwistV9,
            selectedToy: 'TOY_01_KNIFE_SWITCH',
          }),
        );
      }
      twists?.unlockTopologyAfterClaim(
        tileIndex,
        this.board.getTiles() as never,
        wonBluff,
        true,
      );
      this.board.refreshAllTilePlaques();
      this.syncBoardSpotlightBeams();
      this.syncTopBroadcastBug();

      const vipSubLabel = wonBluff
        ? vipChainEval.clusterSize >= 2
          ? `${scenario.vip.name} · 🔗 ${vipChainEval.clusterSize}-CHAIN (${vipChainEval.multiplier}×)${vipScoopedPot > 0 ? ' + 🪙 POT!' : ''}`
          : vipScoopedPot > 0
            ? `${scenario.vip.name} · 🪙 POT SCOOPED!`
            : `${scenario.vip.name} · ${bluffOutcome.outcomeKind.replace(/_/g, ' ')}`
        : `🪙 +$${vipTileCash} → REBOUND POT · $0 LOST`;

      this.vfx.spawnFloatingScorePop(
        screenPt.xPx,
        screenPt.yPx,
        wonBluff ? `+$${vipTotalGain.toLocaleString()}` : '$0',
        vipSubLabel,
        wonBluff ? 'JACKPOT' : 'GOLD',
      );

      if (this.turnNumber >= this.totalTurnsInCurrentMatch) {
        await this.finishMatchCeremony(gen);
        return;
      }
      await sleepMs(160);
      if (this.disposed || gen !== this.matchGenerationId) return;
      if (!wonBluff) {
        await this.executeRivalReboundShot(tileIndex, vipTileCash, gen);
      } else {
        await this.executeVisibleRivalTurn(gen);
      }
      if (this.disposed || gen !== this.matchGenerationId) return;

      this.turnNumber += 1;
      if (!this.isDailyBroadcast && this.turnNumber === this.totalTurnsInCurrentMatch) {
        await this.runAct3FinalBroadcastWager(gen);
        return;
      }
      if (this.turnNumber === this.totalTurnsInCurrentMatch) {
        void this.audio.voices.playPoolVoice('POOL_FINAL_TURN', { minCooldownMs: 2500 });
      }
      this.announcer.setPhase('BOARD_SELECT');
      this.ui.setBoardModeBanner(this.getActiveRuleBanner());
      this.beginBoardSelectTurn();
      return;
    }

    const isTurn1FourChoice =
      this.turnNumber === 1 && !preferredToyOverride && !this.inQaQueryPreviewMode;
    const isShowcaseTile = !isTurn1FourChoice && tile.tvTwist === 'SHOWCASE_BONUS';
    const isMiniTheaterTwist =
      tile.tvTwist === 'BIG_WHEEL_SPIN' || tile.tvTwist === 'MYSTERY_CURTAIN';
    const dailyTurnSeed =
      this.isDailyBroadcast && this.activeDailyBlueprint
        ? getDeterministicDailyTurnSeedV7(this.activeDailyBlueprint.dateIso, this.turnNumber)
        : undefined;

    const draw = this.corpus.drawClueForTurn({
      category: tile.category,
      minDifficulty: diffPlan.minDifficulty,
      maxDifficulty: diffPlan.maxDifficulty,
      preferredDifficulties: diffPlan.preferredDifficulties,
      difficultyWeights: diffPlan.difficultyWeights,
      preferredToyId:
        isHotMicTurn || isTurn1FourChoice ? 'TOY_01_KNIFE_SWITCH' : preferredToyOverride,
      preferredCardStyle: this.qaCardStyleOverride ?? undefined,
      forceClassicFourChoice:
        isHotMicTurn ||
        isTurn1FourChoice ||
        preferredToyOverride === 'TOY_01_KNIFE_SWITCH' ||
        (!preferredToyOverride && !isShowcaseTile && isMiniTheaterTwist),
      excludeTwoPaddle:
        isHotMicTurn ||
        isTurn1FourChoice ||
        preferredToyOverride === 'TOY_01_KNIFE_SWITCH' ||
        (!preferredToyOverride && !isShowcaseTile && isMiniTheaterTwist),
      forceShowcaseBonus: !isHotMicTurn && !isTurn1FourChoice && !preferredToyOverride && isShowcaseTile,
      deterministicSeed: dailyTurnSeed,
      ignoreSeenLedger: this.isDailyBroadcast,
      isBlitz: this.isBlitzPhase,
      vibePackId: this.isDailyBroadcast ? undefined : this.activeBoothConfig?.vibePackId,
      vetoedCategories: this.isDailyBroadcast
        ? undefined
        : this.activeBoothConfig?.vetoedCategories,
      skillDial: hotMicSkillDial,
      matchRetryNonce: this.activeMatchRetryNonce,
      recentEntities: this.isDailyBroadcast
        ? this.seenEntitiesInMatch
        : [...save.recentEntityKeys, ...this.seenEntitiesInMatch],
    });

    this.activeClue = draw.clue;
    this.activeToyId = draw.selectedToy;
    this.seenEntitiesInMatch.push(draw.clue.canonicalEntityKey);

    // Generous 1966 Broadcast Clock + Player-Selected 5-Speed Clock (`NO TIMER · 90s · 45s · 30s · 15s`)!
    const isShowcaseSelected = draw.selectedToy !== 'TOY_01_KNIFE_SWITCH';
    const configuredSec = resolveQuestionTimerSecondsV8(save.settings.questionTimerMode, {
      isBlitzPhase: this.isBlitzPhase,
    });
    const spiteFactor = this.audio.isBellamySpiteChopActive() ? 0.85 : 1.0;
    let totalSec = 32;
    if (isHotMicTurn) {
      this.activeNoTimerInTurn = false;
      totalSec = 10;
      this.remainingClueSec = 10;
    } else if (configuredSec === null && !this.inQaQueryPreviewMode) {
      this.activeNoTimerInTurn = true;
      this.remainingClueSec = Number.POSITIVE_INFINITY;
    } else {
      this.activeNoTimerInTurn = false;
      const rawBase =
        configuredSec === null
          ? 32
          : isShowcaseSelected && configuredSec === 30 && !this.isBlitzPhase
            ? 36
            : configuredSec === 30 && !this.isBlitzPhase
              ? 32
              : configuredSec;
      totalSec = Math.max(12, Math.round(rawBase * spiteFactor));
      this.remainingClueSec = totalSec;
    }
    this.lastTickedWholeSec = 99;
    this.clueOpenedAtMs = performance.now();

    // Check Close Turn-10 Match-Point Callout ('THIS CLUE FOR THE SHOW!') & Clutch Lock-In Suspense!
    const scoreGap = Math.abs(this.playerMatchScore - this.rivalMatchScore);
    const isMatchPointTurn =
      this.turnNumber === this.totalTurnsInCurrentMatch && scoreGap <= 950;
    const isClutchMoment =
      isMatchPointTurn ||
      (this.turnNumber >= 8 && scoreGap <= 650) ||
      tile.tvTwist === 'LOCKED_VAULT' ||
      secretReveal.wasSecretSquare ||
      tile.baseChips >= 500;
    this.activeClutchMomentInTurn = isClutchMoment;

    if (isMatchPointTurn) {
      this.playBandReactionSafe('CLUTCH_POINT');
    }

    // Gate Episode 2+ Waiver Perks & Daily Clean-Room Relics BEFORE computing preview stakes & pre-turn hooks!
    const allowEpisode2WaiverPerks =
      !this.isDailyBroadcast &&
      (this.isQuickPlay ||
        this.activeBlueprint.episodeNumber >= 2 ||
        save.episodesPlayed >= 1);
    const effectiveWaiver = allowEpisode2WaiverPerks ? save.waiver : null;
    const effectiveRelics = this.isDailyBroadcast ? [] : save.equippedRelics;
    const preTurnAssist = evaluatePreTurnRelicHooksV7(
      draw.clue,
      this.turnNumber,
      effectiveWaiver,
      effectiveRelics,
    );

    // Engage Split-Uniform -55% Stage Dimming & -7.5dB Clue Sanctuary (Merv Griffin "Think!" bed)
    this.engine.setCardApertureOpen(true);
    this.audio.setHighStakesClueActive(isClutchMoment || tile.baseChips >= 400);
    this.audio.setClueSanctuaryActive(true);
    this.ui.showTopBroadcastBug(true, this.boothTellActive);

    const displayClue = this.formatShowcaseDisplayClue(draw.clue, draw.selectedToy);

    // Exact 1:1 Question Header Stakes & Multiplier Preview (matches `resolvePlayerTurn` 100%!)
    const openTwistBreakdown = twists?.evaluateTileModifiers(
      tile,
      this.board.getTiles() as never,
    );
    const boardShownChips = openTwistBreakdown
      ? Math.max(150, Math.round(openTwistBreakdown.effectiveChips / 50) * 50)
      : tile.baseChips;
    const baseChipsForPreview = Math.max(
      150,
      Math.round((boardShownChips * this.activeMysteryChipsMult) / 25) * 25,
    );
    const effectiveAmberTruce = openTwistBreakdown
      ? openTwistBreakdown.respectedAmberTruce
      : tile.hasAmberTruce;
    const effectiveWheelhouse = openTwistBreakdown
      ? openTwistBreakdown.hitRivalWheelhouse
      : tile.isWheelhouse;
    const dedupedOpenBoardMult = openTwistBreakdown
      ? Math.max(
          0,
          openTwistBreakdown.rawMultBonus -
            (openTwistBreakdown.respectedAmberTruce ? 0.35 : 0) -
            (openTwistBreakdown.hitRivalWheelhouse ? 0.5 : 0) -
            (tile.hasUhfHalo ? 0.2 : 0),
        )
      : Math.max(0, tile.boardMultBonus);
    const rivalProfileForPreview =
      CAST_PROFILES_V7[this.activeBlueprint.rivalId] ?? CAST_PROFILES_V7.CARMEN_DELGADO;
    const activeChainOwnerPreview: ChainOwnerV13 =
      this.activeCouchDirector?.activePodium === 1 ? 'RIVAL' : 'PLAYER';
    const oppChainOwnerPreview: ChainOwnerV13 =
      activeChainOwnerPreview === 'PLAYER' ? 'RIVAL' : 'PLAYER';
    const selfChainPreview = this.board.getScrabbleChainEval(tileIndex, activeChainOwnerPreview);
    const oppChainPreview = this.board.getScrabbleChainEval(tileIndex, oppChainOwnerPreview);
    const questionChainStakes = this.buildQuestionChainStakesV13({
      selfChain: selfChainPreview,
      oppChain: oppChainPreview,
      tileCash: baseChipsForPreview,
      livePotCash: this.reboundPot.getPotCash(),
      isCouchMode: Boolean(this.activeCouchDirector),
    });

    const previewEconomy = evaluateTurnEconomyV7({
      tile: {
        baseChips: baseChipsForPreview,
        boardMultBonus: dedupedOpenBoardMult,
        category: tile.category,
        domain: tile.domain,
        hasAmberTruce: effectiveAmberTruce,
        hasUhfHalo: tile.hasUhfHalo,
        isRiggedSolenoid: tile.isRiggedSolenoid,
        isRivalTarget: tile.isRivalTarget,
        isWheelhouse: effectiveWheelhouse,
      },
      clue: draw.clue,
      resolution: {
        isCorrect: true,
        accuracyRatio: 1,
        chipMultiplier: 1,
        chosenSummary: '',
        trueAnswerDisplay: '',
        triggeredKlaxon: false,
        fellForPoisonedFix: false,
      },
      turnNumber: this.turnNumber,
      answerTimeSec: 12,
      currentStreak: this.currentStreak,
      playerMatchScore: this.playerMatchScore,
      rivalMatchScore: this.rivalMatchScore,
      rivalExpectedMatchScore: this.rivalExpectedMatchScore,
      rivalRole: rivalProfileForPreview.role,
      waiver: effectiveWaiver,
      equippedRelics: effectiveRelics,
      activeCoupRegime: save.activeCoupRegime,
      contrabandTrunkCash: save.contrabandTrunkCash,
      grudgeBountyPool: save.grudgeBountyPool,
      claimedDomainsThisMatch: Array.from(this.claimedDomainsInMatch),
      correctCountBeforeTurn: this.correctCountInMatch,
      pocketedCanaryThisMatch: this.pocketedCanaryThisMatch,
      activeCanaryTurn: this.canaryPendingNextTurn,
      boothArrestsThisMatch: this.boothArrestsInMatch,
      juryBoonChips: this.activeJuryBallot?.boonChipsPerTurn ?? 0,
      juryBaneMultPenalty: this.activeJuryBallot?.baneMultPenalty ?? 0,
      chainMultBonus: selfChainPreview.multBonusAdd,
      isFinale: this.activeBlueprint.isFinale,
      allowFinaleJackpot: this.turnNumber >= this.totalTurnsInCurrentMatch - 1,
    });
    const effectiveDisplayChips = previewEconomy.totalChips;
    const liveMultPreview = previewEconomy.totalMult;

    const activeTwistBadge = secretReveal.wasSecretSquare
      ? 'SECRET_SQUARE'
      : tile.tvTwist ?? 'NONE';
    const effectiveCardStyle =
      this.qaCardStyleOverride ?? draw.selectedCardStyle ?? draw.clue.cardStyle;
    this.qaCardStyleOverride = null;
    this.activeCardStyleInTurn = effectiveCardStyle;

    const allowFiftyFiftyOnCard = !isTwoPaddleCardStyleV7(effectiveCardStyle);

    const toyMeta = TOY_CONTRAPTION_META_V7[draw.selectedToy];
    const rivalNameForHost = rivalProfileForPreview.name;
    // Never show Turn-10 "One answer settles tonight's show" lines on Turn 2!
    // Pass isClutch strictly for true Turn-10 close match-point situations.
    const hostIntro = this.resolveHostQuestionIntro({
      category: displayClue.category,
      cashValue: effectiveDisplayChips,
      actNumber: this.getCurrentBroadcastAct(),
      twistLabel:
        activeTwistBadge !== 'NONE'
          ? activeTwistBadge.replace(/_/g, ' ')
          : isShowcaseSelected
            ? toyMeta?.name
            : undefined,
      isClutch: isMatchPointTurn,
      rivalName: rivalNameForHost,
      seed: draw.clue.qid + this.turnNumber * 17,
    });

    this.disposeActiveContraption();
    this.vfx.clearTransientPopups();
    if (isShowcaseSelected && !isHotMicTurn) {
      void this.audio.voices.playPoolVoice('POOL_SHOWCASE_INTRO', { minCooldownMs: 3000 });
    } else if (!isHotMicTurn && activeTwistBadge === 'NONE') {
      void this.audio.voices.playHostTilePickCallout(displayClue.category, effectiveDisplayChips);
    }
    const couchCanFiftyNow = this.activeCouchDirector
      ? this.activeCouchDirector.canUseFiftyFifty()
      : this.fiftyFiftyAvailableInMatch;
    const couchCanPollNow = this.activeCouchDirector
      ? this.activeCouchDirector.canUseAudiencePoll()
      : this.audiencePollAvailableInMatch;
    const toyMountEl = this.ui.openQuestionChassis({
      clue: displayClue,
      baseChips: effectiveDisplayChips,
      liveMultPreview,
      countdownSeconds: totalSec,
      totalCountdownSeconds: totalSec,
      noTimerMode: this.activeNoTimerInTurn,
      isWheelhouse: effectiveWheelhouse,
      hasAmberTruce: effectiveAmberTruce,
      tvTwist: activeTwistBadge,
      isShowcaseFormat: isShowcaseSelected,
      showcaseFormatName: isShowcaseSelected ? toyMeta?.name : undefined,
      fiftyFiftyAvailable: couchCanFiftyNow && allowFiftyFiftyOnCard,
      audiencePollAvailable: couchCanPollNow,
      freeSwapAvailable: this.freeSwapAvailableInMatch,
      onUseFiftyFifty: allowFiftyFiftyOnCard
        ? () => this.handleUseFiftyFiftyLifeline()
        : undefined,
      onUseAudiencePoll: () => this.handleUseAudiencePollLifeline(),
      onUseFreeSwap: () => this.handleUseFreeSwapLifeline(),
      plainMicroTip: getQuestionPlainMicroTipV8(draw.selectedToy, effectiveCardStyle),
      onOpenQuestionCoach: () => {
        void this.handleOpenQuestionCoachOnDemand();
      },
      isMatchPointTurn,
      isAct3Showdown: this.isAct3Showdown,
      chainStakesStrip: isHotMicTurn ? undefined : questionChainStakes.strip,
      chainStakesTone: questionChainStakes.tone,
      hostIntroLine: isHotMicTurn
        ? '🔥 HOT MIC AMBUSH! 10 SECONDS ON THE CLOCK!'
        : hostIntro.hostLine,
      hostMood: isHotMicTurn ? 'INTENSE' : hostIntro.mood,
      toyId: draw.selectedToy,
      cardStyle: effectiveCardStyle,
    });

    if (preTurnAssist.showExactRivalEv) {
      const cpuPlaystyle =
        rivalProfileForPreview.playstyle ??
        DEFAULT_RIVAL_PLAYSTYLE_V7[this.activeBlueprint.rivalId] ??
        'PROFESSOR';
      const cpuTemperament =
        rivalProfileForPreview.temperament ??
        DEFAULT_RIVAL_TEMPERAMENT_V7[this.activeBlueprint.rivalId] ??
        'STEADY';
      const cpuOdds = evaluateCpuTurnOutcomeV7({
        baseAccuracy: rivalProfileForPreview.baseAccuracy,
        difficultyMode: save.settings.difficultyMode ?? 'PRIMETIME_NORMAL',
        playstyle: cpuPlaystyle,
        temperament: cpuTemperament,
        isWeakCategory: rivalProfileForPreview.weakCategories.includes(tile.category),
        isStrongCategory: rivalProfileForPreview.strongCategories.includes(tile.category),
        isBlindCategory: false,
        tvTwist: activeTwistBadge,
        turnNumber: this.turnNumber,
        cpuStreak: this.cpuStreak,
        cpuTiltTurnsRemaining: this.cpuTiltTurnsRemaining,
        boothRattled:
          this.boothArrestsInMatch > 0 && rivalProfileForPreview.role === 'RIVAL_HEEL',
        deterministicRoll01: 0.5,
      });
      const hitPct = Math.round(cpuOdds.hitThreshold * 100);
      const evCash = Math.round((baseChipsForPreview * cpuOdds.hitThreshold) / 25) * 25;
      this.ui.setQuestionPollSummary(`RIVAL ODDS ${hitPct}% · EV +$${evCash}`);
    }

    // Track which choice pad (A/B/C/D) was clicked so Grant Bellamy calls it out on lock-in,
    // and clean up listeners inside `disposeActiveContraption`!
    let pendingChoiceLabel = isShowcaseSelected ? 'Your showcase call' : 'Your answer';
    const captureClickedChoice = (ev: Event): void => {
      const btn = (ev.target as HTMLElement | null)?.closest<HTMLElement>('[data-choice-idx]');
      if (btn && btn.dataset.choiceIdx !== undefined) {
        const idx = Number(btn.dataset.choiceIdx);
        const letter = ['Choice A', 'Choice B', 'Choice C', 'Choice D'][idx];
        if (letter) pendingChoiceLabel = letter;
      }
    };
    toyMountEl.addEventListener('pointerdown', captureClickedChoice, true);
    toyMountEl.addEventListener('click', captureClickedChoice, true);
    this.detachToyChoiceCapture = () => {
      toyMountEl.removeEventListener('pointerdown', captureClickedChoice, true);
      toyMountEl.removeEventListener('click', captureClickedChoice, true);
    };

    // Determine diegetic metadata overlays ([VOID], Canary Grease-Pencil Tick, UV [POISONED FIX])
    const pruneActive = preTurnAssist.autoPruneChoiceIdx !== null;
    this.prunedChoiceIndicesInTurn =
      preTurnAssist.autoPruneChoiceIdx !== null ? [preTurnAssist.autoPruneChoiceIdx] : [];

    let canaryTickIdx: number | null = null;
    if (this.canaryPendingNextTurn) {
      canaryTickIdx = this.activeBlueprint.canaryIsPoisoned
        ? draw.clue.poisonedFixIdx
        : draw.clue.answerIdx;
    }

    const stageSpec = STAGE_WORLD_SPECS_V7[this.activeBlueprint.stageId];
    const contraptionCtx = {
      pruneActive,
      canaryTickIdx,
      uvLoupeActive: this.canaryPendingNextTurn && preTurnAssist.exposesPoisonedCanaryInk,
      hasPatentCyanotypeTube: preTurnAssist.highlightCyanotypeChamfer,
      equippedRelicIds: effectiveRelics.map((r) => r.relicId),
      dayJob: effectiveWaiver?.dayJob ?? null,
      cardStyle: effectiveCardStyle,
      isClutchMoment,
      turboMode: this.turboModeEnabled,
      reducedMotion: save.settings.reducedMotion,
      highContrastBadges: save.settings.highContrastBadges,
      brassAccentHex: stageSpec.trimAccentHex,
      onTactileSfx: (ev: TactileSfxEventV7) => this.playContraptionSfx(ev),
      onLockInStart: (clutch: boolean) => {
        this.isAnswerLockingIn = true;
        this.ui.syncLifelineButtons(false, false, false);
        this.ui.updateQuestionHostLine(
          this.resolveHostLockInQuip(
            pendingChoiceLabel,
            clutch,
            draw.clue.qid + this.turnNumber * 31,
          ),
          clutch ? 'INTENSE' : 'WINK',
          true,
        );
        this.playAnswerLockInAudio(clutch);
      },
      onRevealFlash: (isCorrect: boolean) => {
        this.playedRevealOnPadThisTurn = true;
        this.audio.playAnswerReveal(isCorrect, false);
      },
    };
    this.activeContraption = this.mountTurnContraption(
      toyMountEl,
      draw.clue,
      draw.selectedToy,
      contraptionCtx,
    );

    // Strict 1st-occurrence-ONLY Studio Coach Cue Card (pauses clock while reading; never nags twice!)
    await this.maybeShowFirstTimeQuestionCoach(draw.selectedToy, effectiveCardStyle);
    if (this.disposed || gen !== this.matchGenerationId) return;
  }

  private playContraptionSfx(ev: TactileSfxEventV7): void {
    switch (ev) {
      case 'TICK':
        this.audio.playTileHover();
        break;
      case 'DETENT':
      case 'SHUTTER_CLACK':
        this.audio.playDialDetent();
        break;
      case 'THROW_SNAP':
      case 'IRIS_FLASH':
        this.audio.playKnifeSwitch();
        break;
      case 'PNEUMATIC_THUNK':
      case 'CHUTE_SWOOSH':
        this.audio.playPneumaticWhoosh(true);
        break;
      case 'WIRE_SNIP':
        this.audio.playWireSnip();
        break;
      case 'PIN_PLANT':
      case 'TWINE_TAUT':
        this.audio.playTileSelect();
        break;
    }
  }

  private async resolvePlayerTurn(resolution: ToyResolutionV7): Promise<void> {
    if (this.phase !== 'QUESTION_OPEN') return;
    const gen = this.matchGenerationId;
    const tileIdx = this.activeTileIndex;
    const clue = this.activeClue;
    if (tileIdx === null || !clue) return;

    this.phase = 'POST_ANSWER_THEATER';
    this.announcer.setPhase('POST_ANSWER_THEATER');
    this.cluesAnsweredInMatch += 1;
    const answerTimeSec = Math.max(0.2, (performance.now() - this.clueOpenedAtMs) * 0.001);
    const activeCanaryTurn = this.canaryPendingNextTurn;
    this.canaryPendingNextTurn = false;
    const couchDirector = this.activeCouchDirector;
    const couchPodiumIdx: 0 | 1 = couchDirector ? couchDirector.activePodium : 0;
    const prevPlayerScore =
      couchDirector && couchPodiumIdx === 1 ? this.rivalMatchScore : this.playerMatchScore;
    const prevOpponentScore =
      couchDirector && couchPodiumIdx === 1 ? this.playerMatchScore : this.rivalMatchScore;

    const liveToyMount = this.uiRoot.querySelector<HTMLElement>('#ws7-toy-mount');
    const hasChoicePadsForReveal = Boolean(
      liveToyMount?.querySelector(
        '.ws7-studio-pad, .ws7-pneumatic-row, .ws7-fuse-wire-btn, .ws8-choice-pad',
      ),
    );
    const revealPadsSnapshotHtml =
      hasChoicePadsForReveal && liveToyMount ? liveToyMount.innerHTML : '';

    this.disposeActiveContraption();
    if (revealPadsSnapshotHtml && liveToyMount) {
      liveToyMount.innerHTML = revealPadsSnapshotHtml;
      liveToyMount.classList.remove('ws7-hidden');
    }
    this.engine.setCardApertureOpen(false);
    this.audio.setClueSanctuaryActive(false);

    const liveTileRef = this.board.getTile(tileIdx);
    if (!liveTileRef) return;

    // Snapshot pre-claim tile flags BEFORE `claimPlayerTile` clears `isRivalTarget`, `isRiggedSolenoid`,
    // and `hasAmberTruce` so `relic_amber_chalk_holder`, `relic_row_c_opera_monocle`, and `relic_toby_copper_shunt` fire 100%!
    const preClaimTile = {
      category: liveTileRef.category,
      domain: liveTileRef.domain,
      tvTwist: liveTileRef.tvTwist,
      tvTwistV9: liveTileRef.tvTwistV9,
      baseChips: liveTileRef.baseChips,
      hasAmberTruce: liveTileRef.hasAmberTruce,
      hasUhfHalo: liveTileRef.hasUhfHalo,
      isRiggedSolenoid: liveTileRef.isRiggedSolenoid,
      isRivalTarget: liveTileRef.isRivalTarget,
      keyholderProtectedTurns: liveTileRef.keyholderProtectedTurns ?? 0,
    };

    const save = this.campaign.getState();

    // 🔥 2P Couch PASS THE HOT MIC! Resolution (10s Ambush Spotlight)
    if (this.activeHotMicTurn && couchDirector) {
      const hm = this.activeHotMicTurn;
      this.activeHotMicTurn = null;
      const hmOutcome = couchDirector.resolveHotMicOutcome(
        hm.saboteur,
        hm.receiver,
        hm.tileValue,
        resolution.isCorrect,
      );
      this.playerMatchScore =
        hm.saboteur === 0 ? hmOutcome.saboteurCash : hmOutcome.receiverCash;
      this.rivalMatchScore =
        hm.saboteur === 1 ? hmOutcome.saboteurCash : hmOutcome.receiverCash;

      const hmOwner: ChainOwnerV13 = hm.receiver === 1 ? 'RIVAL' : 'PLAYER';
      this.board.claimPlayerTile(tileIdx, resolution.isCorrect, hmOwner);
      this.board.evaluateBoardModePostClaim(tileIdx, resolution.isCorrect);
      const hmTwists = this.getLiveTwistsEngine();
      hmTwists?.unlockTopologyAfterClaim(
        tileIdx,
        this.board.getTiles() as never,
        resolution.isCorrect,
        true,
      );
      this.board.refreshAllTilePlaques();
      this.syncBoardSpotlightBeams();
      this.syncTopBroadcastBug();

      if (!this.playedRevealOnPadThisTurn) {
        this.audio.playAnswerReveal(resolution.isCorrect, false);
      }
      if (resolution.isCorrect) {
        this.setStudioSignAndCrowd('APPLAUSE', 'OVATION', 2000);
        this.triggerApplauseSign(2.0);
      } else {
        this.setStudioSignAndCrowd('LAUGH', 'LAUGH', 2000);
      }

      const receiverName =
        hm.receiver === 0
          ? couchDirector.spec.podium1.name
          : couchDirector.spec.podium2.name;
      const saboteurName =
        hm.saboteur === 0
          ? couchDirector.spec.podium1.name
          : couchDirector.spec.podium2.name;
      const receiverNet = hmOutcome.receiverDelta;
      const hmFeedback = resolution.isCorrect
        ? `🔥 ${receiverName} NAILED THE HOT MIC! +$${hmOutcome.receiverDelta} (Saboteur ${saboteurName} ${hmOutcome.saboteurDelta >= 0 ? `+$${hmOutcome.saboteurDelta}` : `-$${Math.abs(hmOutcome.saboteurDelta)}`})`
        : `🔥 HOT MIC AMBUSH WORKED! ${saboteurName} LOOTED +$${hmOutcome.saboteurDelta}!`;

      this.ui.showLiveToast(hmFeedback, resolution.isCorrect ? 'emerald' : 'crimson', 2600);
      await this.ui.playPostAnswerTheater({
        resolution,
        ahaFactoid: clue.ahaFactoid,
        economy: {
          scored: resolution.isCorrect,
          baseChips: hm.tileValue,
          bonusChips: 0,
          foilChips: 0,
          totalChips: hm.tileValue,
          baseMult: 1,
          boardMult: 0,
          waiverMult: 0,
          relicMult: 0,
          foilMult: 0,
          totalMult: 1,
          actuaryMultiplier: 1,
          rawTurnCash: Math.max(0, receiverNet),
          turnCashCap: 4500,
          wasCapped: false,
          turnCash: Math.max(0, receiverNet),
          penaltyCash: Math.max(0, -receiverNet),
          netCashDelta: receiverNet,
          cleanSideDividend: 0,
          contrabandSideCut: 0,
          nextStreak: couchDirector.getStreak(hm.receiver),
          triggeredRelicIds: [],
          summaryNotes: [hmFeedback],
        },
        totalTurnNetCash: receiverNet,
        dwellMs: save.settings.reducedMotion ? 1400 : 1700,
        hostQuip: hmFeedback,
        hostMood: resolution.isCorrect ? 'WINK' : 'GASP',
      });
      if (this.disposed || gen !== this.matchGenerationId) return;

      const step = couchDirector.advanceTurnStep();
      this.turnNumber = step.turnNumber;
      if (step.isFinalShowdownReady) {
        await this.runCouchPartyFinale(gen);
        return;
      }
      void this.audio.voices.playPoolVoice('POOL_COUCH_PASS');
      await couchDirector.playTurnHandoffBanner(
        this.uiRoot,
        step.turnNumber,
        this.totalTurnsInCurrentMatch,
        {
          reducedMotion: save.settings.reducedMotion,
          onTapSfx: () => this.audio.playUiTap(),
          onSwooshSfx: () => this.audio.playTileSelect(),
        },
      );
      if (this.disposed || gen !== this.matchGenerationId) return;
      this.announcer.setPhase('BOARD_SELECT');
      this.ui.setBoardModeBanner(this.getActiveRuleBanner());
      this.beginBoardSelectTurn();
      return;
    }

    const allowEpisode2WaiverPerks =
      !this.isDailyBroadcast &&
      (this.isQuickPlay ||
        this.activeBlueprint.episodeNumber >= 2 ||
        save.episodesPlayed >= 1);
    const effectiveWaiver = allowEpisode2WaiverPerks ? save.waiver : null;
    const effectiveRelics = this.isDailyBroadcast ? [] : save.equippedRelics;
    const hasCaliper = effectiveRelics.some((r) => r.relicId === 'relic_brass_vernier_caliper');
    const prelimEffAcc =
      resolution.accuracyRatio > 0 && resolution.accuracyRatio < 1 && hasCaliper
        ? Math.min(1, resolution.accuracyRatio + 0.15)
        : resolution.accuracyRatio;

    // Evaluate live 16-twist board claim, v13 8-Way Scrabble Chain & 8-Board-Gameplay-Mode bonus
    // BEFORE `evaluateTurnEconomyV7` so chain & mode multipliers reconcile 1:1 into `totalMult`!
    const activeClaimOwner: ChainOwnerV13 =
      couchDirector && couchPodiumIdx === 1 ? 'RIVAL' : 'PLAYER';
    const prelimScored = resolution.isCorrect || prelimEffAcc >= 0.35;
    const chainEval = this.board.getScrabbleChainEval(tileIdx, activeClaimOwner);
    const twistBreakdown = this.board.claimPlayerTile(tileIdx, prelimScored, activeClaimOwner);
    if (twistBreakdown.respectedAmberTruce) {
      this.respectedAmberTruceInMatch = true;
    }
    if (twistBreakdown.poachedAmberTruce) {
      this.poachedAmberTruceInMatch = true;
    }

    const modeBonus = this.board.evaluateBoardModePostClaim(tileIdx, prelimScored);
    const rivalProfile =
      CAST_PROFILES_V7[this.activeBlueprint.rivalId] ?? CAST_PROFILES_V7.CARMEN_DELGADO;

    // Exact 1:1 Math Reconciliation (Zero Double-Counting of Secret Square, Opponent Choice, Wheelhouse, or UHF!):
    const boardShownChipsForTurn = Math.max(
      150,
      Math.round(twistBreakdown.effectiveChips / 50) * 50,
    );
    const baseChipsForEconomy = Math.max(
      150,
      Math.round((boardShownChipsForTurn * this.activeMysteryChipsMult) / 25) * 25,
    );
    const dedupedBoardMultBonus =
      Math.max(
        0,
        twistBreakdown.rawMultBonus -
          (twistBreakdown.respectedAmberTruce ? 0.35 : 0) -
          (twistBreakdown.hitRivalWheelhouse ? 0.5 : 0) -
          (preClaimTile.hasUhfHalo ? 0.2 : 0),
      ) + (prelimScored ? modeBonus.multAdd : 0);

    const economy = evaluateTurnEconomyV7({
      tile: {
        baseChips: baseChipsForEconomy,
        boardMultBonus: dedupedBoardMultBonus,
        category: preClaimTile.category,
        domain: preClaimTile.domain,
        hasAmberTruce: twistBreakdown.respectedAmberTruce,
        hasUhfHalo: preClaimTile.hasUhfHalo,
        isRiggedSolenoid: preClaimTile.isRiggedSolenoid,
        isRivalTarget: preClaimTile.isRivalTarget,
        isWheelhouse: twistBreakdown.hitRivalWheelhouse,
      },
      clue,
      resolution,
      turnNumber: this.turnNumber,
      answerTimeSec,
      currentStreak: couchDirector ? couchDirector.getStreak(couchPodiumIdx) : this.currentStreak,
      playerMatchScore: prevPlayerScore,
      rivalMatchScore: prevOpponentScore,
      rivalExpectedMatchScore: this.rivalExpectedMatchScore,
      rivalRole: rivalProfile.role,
      waiver: effectiveWaiver,
      equippedRelics: effectiveRelics,
      activeCoupRegime: save.activeCoupRegime,
      contrabandTrunkCash: save.contrabandTrunkCash,
      grudgeBountyPool: save.grudgeBountyPool,
      claimedDomainsThisMatch: Array.from(this.claimedDomainsInMatch),
      correctCountBeforeTurn: this.correctCountInMatch,
      pocketedCanaryThisMatch: this.pocketedCanaryThisMatch,
      activeCanaryTurn,
      boothArrestsThisMatch: this.boothArrestsInMatch,
      juryBoonChips: this.activeJuryBallot?.boonChipsPerTurn ?? 0,
      juryBaneMultPenalty: this.activeJuryBallot?.baneMultPenalty ?? 0,
      chainMultBonus: prelimScored ? chainEval.multBonusAdd : 0,
      isFinale: this.activeBlueprint.isFinale,
      allowFinaleJackpot: this.turnNumber >= this.totalTurnsInCurrentMatch - 1,
    });

    const modeBonusCash = economy.scored ? modeBonus.bonusCash : Math.max(0, modeBonus.bonusCash);
    const chainFlatBonusCash = economy.scored ? chainEval.totalChainFlatCash : 0;
    const actualModeSteal = economy.scored
      ? Math.min(modeBonus.rivalStealCash, prevOpponentScore)
      : 0;
    const tileScreenPt = this.getTileScreenCoordinates(tileIdx);

    const twists = this.getLiveTwistsEngine();
    const topoUnlock = twists?.unlockTopologyAfterClaim(
      tileIdx,
      this.board.getTiles() as never,
      economy.scored,
      true,
    );
    if (topoUnlock && topoUnlock.unlockedIndices.length > 0) {
      for (const uIdx of topoUnlock.unlockedIndices) {
        this.board.triggerTrilonFlip(uIdx, 0.04, 0.44);
      }
      this.board.refreshAllTilePlaques();
    }
    this.syncBoardSpotlightBeams();

    // v13 Rebound Pot Law: scoop full pot on HIT; drop FULL tile value into Live Rebound Pot on MISS ($0 deducted!)
    let reboundScoopedCash = 0;
    let tilePotDropCash = 0;
    if (economy.scored && this.reboundPot.hasActivePot()) {
      const winnerSide = couchDirector && couchPodiumIdx === 1 ? 'RIGHT' : 'LEFT';
      const winnerLabel = couchDirector ? couchDirector.getActivePlayer().name : 'YOU';
      reboundScoopedCash = this.reboundPot.scoopPot(winnerSide, winnerLabel);
    } else if (!economy.scored) {
      tilePotDropCash = baseChipsForEconomy;
      this.reboundPot.addMissToPot(tilePotDropCash);
    }

    // Update live match counters & feat trophies with exact 1:1 net score delta (ZERO banked deduction on miss!)
    const antiWallUnderdogBonus =
      !this.isDailyBroadcast &&
      !this.isQuickPlay &&
      this.activeAntiWallMercy?.active &&
      economy.scored &&
      economy.netCashDelta > 0
        ? Math.round((economy.netCashDelta * this.activeAntiWallMercy.underdogBonusRatio) / 25) * 25
        : 0;
    const rawTurnGain = economy.scored
      ? economy.netCashDelta +
        antiWallUnderdogBonus +
        modeBonusCash +
        actualModeSteal +
        reboundScoopedCash +
        chainFlatBonusCash
      : 0;
    const totalTurnGain = Math.max(0, rawTurnGain);
    if (couchDirector && couchPodiumIdx === 1) {
      this.rivalMatchScore = prevPlayerScore + totalTurnGain;
      if (actualModeSteal > 0) {
        this.playerMatchScore = Math.max(0, this.playerMatchScore - actualModeSteal);
      }
    } else {
      this.playerMatchScore = prevPlayerScore + totalTurnGain;
      if (actualModeSteal > 0) {
        this.rivalMatchScore = Math.max(0, this.rivalMatchScore - actualModeSteal);
        this.cpuTiltTurnsRemaining = 2;
      }
    }
    if (couchDirector) {
      couchDirector.recordTurnOutcome({
        podium: couchPodiumIdx,
        correct: economy.scored,
        cashDelta: 0,
      });
      couchDirector.setCash(0, this.playerMatchScore);
      couchDirector.setCash(1, this.rivalMatchScore);
      this.currentStreak = couchDirector.getStreak(couchPodiumIdx);
    } else {
      this.currentStreak = economy.nextStreak;
    }
    this.maxStreakInMatch = Math.max(this.maxStreakInMatch, this.currentStreak);
    this.lastAnswerMissedInMatch = !economy.scored;

    // Persist Historical Career Stats per clue + lifeline conversion ROI!
    recordClueAttemptStatV8({
      category: preClaimTile.category,
      toyId: this.activeToyId,
      cardStyle: this.activeCardStyleInTurn,
      isCorrect: economy.scored,
      responseMs: Math.round(answerTimeSec * 1000),
      cashEarned: Math.max(0, totalTurnGain),
      usedFiftyFifty: this.activeTurnLifelineUsed === 'FIFTY_FIFTY',
      usedAudiencePoll: this.activeTurnLifelineUsed === 'AUDIENCE_POLL',
      usedFreeSwap: this.activeTurnLifelineUsed === 'FREE_SWAP',
    });
    this.activeTurnLifelineUsed = null;

    // Award SAFE_CRACKER strictly on WINNING a $500+ Locked Gold Vault or Brass-Key Safe!
    if (
      economy.scored &&
      (preClaimTile.tvTwist === 'LOCKED_VAULT' ||
        preClaimTile.keyholderProtectedTurns > 0 ||
        (preClaimTile.baseChips >= 500 && this.activeUnlockTopology === 'KEY_AND_SAFE'))
    ) {
      this.crackedVaultOrSafeInMatch = true;
      recordVaultCrackedStatV8();
    }
    if (
      economy.scored &&
      this.turnNumber === this.totalTurnsInCurrentMatch &&
      Math.abs(prevPlayerScore - this.rivalMatchScore) <= 950
    ) {
      this.wonClutchTurn10InMatch = true;
    }
    this.cleanBonusCashInMatch += economy.cleanSideDividend;
    this.contrabandBonusCashInMatch += economy.contrabandSideCut;

    if (this.isDailyBroadcast) {
      const effectiveTwist =
        this.activeSecretSquareBonusMult > 0
          ? 'SECRET_SQUARE'
          : preClaimTile.tvTwist;
      this.dailyTileHistory.push(
        classifyDailyTileOutcomeV7({
          scored: economy.scored,
          tvTwist: effectiveTwist,
          tvTwistV9: preClaimTile.tvTwistV9,
          selectedToy: this.activeToyId,
        }),
      );
    }

    // Scouting Notebook Discovery when Player hits an unscouted Weak Spot!
    if (economy.scored && this.discoverRivalWeakCategory(this.activeBlueprint.rivalId, preClaimTile.category)) {
      const friendlyCat = getFriendlyCategoryLabelV7(preClaimTile.category);
      this.pendingDiscoveryBannerText = `💡 WEAK SPOT FOUND: ${friendlyCat}! (+0.5× SAVED TO NOTEBOOK)`;
      this.announcer.onScoutingDiscovery({
        rivalId: this.activeBlueprint.rivalId,
        category: preClaimTile.category,
        kind: 'WEAK',
      });
    } else if (
      topoUnlock?.keyProtectedSafeIdx !== null &&
      topoUnlock?.keyProtectedSafeIdx !== undefined
    ) {
      this.announcer.onClassicTvTwist('BRASS_KEY', {
        rivalId: this.activeBlueprint.rivalId,
        category: preClaimTile.category,
      });
    }

    if (economy.scored) {
      this.correctCountInMatch += 1;
      this.claimedDomainsInMatch.add(preClaimTile.domain);
      if (this.isBlitzPhase) {
        this.blitzCorrectCount += 1;
        if (this.blitzCorrectCount >= 2) {
          this.earnedTrophiesInMatch.add('trophy_s3_25');
        }
      }
      this.checkContraptionFeatTrophies(clue, resolution);

      // Live Showband Reactions & 3D APPLAUSE Lightbox on Lead Changes, Jackpots & Streaks!
      const tookLead =
        prevPlayerScore <= this.rivalMatchScore && this.playerMatchScore > this.rivalMatchScore;
      if (modeBonusCash >= 500) {
        this.playBandReactionSafe('LINE_JACKPOT');
        this.triggerApplauseSign(3.0);
      } else if (tookLead && this.turnNumber >= 2) {
        this.playBandReactionSafe('LEAD_CHANGE');
        this.triggerApplauseSign(2.4);
      } else if (this.currentStreak >= 3) {
        this.playBandReactionSafe('HOT_STREAK');
        this.triggerApplauseSign(2.4);
      }

      // Pulse 3D Scrabble Circuit Connector Bars + Kinetic 1966 Floating Score Popup!
      if (chainEval.clusterSize >= 2) {
        this.board.pulseScrabbleChainCluster(chainEval.clusterIndices, activeClaimOwner, 2.2);
        if (chainEval.clusterSize >= 4 && !save.settings.reducedMotion) {
          this.focusCameraOnTile(tileIdx, 0.07);
        }
        this.vfx.burstLivingColorConfetti(
          chainEval.clusterSize >= 4 ? 'JACKPOT' : 'MEDIUM',
          tileScreenPt,
        );
      }
      const chainVfxSubtitle = chainEval.isIslandMerge
        ? `⚡ BRIDGE MERGE · ${chainEval.clusterSize}-CHAIN! ${chainEval.multiplier}×`
        : chainEval.clusterSize >= 2
          ? chainEval.clusterSize >= 6
            ? '🔗 STUDIO BLACKOUT · 3.0×!'
            : `🔗 ${chainEval.clusterSize}-CHAIN! ${chainEval.multiplier}×${reboundScoopedCash > 0 ? ' · 🪙 POT!' : ''}`
          : reboundScoopedCash > 0
            ? `🪙 POT SCOOPED +$${reboundScoopedCash.toLocaleString()}!`
            : topoUnlock?.keyProtectedSafeIdx !== null && topoUnlock?.keyProtectedSafeIdx !== undefined
              ? '🗝️ SAFE UNLOCKED · 1-TURN SHIELD!'
              : this.currentStreak >= 2
                ? `🔥 ${this.currentStreak}× HOT STREAK`
                : getFriendlyCategoryLabelV7(preClaimTile.category);

      this.vfx.spawnFloatingScorePop(
        tileScreenPt.xPx,
        tileScreenPt.yPx,
        totalTurnGain >= 0
          ? `+$${totalTurnGain.toLocaleString()}`
          : `-$${Math.abs(totalTurnGain).toLocaleString()}`,
        chainVfxSubtitle,
        totalTurnGain >= 450 || chainEval.clusterSize >= 3 ? 'JACKPOT' : 'PEACOCK',
      );
      if (totalTurnGain >= 450 || this.currentStreak >= 3 || chainEval.clusterSize >= 3) {
        this.vfx.flashStudioAudienceBulbs({ count: 12, durationMs: 800 });
      }

      // Unlock any adjacent 🔒 LOCKED_VAULT tiles (or all vaults on a 2+ streak) with 1-Turn Vault Shield!
      const vaultUnlock = this.board.unlockAdjacentVaults(tileIdx, this.currentStreak);
      if (vaultUnlock.unlockedTileIndices.length > 0) {
        const maybeVaultSfx = (
          this.audio as unknown as { playVaultUnlock?: () => void }
        ).playVaultUnlock;
        if (typeof maybeVaultSfx === 'function') {
          maybeVaultSfx.call(this.audio);
        } else {
          this.audio.playTrophyUnlockChime();
        }
        void this.audio.voices.playPoolVoice('POOL_GOLD_VAULT', { minCooldownMs: 2500 });
        this.engine.triggerStageCelebrationWave(2.4);
        this.vfx.burstSpotlightBeams('MEDIUM');
        this.vfx.burstLivingColorConfetti('MEDIUM', tileScreenPt);
        this.announcer.onLockedVaultCrack({
          rivalId: this.activeBlueprint.rivalId,
          vaultTriggerReason:
            vaultUnlock.triggerReason === 'STREAK_UNLOCK' ? 'STREAK_UNLOCK' : 'ADJACENT_WIN',
        });
      } else if (modeBonus.bannerHeadline) {
        this.board.triggerMarqueeCelebration(1.5);
        this.engine.triggerStageCelebrationWave(2.4);
        this.vfx.burstSpotlightBeams('MEDIUM');
        this.vfx.burstLivingColorConfetti('MEDIUM', tileScreenPt);
        if (actualModeSteal > 0 && modeBonus.mode === 'CONCENTRATION_PRIZE_MATCH') {
          void this.audio.voices.playCue('VO_TWIST_PRIZE_MATCH_STEAL');
        }
        if (modeBonus.mode === 'PRESS_YOUR_LUCK_GREMLIN') {
          this.announcer.onGremlinPassSpins({
            rivalId: this.activeBlueprint.rivalId,
            cashDelta: modeBonusCash + actualModeSteal,
          });
        } else if (modeBonus.mode === 'BIG_WHEEL_SHOWCASE') {
          this.announcer.onBigWheelSpin({
            rivalId: this.activeBlueprint.rivalId,
            cashDelta: modeBonusCash + actualModeSteal,
            isJackpot: true,
          });
        } else {
          this.announcer.onBoardModeHighlight(modeBonus.mode, {
            rivalId: this.activeBlueprint.rivalId,
            cashDelta: modeBonusCash + actualModeSteal,
          });
        }
        this.ui.showLiveToast(
          modeBonusCash < 0 ? modeBonus.bannerHeadline : modeBonus.bannerHeadline,
          modeBonusCash < 0 ? 'crimson' : 'emerald',
          2800,
        );
      } else {
        this.announcer.evaluateMatchStateTransition({
          turnNumber: this.turnNumber,
          totalTurns: this.totalTurnsInCurrentMatch,
          playerCash: this.playerMatchScore,
          rivalCash: this.rivalMatchScore,
          streak: this.currentStreak,
          rivalId: this.activeBlueprint.rivalId,
          stageId: this.activeBlueprint.stageId,
          lastCategory: preClaimTile.category,
          isDailyBroadcast: this.isDailyBroadcast,
        });
      }
    } else if (modeBonus.bannerHeadline && modeBonusCash !== 0) {
      // Surface Eye-Guess Trap (-$100) banner even when clue is missed!
      this.ui.showLiveToast(modeBonus.bannerHeadline, 'crimson', 2600);
    }

    if (economy.scored) {
      this.setStudioSignAndCrowd('APPLAUSE', totalTurnGain >= 450 ? 'OVATION' : 'IDLE', 2200);
      this.engine.setStageCharacterPoses('APPLAUDING', 'CELEBRATING', 2.8);
      if (this.currentStreak >= 2) {
        this.engine.triggerStageCelebrationWave(this.currentStreak >= 3 ? 2.8 : 2.0);
        this.vfx.burstSpotlightBeams(this.currentStreak >= 3 ? 'JACKPOT' : 'MEDIUM');
        this.vfx.burstLivingColorConfetti(
          this.currentStreak >= 3 ? 'JACKPOT' : 'MEDIUM',
          tileScreenPt,
        );
      }
    } else if (resolution.triggeredKlaxon || clue.isKlaxonMyth) {
      this.setStudioSignAndCrowd('LAUGH', 'LAUGH', 2000);
      this.engine.setStageCharacterPoses('SUSPENSE', 'SWEATING', 2.6);
    } else {
      this.setStudioSignAndCrowd('JACKPOT', 'SYMPATHY', 1700);
      this.engine.setStageCharacterPoses('SUSPENSE', 'SWEATING', 2.6);
    }

    // Play Post-Answer Showband Bloom / Klaxon if not already fired on pad flash + Shepard Cascade Ticks!
    if (!this.playedRevealOnPadThisTurn || resolution.triggeredKlaxon) {
      this.audio.playAnswerReveal(economy.scored, resolution.triggeredKlaxon);
    }
    if (economy.turnCash > 0) {
      const steps = Math.min(6, Math.max(2, Math.ceil(economy.turnCash / 160)));
      for (let s = 0; s < steps; s++) {
        window.setTimeout(() => {
          if (!this.disposed && gen === this.matchGenerationId) {
            this.audio.playScoreCascadeTick(s);
          }
        }, 160 + s * 64);
      }
    }

    const postEmotion: PortraitEmotionV7 =
      economy.scored && economy.turnCash >= 350
        ? 'RATTLED'
        : this.boothTellActive
          ? 'TELL'
          : 'POISED';
    this.syncTopBroadcastBug(postEmotion);

    // High-Contrast ~2.3s "WHY IT'S RIGHT + $CASH" Reveal Drawer (~0.9s Turbo, 0ms tap-to-skip!)
    const theaterDwellMs = this.turboModeEnabled
      ? 900
      : save.settings.reducedMotion
        ? 2100
        : 2300;
    const postAhaFactoid =
      this.activeToyId === 'TOY_07_MAIL_SORTER' && clue.sorter
        ? clue.sorter.items
            .slice(0, 4)
            .map(
              (it) =>
                `${it.label}: ${it.chute === 0 ? clue.sorter!.chuteALabel : clue.sorter!.chuteBLabel}`,
            )
            .join(' · ')
        : clue.ahaFactoid;
    const flavorEval = evaluatePostAnswerFlavorV8({
      clue,
      resolution,
      responseTimeSec: answerTimeSec,
      reboundScoopedCash,
      playerStreak: this.currentStreak,
      rivalName: couchDirector ? couchDirector.getOpponentPlayer().name : rivalProfile.name,
      toyId: this.activeToyId,
    });
    const triggeredPopularMythKlaxon =
      !economy.scored && Boolean(resolution.triggeredKlaxon || clue.isKlaxonMyth);

    // Varied Non-Repeating Integrated Voice Acting on Post-Answer Reveal!
    const isSpecialFlavorCue =
      flavorEval.suggestedVoiceCue === 'VO_DIAL_BULLSEYE' ||
      flavorEval.suggestedVoiceCue === 'VO_DIAL_NEAR_MISS' ||
      flavorEval.suggestedVoiceCue === 'VO_SHUTTER_EARLY_JACKPOT';
    if (triggeredPopularMythKlaxon) {
      this.audio.showpieceFoley.playPopularMythKlaxonSiren();
      void this.audio.voices.playMythKlaxonCall();
    } else if (isSpecialFlavorCue && flavorEval.suggestedVoiceCue) {
      void this.audio.voices.playCue(flavorEval.suggestedVoiceCue);
    } else if (reboundScoopedCash > 0 && economy.scored) {
      void this.audio.voices.playPoolVoice('POOL_REBOUND_SCOOP');
    } else if (economy.scored && answerTimeSec <= 3.6) {
      void this.audio.voices.playPoolVoice('POOL_QUICK_DRAW');
    } else if (
      economy.scored &&
      prevPlayerScore <= prevOpponentScore &&
      prevPlayerScore + totalTurnGain > prevOpponentScore &&
      this.turnNumber >= 3
    ) {
      void this.audio.voices.playPoolVoice('POOL_COMEBACK');
    } else if (economy.scored && this.currentStreak >= 3) {
      if (this.currentStreak === 4) {
        void this.audio.voices.playRivalChampionVoice(
          this.activeBlueprint.rivalId,
          'RESPECT',
          { minCooldownMs: 3200 },
        );
      } else {
        void this.audio.voices.playPoolVoice('POOL_STREAK_HOT');
      }
    } else if (economy.scored) {
      void this.audio.voices.playHostRightQuip();
    } else {
      void this.audio.voices.playHostWrongQuip();
    }

    const hostReveal = this.resolveHostAnswerReveal({
      correct: economy.scored,
      cashWon: Math.max(0, totalTurnGain),
      streak: this.currentStreak,
      rivalName: rivalProfile.name,
      wasFinalWager: false,
      seed: clue.qid + this.turnNumber * 23,
    });
    const extraDelta = totalTurnGain - economy.netCashDelta;
    const extraBonusLabel =
      extraDelta > 0
        ? `+$${extraDelta.toLocaleString()}`
        : extraDelta < 0
          ? `-$${Math.abs(extraDelta).toLocaleString()}`
          : undefined;

    this.vfx.clearTransientPopups({ preserveScorePops: true });
    if (triggeredPopularMythKlaxon) {
      await flashPopularMythKlaxonV8(this.uiRoot, {
        chosenTrapText: resolution.chosenSummary || 'Popular Dinner-Table Myth',
        trueAnswerText: clue.choices[clue.answerIdx],
        ahaFactoid: postAhaFactoid,
        wittyCallout: flavorEval.wittyHostLine,
        reducedMotion: save.settings.reducedMotion,
      });
      if (this.disposed || gen !== this.matchGenerationId) return;
    }

    const postAnswerChainBadges = this.buildPostAnswerChainBadgesV13({
      scored: economy.scored,
      chainEval,
      reboundScoopedCash,
      tilePotDropCash,
      potTotalNow: this.reboundPot.getPotCash(),
      rivalFirstName: rivalProfile.name.split(' ')[0] ?? rivalProfile.name,
      isCouchMode: Boolean(couchDirector),
    });

    await this.ui.playPostAnswerTheater({
      resolution,
      ahaFactoid: postAhaFactoid,
      economy,
      totalTurnNetCash: totalTurnGain,
      extraBonusLabel,
      dwellMs: theaterDwellMs,
      turboMode: this.turboModeEnabled,
      discoveryCallout: this.pendingDiscoveryBannerText ?? undefined,
      chainBreakdownBadges: postAnswerChainBadges,
      hostQuip: flavorEval.wittyHostLine || hostReveal.hostQuip,
      hostMood: hostReveal.mood,
    });
    if (this.disposed || gen !== this.matchGenerationId) return;

    // Bonus TV Twist Stages Earned on Claim (`PRESS_LUCK_SPIN` / `PRESS_YOUR_LUCK_GREMLIN` or Row-Sweep `BIG_WHEEL_SHOWCASE`)!
    const earnedGremlinSpins =
      economy.scored && preClaimTile.tvTwist === 'PRESS_LUCK_SPIN'
        ? Math.max(2, modeBonus.earnedGremlinSpins ?? 2)
        : economy.scored
          ? (modeBonus.earnedGremlinSpins ?? 0)
          : 0;

    if (earnedGremlinSpins > 0) {
      const activePurseBefore =
        couchDirector && couchPodiumIdx === 1 ? this.rivalMatchScore : this.playerMatchScore;
      const opponentPurseBefore =
        couchDirector && couchPodiumIdx === 1 ? this.playerMatchScore : this.rivalMatchScore;
      void this.audio.voices.playPoolVoice('POOL_LIGHT_BOARD', { minCooldownMs: 2500 });
      const gremlinRes = await this.twistTheater.playPressYourLuckGremlinBoard({
        spinsEarned: earnedGremlinSpins,
        playerCash: activePurseBefore,
        rivalCash: opponentPurseBefore,
        rivalName: couchDirector ? couchDirector.getOpponentPlayer().name : rivalProfile.name,
        seed: (this.activeMatchSeedOffset + this.turnNumber * 37 + tileIdx) >>> 0,
        onBounceTick: () => this.audio.playSplitFlapTick(),
        onGremlinZonk: () => this.playGremlinZonkSfx(),
      });
      if (this.disposed || gen !== this.matchGenerationId) return;

      if (couchDirector && couchPodiumIdx === 1) {
        this.rivalMatchScore = Math.max(0, this.rivalMatchScore + gremlinRes.netCashDelta);
        if (gremlinRes.rivalCashDelta !== 0) {
          this.playerMatchScore = Math.max(0, this.playerMatchScore + gremlinRes.rivalCashDelta);
        }
        couchDirector.setCash(0, this.playerMatchScore);
        couchDirector.setCash(1, this.rivalMatchScore);
      } else {
        this.playerMatchScore = Math.max(0, this.playerMatchScore + gremlinRes.netCashDelta);
        if (gremlinRes.rivalCashDelta !== 0) {
          this.rivalMatchScore = Math.max(0, this.rivalMatchScore + gremlinRes.rivalCashDelta);
          if (gremlinRes.rivalCashDelta < 0) this.cpuTiltTurnsRemaining = 2;
        }
        if (couchDirector) {
          couchDirector.setCash(0, this.playerMatchScore);
          couchDirector.setCash(1, this.rivalMatchScore);
        }
      }
      if (gremlinRes.hitGremlin) {
        if (couchDirector) couchDirector.recordGremlinHit(couchPodiumIdx, 0);
        this.announcer.onGremlinZonk({
          rivalId: this.activeBlueprint.rivalId,
          rivalName: rivalProfile.name,
          victim: 'PLAYER',
        });
        this.ui.hideRivalTurnChyron();
        await this.playGremlinCartoonShowpiece({
          isPlayerVictim: true,
          victimName: couchDirector ? couchDirector.getActivePlayer().name : 'YOU',
          scoreBefore: gremlinRes.gremlinScoreBefore ?? activePurseBefore,
          cashLost:
            gremlinRes.gremlinZapLoss !== undefined
              ? gremlinRes.gremlinZapLoss
              : Math.abs(gremlinRes.netCashDelta),
        });
        if (this.disposed || gen !== this.matchGenerationId) return;
      } else if (gremlinRes.netCashDelta > 0 || gremlinRes.passedSpinsToRival > 0) {
        this.dodgedGremlinInMatch = true;
        recordGremlinSurvivedStatV8();
      }
      this.syncTopBroadcastBug();

      // If Player passed spins to the Champion (or opposing 2P Couch podium), play them live!
      if (gremlinRes.passedSpinsToRival > 0) {
        if (couchDirector) {
          const oppIdx: 0 | 1 = couchPodiumIdx === 1 ? 0 : 1;
          const oppName = couchDirector.getOpponentPlayer().name;
          const oppBefore = oppIdx === 1 ? this.rivalMatchScore : this.playerMatchScore;
          const activeCashNow = couchPodiumIdx === 1 ? this.rivalMatchScore : this.playerMatchScore;
          void this.audio.voices.playCue('VO_TWIST_LIGHT_BOARD_PASS');
          this.ui.showLiveToast(
            `⚡ PASSED ${gremlinRes.passedSpinsToRival} LIVE SPIN${gremlinRes.passedSpinsToRival > 1 ? 'S' : ''} TO ${oppName.toUpperCase()}!`,
            'crimson',
            2200,
          );
          const oppPassRes = await this.twistTheater.playPressYourLuckGremlinBoard({
            spinsEarned: gremlinRes.passedSpinsToRival,
            playerCash: oppBefore,
            rivalCash: activeCashNow,
            rivalName: couchDirector.getActivePlayer().name,
            seed: (this.activeMatchSeedOffset + this.turnNumber * 79 + oppIdx * 13) >>> 0,
            onBounceTick: () => this.audio.playSplitFlapTick(),
            onGremlinZonk: () => this.playGremlinZonkSfx(),
          });
          if (this.disposed || gen !== this.matchGenerationId) return;
          if (oppIdx === 1) {
            this.rivalMatchScore = Math.max(0, this.rivalMatchScore + oppPassRes.netCashDelta);
            if (oppPassRes.rivalCashDelta !== 0) {
              this.playerMatchScore = Math.max(0, this.playerMatchScore + oppPassRes.rivalCashDelta);
            }
          } else {
            this.playerMatchScore = Math.max(0, this.playerMatchScore + oppPassRes.netCashDelta);
            if (oppPassRes.rivalCashDelta !== 0) {
              this.rivalMatchScore = Math.max(0, this.rivalMatchScore + oppPassRes.rivalCashDelta);
            }
          }
          couchDirector.setCash(0, this.playerMatchScore);
          couchDirector.setCash(1, this.rivalMatchScore);
          if (oppPassRes.hitGremlin) {
            couchDirector.recordGremlinHit(oppIdx, 0);
            this.syncTopBroadcastBug();
            this.ui.hideRivalTurnChyron();
            await this.playGremlinCartoonShowpiece({
              isPlayerVictim: false,
              victimName: oppName,
              scoreBefore: oppPassRes.gremlinScoreBefore ?? oppBefore,
              cashLost:
                oppPassRes.gremlinZapLoss !== undefined
                  ? oppPassRes.gremlinZapLoss
                  : Math.abs(oppPassRes.netCashDelta),
            });
            if (this.disposed || gen !== this.matchGenerationId) return;
          }
          this.syncTopBroadcastBug();
        } else {
          this.announcer.onGremlinPassSpins({
            rivalId: this.activeBlueprint.rivalId,
            rivalName: rivalProfile.name,
          });
          await this.runCpuPassedOrEarnedGremlinSpins(gremlinRes.passedSpinsToRival, gen, true);
          if (this.disposed || gen !== this.matchGenerationId) return;
        }
      }
    } else if (
      economy.scored &&
      modeBonus.triggerBigWheel &&
      preClaimTile.tvTwist !== 'BIG_WHEEL_SPIN'
    ) {
      void this.audio.voices.playPoolVoice('POOL_BIG_WHEEL');
      const bonusWheel = await this.twistTheater.playBigWheelSpin({
        seed: (this.activeMatchSeedOffset + this.turnNumber * 41 + 103) >>> 0,
        onPegTick: (s) => this.playBigWheelPegTickSfx(s),
      });
      if (this.disposed || gen !== this.matchGenerationId) return;
      await this.applyPlayerBigWheelResult(bonusWheel, tileScreenPt, true);
      if (this.disposed || gen !== this.matchGenerationId) return;
    }

    // 2-Player Couch Pass-and-Play Turn Handoff OR Act III Blind Dual Final Showdown!
    if (couchDirector) {
      const activeCouchCash =
        couchPodiumIdx === 1 ? this.rivalMatchScore : this.playerMatchScore;
      const oppCouchCash =
        couchPodiumIdx === 1 ? this.playerMatchScore : this.rivalMatchScore;
      const couchOfferBundle = this.buildSafeLeadBargainOfferBundle({
        playerCash: activeCouchCash,
        rivalCash: oppCouchCash,
        isCampaign: false,
        isCouch2P: true,
        turnNumber: this.turnNumber,
      });
      if (
        !this.instantBargainOfferedInMatch &&
        this.turnNumber === Math.max(2, Math.floor(this.totalTurnsInCurrentMatch / 2)) &&
        couchOfferBundle !== null
      ) {
        const bargainChoice = await this.runBargainCurtainFlow({
          playerCash: activeCouchCash,
          rivalCash: oppCouchCash,
          rivalScore: oppCouchCash,
          safeLeadDollars: activeCouchCash - oppCouchCash,
          stageOrChapter: couchOfferBundle.stageOrChapter,
          rivalName: couchDirector.getOpponentPlayer().name,
          turnNumber: this.turnNumber,
          isCampaign: false,
          isCouch2P: true,
          activePlayerName: couchDirector.getActivePlayer().name,
          overrideItems: couchOfferBundle.overrideItems,
          luxuryPrize: couchOfferBundle.luxuryPrize,
          livePerkLabel: couchOfferBundle.heroOffer.title,
          livePerkDetail: couchOfferBundle.heroOffer.subtitle,
          reducedMotion: save.settings.reducedMotion,
        });
        if (this.disposed || gen !== this.matchGenerationId) return;
        if (bargainChoice.accepted && bargainChoice.chosenItem) {
          const cost = bargainChoice.chosenItem.costLiveCash;
          const updatedCouchCash = Math.max(0, activeCouchCash - cost);
          if (couchPodiumIdx === 1) {
            this.rivalMatchScore = updatedCouchCash;
          } else {
            this.playerMatchScore = updatedCouchCash;
          }
          couchDirector.setCash(couchPodiumIdx, updatedCouchCash);
          grantShowroomPrizeV9(couchOfferBundle.luxuryPrize.id);
          if (bargainChoice.chosenItem.kind === 'NEXT_TILE_2X') {
            couchDirector.armNextTile2x(couchPodiumIdx);
          } else if (bargainChoice.chosenItem.kind === 'FINAL_WAGER_SHIELD') {
            couchDirector.grantFinalWagerShield(couchPodiumIdx);
          } else {
            couchDirector.addMysteryVaultBonus(couchPodiumIdx, 500);
          }
          recordBargainBoughtStatV8();
          this.syncTopBroadcastBug();
        }
      }

      const step = couchDirector.advanceTurnStep();
      this.turnNumber = step.turnNumber;
      if (step.isFinalShowdownReady) {
        await this.runCouchPartyFinale(gen);
        return;
      }
      void this.audio.voices.playPoolVoice('POOL_COUCH_PASS');
      await couchDirector.playTurnHandoffBanner(
        this.uiRoot,
        step.turnNumber,
        this.totalTurnsInCurrentMatch,
        {
          subtitle: this.reboundPot.hasActivePot()
            ? `🪙 $${this.reboundPot.getPotCash().toLocaleString()} LIVE REBOUND POT ON THE BOARD!`
            : undefined,
          reducedMotion: save.settings.reducedMotion,
          onTapSfx: () => this.audio.playUiTap(),
          onSwooshSfx: () => this.audio.playTileSelect(),
        },
      );
      if (this.disposed || gen !== this.matchGenerationId) return;
      this.announcer.setPhase('BOARD_SELECT');
      this.ui.setBoardModeBanner(this.getActiveRuleBanner());
      this.beginBoardSelectTurn();
      return;
    }

    // Brief sightline breath on the 3D Contraption Board before visible Rival choreography
    await sleepMs(this.turboModeEnabled ? 20 : 120);
    if (this.disposed || gen !== this.matchGenerationId) return;

    // v13 Rebound Shot Cascade: if YOU missed, Rival immediately takes a live Rebound Shot on THAT exact square!
    if (!economy.scored) {
      await this.executeRivalReboundShot(tileIdx, tilePotDropCash, gen);
      if (this.disposed || gen !== this.matchGenerationId) return;
    } else {
      // Mandatory ~1.5s Live Rival Turn Broadcast Chyron & 3D Choreography!
      await this.executeVisibleRivalTurn(gen);
      if (this.disposed || gen !== this.matchGenerationId) return;
    }

    // ------------------------------------------------------------------------
    // True 3-Act Broadcast Escalation:
    //  - Act I (Turns 1–5): Opening Tote Round
    //  - Act II (Turns 6–9): Half-Time Re-Rack + 1.5x Double-Dollars + Snappy ~1.65s Act-Break Bumper!
    //  - Turns 8–9: 2-Turn Solenoid Trapdoor Blitz (`trophy_s3_25` reachable!)
    //  - Act III Climax (Turn 10): Final Broadcast Wager Showdown (Campaign & Quick Show)!
    // ------------------------------------------------------------------------
    if (!this.isDailyBroadcast && this.turnNumber === 5) {
      if (!this.isQuickPlay && this.activeBlueprint.episodeNumber >= 2) {
        this.phase = 'CANARY_BREAK';
        this.audio.setClueSanctuaryActive(true);
        const choice = await this.ui.showCanaryEnvelope(this.activeBlueprint);
        if (this.disposed || gen !== this.matchGenerationId) return;
        this.audio.setClueSanctuaryActive(false);
        if (choice === 'POCKET') {
          this.audio.playWaxSealShatter();
          this.pocketedCanaryThisMatch = true;
          this.canaryPendingNextTurn = true;
        } else {
          this.audio.playRubberStamp();
        }
      }
      // Act I -> Act II Transition: Re-Rack Fresh Wave + Boost Stakes to 1.5x ONCE + Show 1966 Network Act-Break Bumper!
      this.isAct3Showdown = true;
      this.board.setHeaderFasciaText('ACT II · DOUBLE DOLLARS');
      this.board.reRackFreshWave(2);
      twists?.applyAct3DoubleDollarsBoost(this.board.getTiles() as never);
      this.board.refreshAllTilePlaques();
      this.board.triggerMarqueeCelebration(4.0);
      this.syncBoardSpotlightBeams();
      this.setSongChartVariantSafe((this.activeBlueprint.episodeNumber + 1) % 5);
      this.triggerApplauseSign(2.4);
      this.audio.playTileSelect();
      void this.audio.voices.playPoolVoice('POOL_ACT2_BUMPER');

      await this.ui.playActBreakBumper({
        actTitle: '★ ACT II · DOUBLE-DOLLARS & TWISTS! ★',
        headline: 'Fresh Tote Board Re-Racked · 1.5× Boosted Stakes Live!',
        detailLine:
          'Watch for Instant Bargain Turntables, Brass Safe Keys & Control Booth A Tells ahead of Turn 10’s Final Wager!',
        durationMs: save.settings.reducedMotion ? 1350 : 1650,
      });
      if (this.disposed || gen !== this.matchGenerationId) return;

      if (this.activePlayMode === 'EYE_GUESS_MEMORY') {
        this.board.triggerEyeGuessMemoryFlash(2.2);
      }
    }

    // Start Trapdoor Blitz entering Turn 8 so BOTH Turn 8 and Turn 9 are Blitz board turns
    // (making `trophy_s3_25` 2-Blitz-Clues 100% reachable, without re-boosting 1.5x stakes a second time!)
    if (!this.isDailyBroadcast && this.turnNumber === 7) {
      this.isBlitzPhase = true;
      this.board.triggerBlitzReRack();
      this.board.refreshAllTilePlaques();
      this.syncBoardSpotlightBeams();
      this.setSongChartVariantSafe((this.activeBlueprint.episodeNumber + 3) % 5);
      this.audio.playTileSelect();
      this.audio.setTrapdoorBlitzActive(true);
      this.ui.showLiveToast(
        '⚡ TURNS 8 & 9 · LIGHTNING BLITZ RE-RACK BEFORE ACT III FINAL WAGER!',
        'crimson',
        2200,
      );
      await sleepMs(180);
      if (this.disposed || gen !== this.matchGenerationId) return;
    }

    // 1966–1969 Sale of the Century Mid-Show CURTAIN CALL INSTANT BARGAIN Showpiece (Turn 4 or 6, strictly gated on verified Safe Lead!)
    const curSaveForBargain = this.campaign.getState();
    const ownedRelicsForBargain = new Set(curSaveForBargain.equippedRelics.map((r) => r.relicId));
    const multCountForBargain = curSaveForBargain.equippedRelics.filter(
      (eq) => RELIC_CATALOG_V7.find((rc) => rc.relicId === eq.relicId)?.slotKind === 'MULT_DRIVER',
    ).length;
    const eligibleBargains = RELIC_CATALOG_V7.filter(
      (r) =>
        r.ledgerKind === 'CLEAN' &&
        !ownedRelicsForBargain.has(r.relicId) &&
        (r.slotKind !== 'MULT_DRIVER' || multCountForBargain < 2),
    );
    const bargainRelic =
      !this.isQuickPlay && curSaveForBargain.equippedRelics.length < 5 && eligibleBargains.length > 0
        ? eligibleBargains[
            ((this.activeMatchSeedOffset + this.turnNumber * 37) >>> 0) %
              eligibleBargains.length
          ]
        : undefined;
    const soloOfferBundle =
      !this.isDailyBroadcast &&
      !this.instantBargainOfferedInMatch &&
      (this.turnNumber === 4 || this.turnNumber === 6 || this.turnNumber === 7)
        ? this.buildSafeLeadBargainOfferBundle({
            playerCash: this.playerMatchScore,
            rivalCash: this.rivalMatchScore,
            isCampaign: !this.isQuickPlay,
            isCouch2P: false,
            turnNumber: this.turnNumber,
            candidateRelic: bargainRelic
              ? {
                  relicId: bargainRelic.relicId,
                  name: bargainRelic.name,
                  summary: bargainRelic.description,
                }
              : undefined,
          })
        : null;

    if (soloOfferBundle !== null) {
      const bargainChoice = await this.runBargainCurtainFlow({
        playerCash: this.playerMatchScore,
        rivalCash: this.rivalMatchScore,
        rivalScore: this.rivalMatchScore,
        safeLeadDollars: this.playerMatchScore - this.rivalMatchScore,
        stageOrChapter: soloOfferBundle.stageOrChapter,
        rivalName: rivalProfile.name,
        turnNumber: this.turnNumber,
        isCampaign: !this.isQuickPlay,
        candidateRelic: bargainRelic
          ? {
              relicId: bargainRelic.relicId,
              name: bargainRelic.name,
              summary: bargainRelic.description,
            }
          : undefined,
        overrideItems: soloOfferBundle.overrideItems,
        luxuryPrize: soloOfferBundle.luxuryPrize,
        livePerkLabel: soloOfferBundle.heroOffer.title,
        livePerkDetail: soloOfferBundle.heroOffer.subtitle,
        reducedMotion: curSaveForBargain.settings.reducedMotion,
      });
      if (this.disposed || gen !== this.matchGenerationId) return;

      if (bargainChoice.accepted && bargainChoice.chosenItem) {
        const item = bargainChoice.chosenItem;
        if (this.playerMatchScore >= item.costLiveCash) {
          this.playerMatchScore = Math.max(0, this.playerMatchScore - item.costLiveCash);
          grantShowroomPrizeV9(soloOfferBundle.luxuryPrize.id);
          if (item.kind === 'GOLD_PROP' && item.relicId && !this.isQuickPlay) {
            this.campaign.purchaseOrEquipRelic(item.relicId, 'GILDED', undefined, true);
          } else if (item.kind === 'GOLD_PROP') {
            this.cleanBonusCashInMatch += 500;
          } else if (item.kind === 'NEXT_TILE_2X') {
            this.pendingNextTurnWheelMult = Math.min(4.0, this.pendingNextTurnWheelMult * 2.0);
          } else if (item.kind === 'FREEZE_RIVAL') {
            this.rivalFrozenTurnsRemaining += 1;
          } else if (item.kind === 'FINAL_WAGER_SHIELD') {
            this.finalWagerShieldArmedInMatch = true;
          }
          recordBargainBoughtStatV8();
          this.vfx.burstLivingColorConfetti('MEDIUM');
          this.syncTopBroadcastBug();
          this.ui.showLiveToast(
            `INSTANT BARGAIN CLAIMED: ${soloOfferBundle.luxuryPrize.title.toUpperCase()} + ${item.title.toUpperCase()}!`,
            'emerald',
            3800,
          );
        }
      }
    }

    if (this.turnNumber >= this.totalTurnsInCurrentMatch) {
      await this.finishMatchCeremony(gen);
      return;
    }

    this.turnNumber += 1;
    // Act III Climax: Turn-10 FINAL BROADCAST WAGER in Campaign & Quick Show!
    if (!this.isDailyBroadcast && this.turnNumber === this.totalTurnsInCurrentMatch) {
      await this.runAct3FinalBroadcastWager(gen);
      return;
    }

    this.announcer.setPhase('BOARD_SELECT');
    const rb = this.getActiveRuleBanner();
    this.ui.setBoardModeBanner(rb);
    this.beginBoardSelectTurn();
  }

  private async runAct3FinalBroadcastWager(gen: number): Promise<void> {
    if (this.disposed || gen !== this.matchGenerationId) return;
    this.isFinalWagerPhase = true;
    this.isBlitzPhase = false;
    this.audio.setTrapdoorBlitzActive(false);
    this.ui.hideRivalTurnChyron();
    this.ui.setBoardModeBanner(null);

    const save = this.campaign.getState();
    const rivalId = this.activeBlueprint.rivalId;
    const rivalProfile = CAST_PROFILES_V7[rivalId] ?? CAST_PROFILES_V7.CARMEN_DELGADO;
    const notebook = this.getOrInitRivalNotebook(rivalId);

    // Choose a dramatic Final Broadcast Wager category & championship 4-choice clue!
    const allowedFinalCategories = this.corpus.resolveAllowedCategories({
      vibePackId: this.isDailyBroadcast ? undefined : this.activeBoothConfig?.vibePackId,
      vetoedCategories: this.isDailyBroadcast
        ? undefined
        : this.activeBoothConfig?.vetoedCategories,
      isDailyBroadcast: false,
    });
    const finalCatPool =
      allowedFinalCategories.length > 0 ? allowedFinalCategories : ALL_CATEGORIES_V7;
    const catSeed =
      ((this.activeMatchSeedOffset + this.activeBlueprint.episodeNumber * 13 + 5) >>> 0) %
      finalCatPool.length;
    const finalCategory = finalCatPool[catSeed] ?? 'DYNASTIES';
    const diffMode = save.settings.difficultyMode ?? 'PRIMETIME_NORMAL';
    const epNum = Math.max(1, this.activeBlueprint.episodeNumber || 1);
    const isPrimetimeCampaignRamp =
      diffMode === 'PRIMETIME_NORMAL' && !this.isQuickPlay && !this.isDailyBroadcast;
    let finalMinDiff: DifficultyTierV7 = 4;
    let finalMaxDiff: DifficultyTierV7 = 5;
    let finalPreferredDiffs: DifficultyTierV7[] = [4, 5];
    let finalWeights: Partial<Record<DifficultyTierV7, number>> = { 4: 65, 5: 35 };

    if (diffMode === 'MATINEE_EASY') {
      finalMinDiff = 2;
      finalMaxDiff = 3;
      finalPreferredDiffs = [2, 3];
      finalWeights = { 2: 65, 3: 35 };
    } else if (isPrimetimeCampaignRamp && epNum <= 3) {
      finalMinDiff = 2;
      finalMaxDiff = 3;
      finalPreferredDiffs = [2, 3];
      finalWeights = { 2: 60, 3: 40 };
    } else if (isPrimetimeCampaignRamp && epNum <= 7) {
      finalMinDiff = 3;
      finalMaxDiff = 4;
      finalPreferredDiffs = [3, 4];
      finalWeights = { 3: 60, 4: 40 };
    } else if (diffMode === 'MASTERMIND') {
      finalMinDiff = 4;
      finalMaxDiff = 5;
      finalPreferredDiffs = [4, 5];
      finalWeights = { 4: 45, 5: 55 };
    }

    const draw = this.corpus.drawClueForTurn({
      category: finalCategory,
      minDifficulty: finalMinDiff,
      maxDifficulty: finalMaxDiff,
      preferredDifficulties: finalPreferredDiffs,
      difficultyWeights: finalWeights,
      preferredToyId: 'TOY_01_KNIFE_SWITCH',
      preferredCardStyle: 'CLASSIC_CUE',
      excludeTwoPaddle: true,
      forceClassicFourChoice: true,
      isBlitz: false,
      vibePackId: this.isDailyBroadcast ? undefined : this.activeBoothConfig?.vibePackId,
      vetoedCategories: this.isDailyBroadcast
        ? undefined
        : this.activeBoothConfig?.vetoedCategories,
      recentEntities: [...save.recentEntityKeys, ...this.seenEntitiesInMatch],
    });
    const finalClue = draw.clue;
    this.seenEntitiesInMatch.push(finalClue.canonicalEntityKey);

    const effectiveWaiver = !this.isDailyBroadcast && !this.isQuickPlay ? save.waiver : null;
    const effectiveRelics = !this.isDailyBroadcast && !this.isQuickPlay ? save.equippedRelics : [];
    const finalPreTurnAssist = evaluatePreTurnRelicHooksV7(
      finalClue,
      10,
      effectiveWaiver,
      effectiveRelics,
    );
    const armedFinalWheelMult = Math.max(1.0, this.pendingNextTurnWheelMult);
    this.pendingNextTurnWheelMult = 1.0;

    this.syncTopBroadcastBug('POISED');
    this.playBandReactionSafe('CLUTCH_POINT');
    this.board.triggerMarqueeCelebration(4.0);
    void this.audio.voices.playPoolVoice('POOL_ACT3_WAGER');

    // Step 1: Dramatic 1966 FINAL BROADCAST WAGER Stage Card ($500 House Grudge Floor!)
    const maxPlayerWager = Math.max(500, this.playerMatchScore);
    const wagerIntro = this.resolveHostQuestionIntro({
      category: finalClue.category,
      cashValue: maxPlayerWager,
      actNumber: 3,
      isClutch: true,
      rivalName: rivalProfile.name,
      seed: finalClue.qid + 99,
    });

    const chosenPlayerWager = await this.ui.playFinalBroadcastWagerStage({
      episodeCode: this.isQuickPlay ? 'QUICK SHOW' : this.activeBlueprint.code,
      category: finalClue.category,
      playerCash: this.playerMatchScore,
      rivalCash: this.rivalMatchScore,
      rivalId,
      maxWager: maxPlayerWager,
      isScoutedWeak: notebook.revealedWeak.includes(finalClue.category),
      isScoutedStrong: notebook.revealedStrong.includes(finalClue.category),
      hostPromptLine: `Grant Bellamy: “${wagerIntro.hostLine}”`,
      onWagerTickSfx: () => this.audio.playDialDetent(),
      onLockInSfx: () => this.audio.playRubberStamp(),
    });
    if (this.disposed || gen !== this.matchGenerationId) return;

    // Step 2: Open the Final Showdown Clue with Player-Selected 5-Speed Clock (or NO TIMER)!
    this.phase = 'QUESTION_OPEN';
    this.announcer.setPhase('QUESTION_OPEN');
    this.pipMonitor.hide();
    this.audio.voices.stopCurrentVoice(0.05);
    this.activeClue = finalClue;
    this.activeToyId = 'TOY_01_KNIFE_SWITCH';
    this.activeCardStyleInTurn = 'CLASSIC_CUE';
    this.activeTurnLifelineUsed = null;
    this.isAnswerLockingIn = false;
    this.prunedChoiceIndicesInTurn =
      finalPreTurnAssist.autoPruneChoiceIdx !== null ? [finalPreTurnAssist.autoPruneChoiceIdx] : [];
    const rawFinalSec = resolveQuestionTimerSecondsV8(save.settings.questionTimerMode);
    const configuredFinalSec = rawFinalSec === 30 ? 35 : rawFinalSec;
    if (configuredFinalSec === null) {
      this.activeNoTimerInTurn = true;
      this.remainingClueSec = Number.POSITIVE_INFINITY;
    } else {
      this.activeNoTimerInTurn = false;
      this.remainingClueSec = configuredFinalSec;
    }
    const finalClockDisplay = configuredFinalSec ?? 35;
    this.lastTickedWholeSec = 99;
    this.clueOpenedAtMs = performance.now();
    this.playedRevealOnPadThisTurn = false;

    this.engine.setCardApertureOpen(true);
    this.audio.setClueSanctuaryActive(true);
    this.ui.showTopBroadcastBug(true, false);

    const clueHostIntro = this.resolveHostQuestionIntro({
      category: finalClue.category,
      cashValue: chosenPlayerWager,
      actNumber: 3,
      isClutch: true,
      rivalName: rivalProfile.name,
      seed: finalClue.qid + 17,
    });

    const toyMountEl = this.ui.openQuestionChassis({
      clue: finalClue,
      baseChips: chosenPlayerWager,
      liveMultPreview: armedFinalWheelMult,
      countdownSeconds: finalClockDisplay,
      totalCountdownSeconds: finalClockDisplay,
      noTimerMode: this.activeNoTimerInTurn,
      isWheelhouse: notebook.revealedWeak.includes(finalClue.category),
      tvTwist: 'SECRET_SQUARE',
      fiftyFiftyAvailable: this.fiftyFiftyAvailableInMatch,
      audiencePollAvailable: this.audiencePollAvailableInMatch,
      freeSwapAvailable: false,
      onUseFiftyFifty: () => this.handleUseFiftyFiftyLifeline(),
      onUseAudiencePoll: () => this.handleUseAudiencePollLifeline(),
      plainMicroTip: getQuestionPlainMicroTipV8('TOY_01_KNIFE_SWITCH', 'CLASSIC_CUE'),
      onOpenQuestionCoach: () => {
        void this.handleOpenQuestionCoachOnDemand();
      },
      isMatchPointTurn: true,
      isAct3Showdown: true,
      isFinalWager: true,
      hostIntroLine: clueHostIntro.hostLine,
      hostMood: 'INTENSE',
    });

    this.disposeActiveContraption();
    let pendingFinalChoiceLabel = 'Your Final Answer';
    const captureFinalChoice = (ev: Event): void => {
      const btn = (ev.target as HTMLElement | null)?.closest<HTMLElement>('[data-choice-idx]');
      if (btn && btn.dataset.choiceIdx !== undefined) {
        const letter = ['Choice A', 'Choice B', 'Choice C', 'Choice D'][
          Number(btn.dataset.choiceIdx)
        ];
        if (letter) pendingFinalChoiceLabel = letter;
      }
    };
    toyMountEl.addEventListener('pointerdown', captureFinalChoice, true);
    toyMountEl.addEventListener('click', captureFinalChoice, true);
    this.detachToyChoiceCapture = () => {
      toyMountEl.removeEventListener('pointerdown', captureFinalChoice, true);
      toyMountEl.removeEventListener('click', captureFinalChoice, true);
    };

    const stageSpec = STAGE_WORLD_SPECS_V7[this.activeBlueprint.stageId];
    const resolution = await new Promise<ToyResolutionV7>((resolveClue) => {
      this.activeFinalWagerResolveHandler = (res) => {
        this.activeFinalWagerResolveHandler = null;
        resolveClue(res);
      };
      this.activeContraption = mountTactileContraptionV7(
        toyMountEl,
        finalClue,
        'TOY_01_KNIFE_SWITCH',
        {
          pruneActive: finalPreTurnAssist.autoPruneChoiceIdx !== null,
          canaryTickIdx: null,
          uvLoupeActive: false,
          dayJob: effectiveWaiver?.dayJob ?? null,
          equippedRelicIds: effectiveRelics.map((r) => r.relicId),
          cardStyle: 'CLASSIC_CUE',
          isClutchMoment: true,
          turboMode: this.turboModeEnabled,
          reducedMotion: save.settings.reducedMotion,
          highContrastBadges: save.settings.highContrastBadges,
          brassAccentHex: stageSpec.trimAccentHex,
          onTactileSfx: (ev) => this.playContraptionSfx(ev),
          onLockInStart: () => {
            this.isAnswerLockingIn = true;
            this.ui.syncLifelineButtons(false, false);
            this.ui.updateQuestionHostLine(
              this.resolveHostLockInQuip(pendingFinalChoiceLabel, true, finalClue.qid + 10),
              'INTENSE',
              true,
            );
            this.playAnswerLockInAudio(true);
          },
          onRevealFlash: (isCorrect) => {
            this.playedRevealOnPadThisTurn = true;
            this.audio.playAnswerReveal(isCorrect, false);
          },
        },
        (res) => {
          const handler = this.activeFinalWagerResolveHandler;
          if (handler) handler(res);
        },
      );
    });
    if (this.disposed || gen !== this.matchGenerationId) return;

    const finalAnswerTimeSec = Math.max(0.2, (performance.now() - this.clueOpenedAtMs) * 0.001);
    this.phase = 'POST_ANSWER_THEATER';
    this.announcer.setPhase('POST_ANSWER_THEATER');
    this.disposeActiveContraption();
    this.engine.setCardApertureOpen(false);
    this.audio.setClueSanctuaryActive(false);

    // Step 3: Honest Game-Theory CPU Wager & Final Answer Evaluation (Zero Rubber-Banding!)
    const prevPlayerCash = this.playerMatchScore;
    const prevRivalCash = this.rivalMatchScore;
    const playstyle: CpuPlaystyleIdV7 =
      rivalProfile.playstyle ?? DEFAULT_RIVAL_PLAYSTYLE_V7[rivalId] ?? 'PROFESSOR';
    const temperament: CpuTemperamentIdV7 =
      rivalProfile.temperament ?? DEFAULT_RIVAL_TEMPERAMENT_V7[rivalId] ?? 'STEADY';

    const cpuMaxWager = Math.max(500, prevRivalCash);
    let cpuWager = 0;
    if (prevRivalCash > prevPlayerCash * 2 + 100) {
      cpuWager =
        playstyle === 'GAMBLER' || playstyle === 'HIGH_ROLLER' || temperament === 'SHOWBOAT'
          ? Math.round((cpuMaxWager * 0.2) / 50) * 50
          : 0;
    } else if (prevRivalCash > prevPlayerCash) {
      const playerDouble = prevPlayerCash + Math.max(500, prevPlayerCash);
      const cover = Math.max(100, playerDouble + 50 - prevRivalCash);
      cpuWager = Math.min(cpuMaxWager, Math.ceil(cover / 50) * 50);
    } else if (prevRivalCash === prevPlayerCash) {
      cpuWager =
        playstyle === 'GAMBLER' || playstyle === 'CLUTCH_SHARK'
          ? cpuMaxWager
          : Math.round((cpuMaxWager * 0.75) / 50) * 50;
    } else {
      const needToPass = prevPlayerCash - prevRivalCash + 50;
      cpuWager =
        needToPass >= cpuMaxWager
          ? cpuMaxWager
          : Math.min(
              cpuMaxWager,
              Math.max(needToPass, Math.round((cpuMaxWager * 0.75) / 50) * 50),
            );
    }

    const isWeak = rivalProfile.weakCategories.includes(finalClue.category);
    const isStrong = rivalProfile.strongCategories.includes(finalClue.category);
    const cpuRoll01 =
      (((this.activeMatchSeedOffset + finalClue.qid * 17 + 13) >>> 0) % 100) / 100;
    const rawFinalRivalAcc = this.activeSweepsMatchContext
      ? (SWEEPS_NIGHT_SPECS_V9[this.activeSweepsMatchContext.night - 1]?.rivalAccuracy ??
          this.cpuHeelDirector.getEffectiveTurnBaseAccuracy(10))
      : this.cpuHeelDirector.getEffectiveTurnBaseAccuracy(10);
    const finalMercyPen =
      !this.isDailyBroadcast && !this.isQuickPlay && this.activeAntiWallMercy?.active
        ? this.activeAntiWallMercy.rivalAccuracyPenalty
        : 0;
    const calibratedFinalAcc = Math.max(0.28, rawFinalRivalAcc - finalMercyPen);
    const cpuOutcome = evaluateCpuTurnOutcomeV7({
      baseAccuracy: calibratedFinalAcc,
      difficultyMode: save.settings.difficultyMode ?? 'PRIMETIME_NORMAL',
      playstyle,
      temperament,
      isWeakCategory: isWeak,
      isStrongCategory: isStrong,
      isBlindCategory: false,
      tvTwist: 'NONE',
      turnNumber: 10,
      cpuStreak: this.cpuStreak,
      cpuTiltTurnsRemaining: this.cpuTiltTurnsRemaining,
      boothRattled: this.boothArrestsInMatch > 0 && rivalProfile.role === 'RIVAL_HEEL',
      deterministicRoll01: cpuRoll01,
    });
    const cpuCorrect = cpuOutcome.scored;
    const wrongFallbackIdx =
      finalClue.poisonedFixIdx !== finalClue.answerIdx
        ? finalClue.poisonedFixIdx
        : ((finalClue.answerIdx + 1) % 4);
    const cpuAnswerText = cpuCorrect
      ? finalClue.choices[finalClue.answerIdx]
      : finalClue.choices[wrongFallbackIdx];

    const playerCorrect = resolution.isCorrect;
    const playerAnswerText =
      resolution.chosenSummary ||
      (playerCorrect ? finalClue.choices[finalClue.answerIdx] : 'No Answer');

    this.rivalMatchScore = Math.max(
      0,
      prevRivalCash + (cpuCorrect ? cpuWager : -cpuWager),
    );
    const playerWagerLoss = this.finalWagerShieldArmedInMatch
      ? Math.floor(Math.min(prevPlayerCash, chosenPlayerWager) * 0.5)
      : chosenPlayerWager;
    if (!playerCorrect && this.finalWagerShieldArmedInMatch) {
      this.finalWagerShieldArmedInMatch = false;
    }
    const scaledFinalPayout =
      Math.round((chosenPlayerWager * armedFinalWheelMult) / 25) * 25;
    this.playerMatchScore = Math.max(
      0,
      prevPlayerCash + (playerCorrect ? scaledFinalPayout : -playerWagerLoss),
    );
    this.cluesAnsweredInMatch += 1;
    recordFinalWagerStatV8(playerCorrect);
    recordClueAttemptStatV8({
      category: finalClue.category,
      toyId: 'TOY_01_KNIFE_SWITCH',
      cardStyle: 'CLASSIC_CUE',
      isCorrect: playerCorrect,
      responseMs: Math.round(finalAnswerTimeSec * 1000),
      cashEarned: playerCorrect ? scaledFinalPayout : 0,
      usedFiftyFifty: this.activeTurnLifelineUsed === 'FIFTY_FIFTY',
      usedAudiencePoll: this.activeTurnLifelineUsed === 'AUDIENCE_POLL',
    });
    this.activeTurnLifelineUsed = null;

    if (playerCorrect) {
      this.correctCountInMatch += 1;
      this.currentStreak += 1;
      this.maxStreakInMatch = Math.max(this.maxStreakInMatch, this.currentStreak);
      this.lastAnswerMissedInMatch = false;
      if (finalAnswerTimeSec < 15) {
        this.blitzCorrectCount += 1;
        if (this.blitzCorrectCount >= 2) {
          this.earnedTrophiesInMatch.add('trophy_s3_25');
        }
      }
      if (Math.abs(prevPlayerCash - prevRivalCash) <= 950 || prevPlayerCash <= prevRivalCash) {
        this.wonClutchTurn10InMatch = true;
      }
      this.discoverRivalWeakCategory(rivalId, finalClue.category);
    } else {
      this.currentStreak = 0;
      this.lastAnswerMissedInMatch = true;
    }
    if (cpuCorrect && isStrong) {
      this.discoverRivalStrongCategory(rivalId, finalClue.category);
    }

    if (!this.playedRevealOnPadThisTurn) {
      this.audio.playAnswerReveal(playerCorrect, false);
    }
    this.syncTopBroadcastBug(
      this.playerMatchScore > this.rivalMatchScore ? 'RATTLED' : 'POISED',
    );

    const finalRevealHost = this.resolveHostAnswerReveal({
      correct: playerCorrect,
      cashWon: playerCorrect ? scaledFinalPayout : 0,
      streak: this.currentStreak,
      rivalName: rivalProfile.name,
      wasFinalWager: true,
      seed: finalClue.qid + 77,
    });

    await this.ui.playFinalWagerShowdownReveal({
      category: finalClue.category,
      trueAnswerDisplay: finalClue.choices[finalClue.answerIdx],
      ahaFactoid: finalClue.ahaFactoid,
      hostQuip: finalRevealHost.hostQuip,
      hostMood: this.playerMatchScore > this.rivalMatchScore ? 'WINK' : finalRevealHost.mood,
      rivalId,
      cpuAnswerText,
      cpuCorrect,
      cpuWager,
      prevRivalCash,
      finalRivalCash: this.rivalMatchScore,
      playerAnswerText,
      playerCorrect,
      playerWager: playerCorrect ? scaledFinalPayout : playerWagerLoss,
      prevPlayerCash,
      finalPlayerCash: this.playerMatchScore,
      dwellMs: save.settings.reducedMotion ? 2700 : 3500,
      onCpuRevealSfx: (ok) => {
        if (ok) this.audio.playRivalTileClaim();
        else this.audio.playSplitFlapTick();
      },
      onPlayerRevealSfx: (ok) => {
        if (ok) {
          this.playBandReactionSafe('LEAD_CHANGE');
          this.triggerApplauseSign(2.8);
          this.vfx.burstLivingColorConfetti('MEDIUM');
        } else {
          this.audio.playSplitFlapTick();
        }
      },
    });
    if (this.disposed || gen !== this.matchGenerationId) return;

    await this.finishMatchCeremony(gen);
  }

  private checkContraptionFeatTrophies(
    clue: ClueRecordV7,
    res: ToyResolutionV7,
  ): void {
    if (clue.isKlaxonMyth && res.isCorrect && !res.triggeredKlaxon) {
      this.earnedTrophiesInMatch.add('trophy_s1_06');
    }
    if (this.activeToyId === 'TOY_03_VERNIER_DIAL' && res.accuracyRatio >= 0.99) {
      this.earnedTrophiesInMatch.add('trophy_s1_07');
    }
    if (this.activeToyId === 'TOY_05_RELIEF_GLOBE_3D' && res.accuracyRatio >= 0.99) {
      this.earnedTrophiesInMatch.add('trophy_s2_14');
    }
    if (this.activeToyId === 'TOY_13_CYANOTYPE_LOUPE' && res.isCorrect) {
      this.earnedTrophiesInMatch.add('trophy_s2_16');
    }
    if (
      this.activeToyId === 'TOY_14_FOUR_SHUTTER_REEL' &&
      res.isCorrect &&
      res.chipMultiplier >= 1.95
    ) {
      this.earnedTrophiesInMatch.add('trophy_s2_17');
    }
    if (this.activeToyId === 'TOY_12_CONSPIRACY_LASSO' && res.isCorrect) {
      this.earnedTrophiesInMatch.add('trophy_s3_24');
    }
  }

  private getCurrentStageNumber(): number {
    const m = /^STAGE_(\d+)/.exec(this.activeBlueprint.stageId);
    if (m) {
      return Math.max(1, Math.min(10, Number(m[1])));
    }
    return Math.max(1, Math.min(10, Math.ceil(this.activeBlueprint.episodeNumber / 9)));
  }

  private buildSafeLeadBargainOfferBundle(opts: {
    playerCash: number;
    rivalCash: number;
    isCampaign: boolean;
    isCouch2P: boolean;
    turnNumber: number;
    candidateRelic?: { relicId: string; name: string; summary: string };
  }): {
    readonly stageOrChapter: number;
    readonly luxuryPrize: { id: string; title: string; valueDollars: number };
    readonly heroOffer: InstantBargainItemV8;
    readonly overrideItems: readonly [
      InstantBargainItemV8,
      InstantBargainItemV8,
      InstantBargainItemV8,
    ];
  } | null {
    const stageOrChapter = this.getCurrentStageNumber();
    const lead = opts.playerCash - opts.rivalCash;

    const next2x: InstantBargainItemV8 = {
      kind: 'NEXT_TILE_2X',
      title: '2× NEXT CORRECT HIT',
      subtitle: 'Doubles the payout of your very next board claim!',
      costLiveCash: 250,
      badgeTag: 'NEXT SQUARE 2× BOOST',
    };
    const shield: InstantBargainItemV8 = {
      kind: 'FINAL_WAGER_SHIELD',
      title: '50% FINAL WAGER SHIELD',
      subtitle: 'Refunds 50% of your Turn-10 Final Wager if missed!',
      costLiveCash: 200,
      badgeTag: '50% WAGER INSURANCE',
    };
    const freezeRival: InstantBargainItemV8 = {
      kind: 'FREEZE_RIVAL',
      title: 'FREEZE RIVAL NEXT TURN',
      subtitle: 'Skips your rival’s entire next turn so you keep full board control!',
      costLiveCash: 225,
      badgeTag: 'RIVAL FREEZE',
    };
    const goldProp: InstantBargainItemV8 | null =
      opts.isCampaign && !opts.isCouch2P && opts.candidateRelic
        ? {
            kind: 'GOLD_PROP',
            title: opts.candidateRelic.name.toUpperCase(),
            subtitle: `Gold-Foil Prop: ${opts.candidateRelic.summary}`,
            costLiveCash: 350,
            badgeTag: 'GOLD STUDIO PROP',
            relicId: opts.candidateRelic.relicId,
          }
        : null;

    const basePool: InstantBargainItemV8[] = opts.isCouch2P
      ? [next2x, shield, {
          kind: 'GOLD_PROP',
          title: 'CERTIFIED BONUS ENVELOPE',
          subtitle: 'Adds a guaranteed +$500 Bonus at Final Ceremony!',
          costLiveCash: 300,
          badgeTag: '+$500 CEREMONY BONUS',
        }]
      : goldProp
        ? [next2x, freezeRival, shield, goldProp]
        : [next2x, freezeRival, shield];

    const rot = ((opts.turnNumber + this.activeBlueprint.episodeNumber) >>> 0) % basePool.length;
    const rotated = [...basePool.slice(rot), ...basePool.slice(0, rot)];
    const isSafeLeadOffer = (item: InstantBargainItemV8): boolean =>
      opts.playerCash >= item.costLiveCash + 200 && lead >= item.costLiveCash + 100;

    const heroOffer = rotated.find(isSafeLeadOffer);
    if (!heroOffer) {
      return null;
    }

    const backups = rotated.filter((it) => it !== heroOffer);
    const overrideItems: readonly [
      InstantBargainItemV8,
      InstantBargainItemV8,
      InstantBargainItemV8,
    ] = [
      heroOffer,
      backups[0] ?? shield,
      backups[1] ?? next2x,
    ];
    const pickedPrize = pickInstantBargainPrizeV9(stageOrChapter);

    return {
      stageOrChapter,
      luxuryPrize: {
        id: pickedPrize.targetId,
        title: pickedPrize.name,
        valueDollars: pickedPrize.priceSC,
      },
      heroOffer,
      overrideItems,
    };
  }

  private async executeVisibleRivalTurn(gen: number): Promise<void> {
    this.phase = 'RIVAL_TURN';
    this.rivalTurnSkipRequested = this.turboModeEnabled;

    if (this.rivalFrozenTurnsRemaining > 0) {
      this.rivalFrozenTurnsRemaining -= 1;
      const frozenProfile =
        CAST_PROFILES_V7[this.activeBlueprint.rivalId] ?? CAST_PROFILES_V7.CARMEN_DELGADO;
      this.ui.showLiveToast(
        `FREEZE! ${frozenProfile.name.toUpperCase()} FROZEN OUT THIS TURN — INSTANT BARGAIN PERK!`,
        'emerald',
        3800,
      );
      this.syncTopBroadcastBug('RATTLED');
      await sleepMs(this.turboModeEnabled ? 120 : 650);
      return;
    }

    const openTiles = this.board
      .getTiles()
      .filter(
        (t) =>
          (t.state === 'OPEN' || t.state === 'BLITZ_SURVIVOR') &&
          !t.isVaultLocked &&
          !t.isTopologyLocked,
      );

    if (openTiles.length === 0) return;

    const targetIdx = this.board.previewRivalIntent() ?? openTiles[0].index;
    this.board.resolveRivalOpponentChoiceIfNeeded(targetIdx);
    const targetTile = this.board.getTile(targetIdx) ?? openTiles[0];
    const targetTwists = this.getLiveTwistsEngine()?.evaluateTileModifiers(
      targetTile,
      this.board.getTiles() as never,
    );
    const rivalTileShownCash = targetTwists
      ? Math.max(150, Math.round(targetTwists.effectiveChips / 50) * 50)
      : targetTile.baseChips;
    const rivalTileCatLabel = getFriendlyCategoryLabelV7(targetTile.category);
    this.focusCameraOnTile(targetTile.index, 0.035);

    const rivalId = this.activeBlueprint.rivalId;
    const rivalProfile = CAST_PROFILES_V7[rivalId] ?? CAST_PROFILES_V7.CARMEN_DELGADO;
    const playstyle: CpuPlaystyleIdV7 =
      rivalProfile.playstyle ?? DEFAULT_RIVAL_PLAYSTYLE_V7[rivalId] ?? 'PROFESSOR';
    const temperament: CpuTemperamentIdV7 =
      rivalProfile.temperament ?? DEFAULT_RIVAL_TEMPERAMENT_V7[rivalId] ?? 'STEADY';

    const isWeak = rivalProfile.weakCategories.includes(targetTile.category);
    const isStrong = rivalProfile.strongCategories.includes(targetTile.category);
    const seedBase = this.activeMatchSeedOffset;
    const roll01 =
      (((seedBase + this.turnNumber * 29 + targetTile.index * 19 + 7) >>> 0) % 100) / 100;

    // Honest CPU Accuracy & Temperament Psychology — ZERO Fake Score Rubber-Banding!
    const curSave = this.campaign.getState();
    const rawRivalAcc = this.activeSweepsMatchContext
      ? (SWEEPS_NIGHT_SPECS_V9[this.activeSweepsMatchContext.night - 1]?.rivalAccuracy ??
          this.cpuHeelDirector.getEffectiveTurnBaseAccuracy(this.turnNumber))
      : this.cpuHeelDirector.getEffectiveTurnBaseAccuracy(this.turnNumber);
    const mercyPenalty =
      !this.isDailyBroadcast && !this.isQuickPlay && this.activeAntiWallMercy?.active
        ? this.activeAntiWallMercy.rivalAccuracyPenalty
        : 0;
    const calibratedBaseAcc = Math.max(0.28, rawRivalAcc - mercyPenalty);
    const cpuOutcome = evaluateCpuTurnOutcomeV7({
      baseAccuracy: calibratedBaseAcc,
      difficultyMode: curSave.settings.difficultyMode ?? 'PRIMETIME_NORMAL',
      playstyle,
      temperament,
      isWeakCategory: isWeak,
      isStrongCategory: isStrong,
      isBlindCategory: Boolean(targetTile.blindCategoryHidden),
      tvTwist: targetTile.tvTwist,
      turnNumber: this.turnNumber,
      cpuStreak: this.cpuStreak,
      cpuTiltTurnsRemaining: this.cpuTiltTurnsRemaining,
      boothRattled: this.boothArrestsInMatch > 0 && rivalProfile.role === 'RIVAL_HEEL',
      deterministicRoll01: roll01,
    });
    const rivalScored = cpuOutcome.scored;
    const showRivalEv =
      !this.isDailyBroadcast &&
      evaluatePreTurnRelicHooksV7(
        { waiverPruneIdx: 0, domain: targetTile.domain },
        this.turnNumber,
        curSave.waiver,
        curSave.equippedRelics,
      ).showExactRivalEv;
    const evSuffix = showRivalEv ? ` · ODDS ${Math.round(cpuOutcome.hitThreshold * 100)}%` : '';

    if (this.turnNumber >= 2) {
      this.discoverRivalTrait(rivalId);
    }

    // Show sleek ~1.5s Live Rival Turn Broadcast Chyron (with SKIP ⏭ button!)
    const onSkip = (): void => {
      this.rivalTurnSkipRequested = true;
      this.rivalFastForwardHeld = true;
    };
    this.ui.showRivalTurnChyron({
      rivalId,
      headline: `${rivalProfile.name} targets ${rivalTileCatLabel} ($${rivalTileShownCash})`,
      subline: `${playstyle.replace(/_/g, ' ')} · ${cpuOutcome.demeanorTag}${evSuffix}`,
      tone: 'neutral',
      emotion: this.cpuTiltTurnsRemaining > 0 ? 'RATTLED' : 'POISED',
      onSkip,
    });

    await this.board.animateRivalClaim(targetTile.index, rivalScored, () => {
      if (!this.disposed && gen === this.matchGenerationId) {
        if (rivalScored) {
          this.audio.playRivalTileClaim();
        } else {
          this.audio.playAnswerReveal(false, false);
          this.playBandReactionSafe('RIVAL_FUMBLE');
        }
      }
    });
    if (this.disposed || gen !== this.matchGenerationId) {
      this.ui.hideRivalTurnChyron();
      return;
    }

    const twists = this.getLiveTwistsEngine();
    twists?.unlockTopologyAfterClaim(
      targetTile.index,
      this.board.getTiles() as never,
      rivalScored,
      false,
    );
    // Expire 1-Turn Keyholder Priority shields now that they protected the player's Safe through this CPU turn!
    if (twists?.tickKeyholderProtectionAfterRivalTurn(this.board.getTiles() as never)) {
      this.board.refreshAllTilePlaques();
    }
    this.syncBoardSpotlightBeams();
    if (this.cpuTiltTurnsRemaining > 0) {
      this.cpuTiltTurnsRemaining -= 1;
    }

    if (rivalScored) {
      this.cpuStreak += 1;
      const rivalScoop = this.reboundPot.hasActivePot()
        ? this.reboundPot.scoopPot('RIGHT', rivalProfile.name)
        : 0;
      const multRes = this.cpuHeelDirector.applyArmedMultiplierToCpuClaim(rivalTileShownCash);
      const rivalChain = this.board.getScrabbleChainEval(targetTile.index, 'RIVAL');
      const rivalChainClaimCash =
        Math.round((multRes.finalClaimCash * rivalChain.multiplier) / 25) * 25 +
        rivalChain.totalChainFlatCash;
      const gain = rivalChainClaimCash + rivalScoop;
      this.rivalMatchScore += gain;
      this.audio.playSplitFlapTick();

      if (rivalChain.clusterSize >= 2) {
        this.board.pulseScrabbleChainCluster(rivalChain.clusterIndices, 'RIVAL', 2.0);
        if (rivalChain.clusterSize >= 4 && !this.campaign.getState().settings.reducedMotion) {
          this.focusCameraOnTile(targetTile.index, 0.065);
        }
        const rivalTilePt = this.getTileScreenCoordinates(targetTile.index);
        this.vfx.spawnFloatingScorePop(
          rivalTilePt.xPx,
          rivalTilePt.yPx,
          `+$${gain.toLocaleString()}`,
          rivalChain.isIslandMerge
            ? `⚡ ${rivalProfile.name.split(' ')[0].toUpperCase()} BRIDGE ${rivalChain.clusterSize}-CHAIN!`
            : `🔗 ${rivalProfile.name.split(' ')[0].toUpperCase()} ${rivalChain.clusterSize}-CHAIN (${rivalChain.multiplier}×)`,
          'GOLD',
        );
      }

      const foundStrong = isStrong && this.discoverRivalStrongCategory(rivalId, targetTile.category);
      if (foundStrong) {
        this.announcer.onScoutingDiscovery({
          rivalId,
          category: targetTile.category,
          kind: 'STRONG',
        });
      } else {
        this.announcer.onRivalTurnBanter({
          rivalId,
          category: targetTile.category,
          cashDelta: gain,
        });
      }
      const multTag = multRes.appliedMult > 1 ? ` · ${multRes.appliedMult}× BOOST!` : '';
      const chainTag =
        rivalChain.clusterSize >= 2
          ? ` · 🔗 ${rivalChain.clusterSize}-CHAIN (${rivalChain.multiplier}×${rivalChain.totalChainFlatCash > 0 ? ` +$${rivalChain.totalChainFlatCash}` : ''})`
          : '';
      const subline = foundStrong
        ? `★ STRONG CATEGORY SCOUTED: ${rivalTileCatLabel}!${chainTag}${multTag}`
        : `${playstyle.replace(/_/g, ' ')} · ${cpuOutcome.demeanorTag}${chainTag}${evSuffix}${multTag}`;

      if (rivalScoop > 0) {
        this.pipMonitor.showReaction({
          rivalId,
          castId: rivalId,
          displayName: rivalProfile.name,
          emotion: 'POISED',
          badgeLabel: `SCOOPED $${rivalScoop.toLocaleString()} POT!`,
          quipText: `${rivalProfile.name} claimed ${rivalTileCatLabel} and swept the $${rivalScoop.toLocaleString()} Rebound Pot!`,
          accentHex: rivalProfile.accentHex,
          durationMs: 2200,
        });
      }

      this.ui.showRivalTurnChyron({
        rivalId,
        headline: `${rivalProfile.name} CLAIMED ${rivalTileCatLabel} (+$${gain.toLocaleString()})`,
        subline,
        tone: foundStrong ? 'scout' : 'claim',
        emotion: 'POISED',
        onSkip,
      });
      this.syncTopBroadcastBug();
      if (
        !this.rivalTurnSkipRequested &&
        !this.turboModeEnabled &&
        (targetTile.tvTwist ?? 'NONE') === 'NONE'
      ) {
        const banterKind =
          this.playerMatchScore > this.rivalMatchScore + 150 ? 'TRAILED' : 'CLAIM';
        void this.audio.voices.playRivalChampionVoice(rivalId, banterKind, {
          minCooldownMs: 3400,
        });
      }

      // Watchable ~1.5s CPU Big Wheel, Mystery Curtain, or Press-Your-Luck Gremlin Mini-Beats!
      if (!this.rivalTurnSkipRequested && targetTile.tvTwist === 'BIG_WHEEL_SPIN') {
        void this.audio.voices.playPoolVoice('POOL_BIG_WHEEL', { minCooldownMs: 2500 });
        const cpuWheel = await this.twistTheater.playBigWheelSpin({
          autoCpuName: rivalProfile.name,
          seed: seedBase + this.turnNumber * 53 + targetTile.index,
          onPegTick: (s) => this.playBigWheelPegTickSfx(s),
        });
        if (this.disposed || gen !== this.matchGenerationId) {
          this.ui.hideRivalTurnChyron();
          return;
        }
        const rivalScoreBeforeWheel = this.rivalMatchScore;
        const cpuWheelOutcome = this.cpuHeelDirector.resolveCpuBigWheelWedge(cpuWheel, {
          rivalCash: this.rivalMatchScore,
          playerCash: this.playerMatchScore,
          cpuTiltTurns: this.cpuTiltTurnsRemaining,
        });
        this.rivalMatchScore = cpuWheelOutcome.nextRivalCash;
        this.playerMatchScore = cpuWheelOutcome.nextPlayerCash;
        this.cpuTiltTurnsRemaining = cpuWheelOutcome.newTiltTurns;
        if (cpuWheelOutcome.suggestedVoiceCue) {
          void this.audio.voices.playCue(cpuWheelOutcome.suggestedVoiceCue);
        }
        this.syncTopBroadcastBug(cpuWheelOutcome.triggerGremlinSkit ? 'BREAKDOWN' : undefined);
        if (cpuWheelOutcome.triggerGremlinSkit) {
          this.ui.hideRivalTurnChyron();
          await this.playGremlinCartoonShowpiece({
            isPlayerVictim: false,
            victimName: rivalProfile.name,
            scoreBefore: rivalScoreBeforeWheel,
            cashLost: Math.abs(cpuWheelOutcome.rivalDelta),
          });
          if (this.disposed || gen !== this.matchGenerationId) {
            this.ui.hideRivalTurnChyron();
            return;
          }
          this.ui.showLiveToast(cpuWheelOutcome.banner, 'emerald', 2200);
        } else {
          this.ui.showLiveToast(cpuWheelOutcome.banner, 'crimson', 2200);
        }
      } else if (!this.rivalTurnSkipRequested && targetTile.tvTwist === 'MYSTERY_CURTAIN') {
        const chosenDoor = ((((seedBase + this.turnNumber * 19 + targetTile.index) >>> 0) % 3) +
          1) as 1 | 2 | 3;
        const curtainOutcome = this.board.rollMysteryCurtainOutcome(targetTile.index, chosenDoor);
        const cpuCurtain = this.cpuHeelDirector.resolveCpuMysteryCurtain(curtainOutcome, {
          rivalCash: this.rivalMatchScore,
          playerCash: this.playerMatchScore,
        });
        this.rivalMatchScore = cpuCurtain.nextRivalCash;
        this.playerMatchScore = cpuCurtain.nextPlayerCash;
        void this.audio.voices.playPoolVoice('POOL_MYSTERY_CURTAIN', { minCooldownMs: 2500 });
        this.ui.showLiveToast(cpuCurtain.banner, 'brass', 2200);
        this.syncTopBroadcastBug();
      } else if (!this.rivalTurnSkipRequested && targetTile.tvTwist === 'PRESS_LUCK_SPIN') {
        await this.runCpuPassedOrEarnedGremlinSpins(2, gen);
        if (this.disposed || gen !== this.matchGenerationId) {
          this.ui.hideRivalTurnChyron();
          return;
        }
      }
      if (!this.rivalTurnSkipRequested && !this.turboModeEnabled) {
        await sleepMs(360);
      }
      this.rivalFastForwardHeld = false;
      this.ui.hideRivalTurnChyron();
      this.audio.notifyBoardTurnCompleted(this.turnNumber);
      return;
    }

    // v13 Rival Miss -> Full Tile Value drops into Live Rebound Pot + Interactive Player `⚡ REBOUND STEAL!`
    this.cpuStreak = 0;
    const reboundAdded = rivalTileShownCash;
    const reboundPotTotal = this.reboundPot.addMissToPot(reboundAdded);
    const foundWeak = isWeak && this.discoverRivalWeakCategory(rivalId, targetTile.category);
    void this.audio.voices.playPoolVoice('POOL_RIVAL_STUMBLED', { minCooldownMs: 4500 });
    this.pipMonitor.showReaction({
      rivalId,
      castId: rivalId,
      displayName: rivalProfile.name,
      emotion: 'RATTLED',
      badgeLabel: `REBOUND POT $${reboundPotTotal.toLocaleString()}`,
      quipText: `${rivalProfile.name} missed ${rivalTileCatLabel}—$${reboundAdded} drops into the Rebound Pot ($${reboundPotTotal.toLocaleString()} live)!`,
      accentHex: rivalProfile.accentHex,
      durationMs: 2200,
    });
    this.ui.showRivalTurnChyron({
      rivalId,
      headline: `${rivalProfile.name} MISSED ${rivalTileCatLabel} · +$${reboundAdded} TO POT!`,
      subline: foundWeak
        ? `💡 WEAK SPOT FOUND: ${rivalTileCatLabel}! · REBOUND STEAL OPEN!`
        : `Square stays OPEN · $${reboundPotTotal.toLocaleString()} Live Rebound Pot ready to steal!`,
      tone: foundWeak ? 'scout' : 'miss',
      emotion: 'RATTLED',
      onSkip,
    });
    this.syncTopBroadcastBug('RATTLED');

    await sleepMs(this.rivalTurnSkipRequested || this.turboModeEnabled ? 40 : 260);
    if (this.disposed || gen !== this.matchGenerationId) {
      this.ui.hideRivalTurnChyron();
      return;
    }
    this.rivalFastForwardHeld = false;
    this.ui.hideRivalTurnChyron();

    await this.maybeOfferPlayerReboundSteal(targetTile.index, rivalTileShownCash, gen);
    if (this.disposed || gen !== this.matchGenerationId) return;
    this.audio.notifyBoardTurnCompleted(this.turnNumber);
  }

  /**
   * v13 Rival Rebound Shot Cascade: triggered immediately when YOU miss a board square!
   * Rival fires at that exact square to claim it in Carnaby Cerise, scoop the Live Rebound Pot,
   * and trigger their own 8-way Scrabble Chain + Double-Bridge bonuses!
   */
  private async executeRivalReboundShot(
    tileIdx: number,
    tilePotDropCash: number,
    gen: number,
  ): Promise<void> {
    this.phase = 'RIVAL_TURN';
    this.rivalTurnSkipRequested = this.turboModeEnabled;
    const rivalId = this.activeBlueprint.rivalId;
    const rivalProfile = CAST_PROFILES_V7[rivalId] ?? CAST_PROFILES_V7.CARMEN_DELGADO;

    if (this.rivalFrozenTurnsRemaining > 0) {
      this.rivalFrozenTurnsRemaining -= 1;
      this.ui.showLiveToast(
        `FREEZE! ${rivalProfile.name.toUpperCase()} FROZEN — $${this.reboundPot.getPotCash().toLocaleString()} POT STAYS LIVE!`,
        'emerald',
        2800,
      );
      this.syncTopBroadcastBug('RATTLED');
      await sleepMs(this.turboModeEnabled ? 80 : 480);
      this.audio.notifyBoardTurnCompleted(this.turnNumber);
      return;
    }

    const targetTile = this.board.getTile(tileIdx);
    if (!targetTile || (targetTile.state !== 'OPEN' && targetTile.state !== 'BLITZ_SURVIVOR')) {
      this.audio.notifyBoardTurnCompleted(this.turnNumber);
      return;
    }

    const catLabel = getFriendlyCategoryLabelV7(targetTile.category);
    const potBefore = this.reboundPot.getPotCash();
    this.focusCameraOnTile(tileIdx, 0.04);

    const playstyle: CpuPlaystyleIdV7 =
      rivalProfile.playstyle ?? DEFAULT_RIVAL_PLAYSTYLE_V7[rivalId] ?? 'PROFESSOR';
    const temperament: CpuTemperamentIdV7 =
      rivalProfile.temperament ?? DEFAULT_RIVAL_TEMPERAMENT_V7[rivalId] ?? 'STEADY';
    const isWeak = rivalProfile.weakCategories.includes(targetTile.category);
    const isStrong = rivalProfile.strongCategories.includes(targetTile.category);
    const seedBase = this.activeMatchSeedOffset;
    const roll01 =
      (((seedBase + this.turnNumber * 43 + tileIdx * 23 + 17) >>> 0) % 100) / 100;

    const curSave = this.campaign.getState();
    const rawRivalAcc = this.activeSweepsMatchContext
      ? (SWEEPS_NIGHT_SPECS_V9[this.activeSweepsMatchContext.night - 1]?.rivalAccuracy ??
          this.cpuHeelDirector.getEffectiveTurnBaseAccuracy(this.turnNumber))
      : this.cpuHeelDirector.getEffectiveTurnBaseAccuracy(this.turnNumber);
    const mercyPenalty =
      !this.isDailyBroadcast && !this.isQuickPlay && this.activeAntiWallMercy?.active
        ? this.activeAntiWallMercy.rivalAccuracyPenalty
        : 0;
    const calibratedBaseAcc = Math.max(0.28, rawRivalAcc - mercyPenalty);
    const cpuOutcome = evaluateCpuTurnOutcomeV7({
      baseAccuracy: calibratedBaseAcc,
      difficultyMode: curSave.settings.difficultyMode ?? 'PRIMETIME_NORMAL',
      playstyle,
      temperament,
      isWeakCategory: isWeak,
      isStrongCategory: isStrong,
      isBlindCategory: false,
      tvTwist: targetTile.tvTwist,
      turnNumber: this.turnNumber,
      cpuStreak: this.cpuStreak,
      cpuTiltTurnsRemaining: this.cpuTiltTurnsRemaining,
      boothRattled: this.boothArrestsInMatch > 0 && rivalProfile.role === 'RIVAL_HEEL',
      deterministicRoll01: roll01,
    });
    const rivalReboundHit = cpuOutcome.scored;

    const onSkip = (): void => {
      this.rivalTurnSkipRequested = true;
      this.rivalFastForwardHeld = true;
    };
    this.ui.showRivalTurnChyron({
      rivalId,
      headline: `⚡ REBOUND SHOT! ${rivalProfile.name} GOES FOR ${catLabel} ($${potBefore.toLocaleString()} POT!)`,
      subline: 'Hit claims your square in Carnaby Cerise + scoops the entire Live Rebound Pot!',
      tone: 'claim',
      emotion: 'POISED',
      onSkip,
    });

    await this.board.animateRivalClaim(
      tileIdx,
      rivalReboundHit,
      () => {
        if (!this.disposed && gen === this.matchGenerationId) {
          if (rivalReboundHit) {
            this.audio.playRivalTileClaim();
          } else {
            this.audio.playAnswerReveal(false, false);
            this.playBandReactionSafe('RIVAL_FUMBLE');
          }
        }
      },
      this.turboModeEnabled ? 0.28 : 0.96,
    );
    if (this.disposed || gen !== this.matchGenerationId) {
      this.ui.hideRivalTurnChyron();
      return;
    }

    const twists = this.getLiveTwistsEngine();
    twists?.unlockTopologyAfterClaim(
      tileIdx,
      this.board.getTiles() as never,
      rivalReboundHit,
      false,
    );
    if (twists?.tickKeyholderProtectionAfterRivalTurn(this.board.getTiles() as never)) {
      this.board.refreshAllTilePlaques();
    }
    this.syncBoardSpotlightBeams();
    if (this.cpuTiltTurnsRemaining > 0) {
      this.cpuTiltTurnsRemaining -= 1;
    }

    if (rivalReboundHit) {
      this.cpuStreak += 1;
      const scoopedPot = this.reboundPot.hasActivePot()
        ? this.reboundPot.scoopPot('RIGHT', rivalProfile.name)
        : 0;
      const priorHotPot = Math.max(0, scoopedPot - tilePotDropCash);
      const rivalChain = this.board.getScrabbleChainEval(tileIdx, 'RIVAL');
      const multRes = this.cpuHeelDirector.applyArmedMultiplierToCpuClaim(tilePotDropCash);
      const chainClaimCash =
        Math.round((multRes.finalClaimCash * rivalChain.multiplier) / 25) * 25 +
        rivalChain.totalChainFlatCash;
      const totalRivalGain = chainClaimCash + priorHotPot;
      this.rivalMatchScore += totalRivalGain;
      this.audio.playSplitFlapTick();

      if (rivalChain.clusterSize >= 2) {
        this.board.pulseScrabbleChainCluster(rivalChain.clusterIndices, 'RIVAL', 2.2);
      }
      const pt = this.getTileScreenCoordinates(tileIdx);
      this.vfx.spawnFloatingScorePop(
        pt.xPx,
        pt.yPx,
        `+$${totalRivalGain.toLocaleString()}`,
        rivalChain.clusterSize >= 2
          ? `⚡ REBOUND + 🔗 ${rivalChain.clusterSize}-CHAIN (${rivalChain.multiplier}×)!`
          : `🪙 REBOUND POT SCOOPED!`,
        'GOLD',
      );
      this.pipMonitor.showReaction({
        rivalId,
        castId: rivalId,
        displayName: rivalProfile.name,
        emotion: 'POISED',
        badgeLabel:
          rivalChain.clusterSize >= 2
            ? `REBOUND ${rivalChain.clusterSize}-CHAIN!`
            : `SCOOPED $${scoopedPot.toLocaleString()} POT!`,
        quipText: `${rivalProfile.name} nailed the Rebound on ${catLabel} and swept +$${totalRivalGain.toLocaleString()}!`,
        accentHex: rivalProfile.accentHex,
        durationMs: 2200,
      });
      this.ui.showRivalTurnChyron({
        rivalId,
        headline: `⚡ ${rivalProfile.name} STOLE ${catLabel} (+$${totalRivalGain.toLocaleString()})`,
        subline:
          rivalChain.clusterSize >= 2
            ? `🔗 RIVAL ${rivalChain.clusterSize}-CHAIN (${rivalChain.multiplier}×) + 🪙 $${scoopedPot.toLocaleString()} POT SCOOPED!`
            : `Claimed in Carnaby Cerise + 🪙 $${scoopedPot.toLocaleString()} Rebound Pot scooped!`,
        tone: 'claim',
        emotion: 'POISED',
        onSkip,
      });
      this.syncTopBroadcastBug('POISED');
    } else {
      this.cpuStreak = 0;
      const potHot = this.reboundPot.getPotCash();
      this.ui.showRivalTurnChyron({
        rivalId,
        headline: `${rivalProfile.name} MISSED THE REBOUND! · $${potHot.toLocaleString()} POT STAYS HOT!`,
        subline: 'Square stays OPEN — next winner scoops the entire stacked Rebound Pot!',
        tone: 'miss',
        emotion: 'RATTLED',
        onSkip,
      });
      this.syncTopBroadcastBug('RATTLED');
    }

    if (!this.rivalTurnSkipRequested && !this.turboModeEnabled) {
      await sleepMs(320);
    }
    this.rivalFastForwardHeld = false;
    this.ui.hideRivalTurnChyron();
    this.audio.notifyBoardTurnCompleted(this.turnNumber);
  }

  /**
   * Offers the interactive `⚡ REBOUND STEAL!` console when the Rival misses on THEIR turn.
   * Includes a clean auto-pass timer so automated E2E tests and casual players never stall.
   */
  private async maybeOfferPlayerReboundSteal(
    tileIdx: number,
    tileValueCash: number,
    gen: number,
  ): Promise<void> {
    if (this.inQaQueryPreviewMode || this.activeCouchDirector) return;
    const tile = this.board.getTile(tileIdx);
    if (!tile || (tile.state !== 'OPEN' && tile.state !== 'BLITZ_SURVIVOR')) return;

    const rivalProfile =
      CAST_PROFILES_V7[this.activeBlueprint.rivalId] ?? CAST_PROFILES_V7.CARMEN_DELGADO;
    const stealChain = this.board.getScrabbleChainEval(tileIdx, 'PLAYER');
    const potCash = this.reboundPot.getPotCash();
    const chainHint =
      stealChain.clusterSize >= 2
        ? stealChain.isIslandMerge
          ? `⚡ BRIDGE ${stealChain.clusterSize}\u2011CHAIN (${stealChain.multiplier}×)!`
          : `🔗 ${stealChain.clusterSize}\u2011CHAIN (${stealChain.multiplier}×)!`
        : undefined;

    this.phase = 'REBOUND_STEAL_PROMPT';
    if (!this.campaign.getState().settings.reducedMotion) {
      this.focusCameraOnTile(tileIdx, 0.062);
    }
    const decision = await this.ui.showReboundStealPrompt({
      rivalName: rivalProfile.name,
      categoryLabel: getFriendlyCategoryLabelV7(tile.category),
      tileValueCash,
      reboundPotCash: potCash,
      chainHint,
      durationMs: this.turboModeEnabled ? 900 : 6000,
      onTapSfx: () => this.audio.playUiTap(),
    });
    if (this.disposed || gen !== this.matchGenerationId) return;

    if (decision === 'STEAL') {
      await this.runPlayerReboundStealClue(tileIdx, tileValueCash, gen);
    }
  }

  /** Runs the live 1-clue Rebound Steal showdown for a square the Rival just missed! */
  private async runPlayerReboundStealClue(
    tileIdx: number,
    tileValueCash: number,
    gen: number,
  ): Promise<void> {
    const tile = this.board.getTile(tileIdx);
    if (!tile) return;

    const save = this.campaign.getState();
    const diffPlan = this.resolveTurnDifficultyPlan(tile, this.turnNumber);
    const draw = this.corpus.drawClueForTurn({
      category: tile.category,
      minDifficulty: diffPlan.minDifficulty,
      maxDifficulty: diffPlan.maxDifficulty,
      preferredDifficulties: diffPlan.preferredDifficulties,
      difficultyWeights: diffPlan.difficultyWeights,
      preferredToyId: 'TOY_01_KNIFE_SWITCH',
      forceClassicFourChoice: true,
      excludeTwoPaddle: true,
      ignoreSeenLedger: this.isDailyBroadcast,
      vibePackId: this.isDailyBroadcast ? undefined : this.activeBoothConfig?.vibePackId,
      vetoedCategories: this.isDailyBroadcast ? undefined : this.activeBoothConfig?.vetoedCategories,
      matchRetryNonce: this.activeMatchRetryNonce,
      recentEntities: this.isDailyBroadcast
        ? this.seenEntitiesInMatch
        : [...save.recentEntityKeys, ...this.seenEntitiesInMatch],
    });

    this.activeClue = draw.clue;
    this.activeToyId = 'TOY_01_KNIFE_SWITCH';
    this.activeTileIndex = tileIdx;
    this.seenEntitiesInMatch.push(draw.clue.canonicalEntityKey);
    this.phase = 'QUESTION_OPEN';
    this.isAnswerLockingIn = false;
    this.playedRevealOnPadThisTurn = false;

    const stealChain = this.board.getScrabbleChainEval(tileIdx, 'PLAYER');
    const oppChain = this.board.getScrabbleChainEval(tileIdx, 'RIVAL');
    const potBefore = this.reboundPot.getPotCash();
    const stakes = this.buildQuestionChainStakesV13({
      selfChain: stealChain,
      oppChain,
      tileCash: tileValueCash,
      livePotCash: potBefore,
      isCouchMode: false,
      isReboundSteal: true,
    });

    const configuredSec = resolveQuestionTimerSecondsV8(save.settings.questionTimerMode, {
      isBlitzPhase: this.isBlitzPhase,
    });
    if (configuredSec === null && !this.inQaQueryPreviewMode) {
      this.activeNoTimerInTurn = true;
      this.remainingClueSec = Number.POSITIVE_INFINITY;
    } else {
      this.activeNoTimerInTurn = false;
      this.remainingClueSec = Math.min(28, configuredSec ?? 24);
    }
    const displayClockSec = this.activeNoTimerInTurn ? 24 : this.remainingClueSec;
    this.lastTickedWholeSec = 99;
    this.clueOpenedAtMs = performance.now();

    this.engine.setCardApertureOpen(true);
    if (!save.settings.reducedMotion) {
      this.focusCameraOnTile(tileIdx, 0.065);
    }
    this.audio.setHighStakesClueActive(true);
    this.audio.setClueSanctuaryActive(true);
    this.disposeActiveContraption();
    this.vfx.clearTransientPopups();

    const preStealBoardMult = Math.max(0, tile.boardMultBonus || 0);
    const effectiveStealMult = Number((stealChain.multiplier + preStealBoardMult).toFixed(2));

    const toyMountEl = this.ui.openQuestionChassis({
      clue: draw.clue,
      baseChips: tileValueCash,
      liveMultPreview: effectiveStealMult,
      countdownSeconds: displayClockSec,
      totalCountdownSeconds: displayClockSec,
      noTimerMode: this.activeNoTimerInTurn,
      isReboundSteal: true,
      chainStakesStrip: stakes.strip,
      chainStakesTone: stakes.tone,
      toyId: 'TOY_01_KNIFE_SWITCH',
      cardStyle: 'CLASSIC_CUE',
    });

    const stageSpec = STAGE_WORLD_SPECS_V7[this.activeBlueprint.stageId];
    const resolution = await new Promise<ToyResolutionV7>((resolveClue) => {
      this.activeFinalWagerResolveHandler = (res) => {
        this.activeFinalWagerResolveHandler = null;
        resolveClue(res);
      };
      this.activeContraption = mountTactileContraptionV7(
        toyMountEl,
        draw.clue,
        'TOY_01_KNIFE_SWITCH',
        {
          pruneActive: false,
          canaryTickIdx: null,
          uvLoupeActive: false,
          hasPatentCyanotypeTube: false,
          equippedRelicIds: [],
          dayJob: null,
          cardStyle: 'CLASSIC_CUE',
          isClutchMoment: true,
          turboMode: this.turboModeEnabled,
          reducedMotion: save.settings.reducedMotion,
          highContrastBadges: save.settings.highContrastBadges,
          brassAccentHex: stageSpec.trimAccentHex,
          onTactileSfx: (ev: TactileSfxEventV7) => this.playContraptionSfx(ev),
          onLockInStart: () => {
            this.isAnswerLockingIn = true;
            this.playAnswerLockInAudio(true);
          },
          onRevealFlash: (ok: boolean) => {
            this.playedRevealOnPadThisTurn = true;
            this.audio.playAnswerReveal(ok, false);
          },
        },
        (res) => {
          const handler = this.activeFinalWagerResolveHandler;
          if (handler) handler(res);
        },
      );
    });
    if (this.disposed || gen !== this.matchGenerationId) return;

    this.phase = 'POST_ANSWER_THEATER';
    const liveToyMount = this.uiRoot.querySelector<HTMLElement>('#ws7-toy-mount');
    const snapHtml = liveToyMount ? liveToyMount.innerHTML : '';
    this.disposeActiveContraption();
    if (snapHtml && liveToyMount) {
      liveToyMount.innerHTML = snapHtml;
      liveToyMount.classList.remove('ws7-hidden');
    }
    this.engine.setCardApertureOpen(false);
    this.audio.setClueSanctuaryActive(false);
    this.audio.setHighStakesClueActive(false);

    const scored = resolution.isCorrect;
    this.cluesAnsweredInMatch += 1;
    let scoopedPot = 0;
    let priorHotPot = 0;
    let stealGain = 0;
    const rivalProfile =
      CAST_PROFILES_V7[this.activeBlueprint.rivalId] ?? CAST_PROFILES_V7.CARMEN_DELGADO;

    if (scored) {
      this.board.claimPlayerTile(tileIdx, true, 'PLAYER');
      const stealModeBonus = this.board.evaluateBoardModePostClaim(tileIdx, true);
      const stealR7Bonus = isR7BoardPlayModeV9(this.board.getActiveBoardModeV9())
        ? this.board.resolvePostTurnBoardModeV9(tileIdx, 'PLAYER', true)
        : null;
      const twists = this.getLiveTwistsEngine();
      twists?.unlockTopologyAfterClaim(tileIdx, this.board.getTiles() as never, true, true);
      this.board.refreshAllTilePlaques();
      this.syncBoardSpotlightBeams();

      scoopedPot = this.reboundPot.hasActivePot() ? this.reboundPot.scoopPot('LEFT', 'YOU') : 0;
      priorHotPot = Math.max(0, scoopedPot - tileValueCash);
      const finalStealMult = Number(
        (effectiveStealMult + Math.max(0, stealModeBonus.multAdd) + Math.max(0, stealR7Bonus?.multAdd ?? 0)).toFixed(2),
      );
      const baseChainCash =
        Math.round((tileValueCash * finalStealMult) / 25) * 25 +
        stealChain.totalChainFlatCash;
      const stealModeCash =
        Math.max(0, stealModeBonus.bonusCash) + Math.max(0, stealR7Bonus?.bonusCash ?? 0);
      stealGain = baseChainCash + priorHotPot + stealModeCash;
      this.playerMatchScore += stealGain;
      this.correctCountInMatch += 1;
      this.currentStreak += 1;
      this.maxStreakInMatch = Math.max(this.maxStreakInMatch, this.currentStreak);

      if (stealModeBonus.bannerHeadline) {
        this.ui.showLiveToast(stealModeBonus.bannerHeadline, 'emerald', 2600);
      } else if (stealR7Bonus?.bannerHeadline) {
        this.ui.showLiveToast(stealR7Bonus.bannerHeadline, 'emerald', 2600);
      }

      if (stealChain.clusterSize >= 2) {
        this.board.pulseScrabbleChainCluster(stealChain.clusterIndices, 'PLAYER', 2.2);
      }
      if (!save.settings.reducedMotion) {
        this.focusCameraOnTile(tileIdx, stealChain.clusterSize >= 4 ? 0.072 : 0.062);
      }
      const pt = this.getTileScreenCoordinates(tileIdx);
      this.vfx.spawnFloatingScorePop(
        pt.xPx,
        pt.yPx,
        `+$${stealGain.toLocaleString()}`,
        stealChain.clusterSize >= 2
          ? `⚡ REBOUND STEAL + 🔗 ${stealChain.clusterSize}-CHAIN!`
          : `⚡ REBOUND STEAL · 🪙 POT SCOOPED!`,
        'JACKPOT',
      );
      this.vfx.burstLivingColorConfetti('JACKPOT', pt);
      this.setStudioSignAndCrowd('APPLAUSE', 'OVATION', 2200);
      this.triggerApplauseSign(2.4);
      void this.audio.voices.playPoolVoice('POOL_REBOUND_SCOOP');
    } else {
      // Zero banked cash deducted; square stays OPEN & Rebound Pot stays live and hot!
      this.setStudioSignAndCrowd('JACKPOT', 'SYMPATHY', 1600);
    }

    if (!this.playedRevealOnPadThisTurn) {
      this.audio.playAnswerReveal(scored, false);
    }
    this.syncTopBroadcastBug(scored ? 'RATTLED' : 'POISED');

    const badges = this.buildPostAnswerChainBadgesV13({
      scored,
      chainEval: stealChain,
      reboundScoopedCash: scoopedPot,
      priorHotPotCash: priorHotPot,
      tilePotDropCash: 0,
      potTotalNow: this.reboundPot.getPotCash(),
      rivalFirstName: rivalProfile.name.split(' ')[0] ?? rivalProfile.name,
      isCouchMode: false,
      isReboundSteal: true,
    });

    await this.ui.playPostAnswerTheater({
      resolution,
      ahaFactoid: draw.clue.ahaFactoid,
      economy: {
        scored,
        baseChips: scored ? tileValueCash : 0,
        bonusChips: 0,
        foilChips: 0,
        totalChips: scored ? tileValueCash : 0,
        baseMult: 1,
        boardMult: scored ? Number((effectiveStealMult - 1).toFixed(2)) : 0,
        waiverMult: 0,
        relicMult: 0,
        foilMult: 0,
        totalMult: scored ? effectiveStealMult : 1,
        actuaryMultiplier: 1,
        rawTurnCash: stealGain,
        turnCashCap: 9000,
        wasCapped: false,
        turnCash: stealGain,
        penaltyCash: 0,
        netCashDelta: stealGain,
        cleanSideDividend: 0,
        contrabandSideCut: 0,
        nextStreak: this.currentStreak,
        triggeredRelicIds: [],
        summaryNotes: [],
      },
      totalTurnNetCash: stealGain,
      dwellMs: this.turboModeEnabled ? 850 : 2100,
      turboMode: this.turboModeEnabled,
      chainBreakdownBadges: badges,
      hostQuip: scored
        ? `WHAT A STEAL! Claimed in Peacock Cyan + swept +$${stealGain.toLocaleString()}!`
        : `No harm done — $0 lost and the $${this.reboundPot.getPotCash().toLocaleString()} Rebound Pot stays blazing hot!`,
      hostMood: scored ? 'WINK' : 'GASP',
    });
  }

  private async maybeOfferWinnersCircle(
    gen: number,
    matchWinningsSC: number,
  ): Promise<number> {
    if (this.isDailyBroadcast || this.inQaQueryPreviewMode) return 0;
    const wcChoice = await this.ui.openWinnersCirclePromptV9({
      matchWinningsSC,
      onTapSfx: () => this.audio.playUiTap(),
    });
    if (this.disposed || gen !== this.matchGenerationId || wcChoice !== 'PLAY') {
      return 0;
    }

    const save = this.campaign.getState();
    const vetoSet = new Set(this.activeBoothConfig?.vetoedCategories ?? []);
    const allowedCats = ALL_CATEGORIES_V7.filter((c) => !vetoSet.has(c));
    const pool = allowedCats.length > 0 ? allowedCats : ALL_CATEGORIES_V7;
    const sprintClues: ClueRecordV7[] = [];
    const sprintSkippedKeys: string[] = [...save.recentEntityKeys, ...this.seenEntitiesInMatch];
    for (let i = 0; i < 6; i++) {
      const baseCatIdx = (i * 3 + this.turnNumber + save.episodesPlayed) % pool.length;
      const minD = i < 2 ? 1 : i < 4 ? 2 : 3;
      const maxD = i < 2 ? 2 : i < 4 ? 3 : 4;
      let draw = this.corpus.drawClueForTurn({
        category: pool[baseCatIdx] ?? 'HEADLINES',
        minDifficulty: minD,
        maxDifficulty: maxD,
        forceClassicFourChoice: true,
        excludeTwoPaddle: true,
        vibePackId: this.activeBoothConfig?.vibePackId,
        vetoedCategories: this.activeBoothConfig?.vetoedCategories,
        recentEntities: sprintSkippedKeys.slice(-80),
      });
      if (this.hasTwoPaddleOrPlaceholderChoiceV7(draw.clue)) {
        sprintSkippedKeys.push(draw.clue.canonicalEntityKey);
        for (let attempt = 1; attempt <= pool.length; attempt += 1) {
          const altCat = pool[(baseCatIdx + attempt) % pool.length] ?? 'HEADLINES';
          const candidate = this.corpus.drawClueForTurn({
            category: altCat,
            minDifficulty: minD,
            maxDifficulty: maxD,
            forceClassicFourChoice: true,
            excludeTwoPaddle: true,
            vibePackId: this.activeBoothConfig?.vibePackId,
            vetoedCategories: this.activeBoothConfig?.vetoedCategories,
            recentEntities: sprintSkippedKeys.slice(-80),
          });
          draw = candidate;
          if (!this.hasTwoPaddleOrPlaceholderChoiceV7(candidate.clue)) {
            break;
          }
          sprintSkippedKeys.push(candidate.clue.canonicalEntityKey);
        }
      }
      sprintClues.push(draw.clue);
      this.seenEntitiesInMatch.push(draw.clue.canonicalEntityKey);
      sprintSkippedKeys.push(draw.clue.canonicalEntityKey);
    }

    const wcRes = await this.ui.openWinnersCircleSprintV9({
      clues: sprintClues,
      totalClockSec: 45.0,
      onTapSfx: () => this.audio.playUiTap(),
      onAnswerSfx: (ok) => {
        this.playAnswerLockInAudio(false);
        this.audio.playAnswerReveal(ok, false);
      },
      onPassSfx: () => this.audio.playKnifeSwitch(),
      onCompleteSfx: (swept) => this.audio.playEpisodeCeremonyFanfare(swept),
    });
    if (this.disposed || gen !== this.matchGenerationId) return 0;

    const bonusSc = computeWinnerCircleShowroomCashV9(
      wcRes.bonusCashEarned,
      wcRes.sweptAllSix,
    );
    if (bonusSc > 0) {
      creditShowroomCashV9(bonusSc, "45s Winner's Circle Sprint");
    }
    if (wcRes.sweptAllSix) {
      awardFreeCurtainTicketsV9(1);
      this.setStudioSignAndCrowd('APPLAUSE', 'OVATION', 2800);
      this.ui.showLiveToast(
        `🏆 6/6 WINNER'S CIRCLE SWEEP! +$${bonusSc.toLocaleString()} SHOWROOM DOLLARS & +1 FREE CURTAIN TICKET!`,
        'emerald',
        3200,
      );
    } else if (bonusSc > 0) {
      this.ui.showLiveToast(
        `⚡ WINNER'S CIRCLE COMPLETE! +$${bonusSc.toLocaleString()} SHOWROOM CASH BANKED!`,
        'emerald',
        2600,
      );
    }
    return bonusSc;
  }

  private async finishMatchCeremony(gen: number): Promise<void> {
    this.phase = 'CEREMONY';
    this.syncTopBroadcastBug();
    this.announcer.setPhase('CEREMONY');
    this.reboundPot.setVisible(false);
    this.pipMonitor.hide();
    this.vfx.clearTransientPopups();
    this.ui.hideRivalTurnChyron();
    this.ui.setBoardModeBanner(null);
    this.clearBoothCheatTell();
    this.ui.setSabotageWarningActive(false);
    this.focusCameraOnTile(null, 0);
    const ceremonyReduced = this.campaign.getState().settings.reducedMotion;
    this.vfx.burstFinaleCeremonySpotlight(2600, ceremonyReduced);
    this.stageWorld?.triggerFinaleSpotlightSweep?.(true);
    this.activeVaultRenderer?.setFinaleShowcaseBoost(true);
    this.audio.setTrapdoorBlitzActive(false);
    this.audio.setBellamySpiteChop(false);
    this.audio.setCensorMicHold(false, 0);

    const isCoChampionTie =
      !this.isDailyBroadcast &&
      this.playerMatchScore === this.rivalMatchScore &&
      this.playerMatchScore > 0;
    const didWin = this.isDailyBroadcast
      ? this.playerMatchScore >= this.rivalMatchScore
      : this.playerMatchScore > this.rivalMatchScore || isCoChampionTie;
    this.audio.playEpisodeCeremonyFanfare(didWin);
    if (didWin) {
      this.triggerApplauseSign(3.2);
      if (this.isDailyBroadcast) {
        this.vfx.burstLivingColorConfetti('MEDIUM');
        this.vfx.flashStudioAudienceBulbs({ count: 16, durationMs: 1100 });
        this.announcer.dismissImmediate();
      } else {
        this.vfx.celebrateEpisodeWin(
          isCoChampionTie ? '★ STUDIO CO-CHAMPIONS! ★' : '★ STUDIO CHAMPION! ★',
          `$${this.playerMatchScore.toLocaleString()} PURSE WON`,
        );
        this.announcer.onEpisodeVictory({
          rivalId: this.activeBlueprint.rivalId,
          playerCash: this.playerMatchScore,
          rivalCash: this.rivalMatchScore,
        });
      }
    }

    // Daily 1966 Broadcast Shareable Result Card (Streak-Safe Archive Replay Support)!
    if (this.isDailyBroadcast && this.activeDailyBlueprint) {
      const dailySc = computeMatchShowroomCashV9({
        matchPurse: this.playerMatchScore,
        won: didWin,
        isOfficialDailyFirstRun: !this.isArchiveDailyReplay,
        mode: 'DAILY',
      });
      if (dailySc > 0) {
        creditShowroomCashV9(dailySc, 'Daily 1966 Broadcast');
      }
      const rivalName =
        CAST_PROFILES_V7[this.activeBlueprint.rivalId]?.name ?? 'Studio Champion';
      const updatedDaily = this.isArchiveDailyReplay
        ? recordArchiveDailyResultV8({
            dateIso: this.activeDailyBlueprint.dateIso,
            episodeNumber: this.activeDailyBlueprint.dailyNumber,
            playerCash: this.playerMatchScore,
            rivalCash: this.rivalMatchScore,
            won: didWin,
            tileHistory: this.dailyTileHistory,
          })
        : recordDailyBroadcastCompletionV7({
            dateIso: this.activeDailyBlueprint.dateIso,
            episodeNumber: this.activeDailyBlueprint.dailyNumber,
            playerCash: this.playerMatchScore,
            rivalCash: this.rivalMatchScore,
            won: didWin,
            tileHistory: this.dailyTileHistory,
          });
      recordMatchCompletedStatV8({
        tsIso: new Date().toISOString(),
        matchType: 'DAILY',
        label: `DAILY #${this.activeDailyBlueprint.dailyNumber}`,
        boardPlayMode: this.activeBoardModeV9,
        rivalName,
        playerCash: this.playerMatchScore,
        rivalCash: this.rivalMatchScore,
        won: didWin,
        cluesAnswered: Math.max(1, this.cluesAnsweredInMatch),
        cluesCorrect: this.correctCountInMatch,
        bestMatchStreak: Math.max(this.maxStreakInMatch, this.currentStreak),
      });
      if (didWin) {
        void this.audio.voices.playPoolVoice('POOL_DAILY_WIN');
      } else {
        void this.audio.voices.playCue(
          this.activeDailyBlueprint.dailyNumber % 2 === 0
            ? 'VO_W4_DAILY_CLOSE_1'
            : 'VO_CEREMONY_CLOSE_LOSS',
        );
      }
      this.ui.showTopBroadcastBug(false, false);
      const stageName = STAGE_WORLD_SPECS_V7[this.activeBlueprint.stageId].name;
      const action = await this.titleHub.showDailyBroadcastResultModal({
        save: updatedDaily,
        rivalName,
        stageName,
        dateLabel: this.activeDailyBlueprint.displayDateShort,
      });
      if (this.disposed || gen !== this.matchGenerationId) return;
      if (action === 'PLAY_AGAIN') {
        await this.startDailyBroadcastMatch(
          this.isArchiveDailyReplay ? this.activeDailyBlueprint.dateIso : undefined,
        );
      } else {
        this.returnToTitleHub();
      }
      return;
    }

    // Sweeps Week 5-Night Gauntlet Resolution
    if (this.activeSweepsMatchContext) {
      const sweepsCtx = this.activeSweepsMatchContext;
      this.activeSweepsMatchContext = null;
      const sweepsRes = resolveSweepsNightResultV9({
        won: didWin,
        matchPurse: this.playerMatchScore,
        isRevengeMatch: sweepsCtx.isRevengeMatch,
      });
      recordMatchCompletedStatV8({
        tsIso: new Date().toISOString(),
        matchType: 'SWEEPS_WEEK',
        label: `SWEEPS NIGHT ${sweepsCtx.night}`,
        boardPlayMode: this.activeBoardModeV9,
        rivalName: CAST_PROFILES_V7[this.activeBlueprint.rivalId]?.name ?? 'Studio Champion',
        playerCash: this.playerMatchScore,
        rivalCash: this.rivalMatchScore,
        won: didWin,
        cluesAnswered: Math.max(1, this.cluesAnsweredInMatch),
        cluesCorrect: this.correctCountInMatch,
        bestMatchStreak: Math.max(this.maxStreakInMatch, this.currentStreak),
      });
      if (didWin) {
        await this.maybeOfferWinnersCircle(gen, sweepsRes.showroomCashAwarded);
        if (this.disposed || gen !== this.matchGenerationId) return;
      }
      this.returnToTitleHub();
      this.ui.showLiveToast(
        didWin
          ? `📺 NIGHT ${sweepsCtx.night} WON! +$${sweepsRes.showroomCashAwarded.toLocaleString()} SHOWROOM DOLLARS${sweepsRes.plinkoTokensAwarded > 0 ? ` · +${sweepsRes.plinkoTokensAwarded} PLINKO` : ''}`
          : `📺 NIGHT ${sweepsCtx.night} CONSOLATION: +$${sweepsRes.showroomCashAwarded.toLocaleString()} SHOWROOM DOLLARS — PLAY REVENGE MATCH!`,
        didWin ? 'emerald' : 'brass',
        3200,
      );
      await this.openSweepsWeekFlow();
      return;
    }

    const matchShowroomCash = computeMatchShowroomCashV9({
      matchPurse: this.playerMatchScore,
      won: didWin,
      isQuickRematchWin: this.isQuickPlay && didWin && this.isQuickRematchPending,
      mode: this.isQuickPlay ? 'QUICK' : 'CAMPAIGN',
    });
    if (matchShowroomCash > 0) {
      creditShowroomCashV9(
        matchShowroomCash,
        didWin ? 'Match Victory Showroom Cash' : '50% Consolation Showroom Cash',
      );
    }
    if (this.isQuickPlay && didWin) {
      this.isQuickRematchPending = false;
    }

    const saveBefore = this.campaign.getState();
    // P0 Quick-Play Isolation: Quick Show NEVER mutates Campaign `returningChampStreak`, `currentEpisode`, or purses!
    const nextChampStreak = !this.isQuickPlay
      ? didWin
        ? (saveBefore.returningChampStreak ?? 0) + 1
        : 0
      : 0;
    if (!this.isQuickPlay) {
      saveBefore.returningChampStreak = nextChampStreak;
      if (didWin && nextChampStreak >= 2) {
        this.cleanBonusCashInMatch += nextChampStreak * 75;
      }
      if (this.censorShieldChargedThisMatch && didWin) {
        this.cleanBonusCashInMatch += 250;
      }
    }

    // Wave-4 1966 Career Achievement Medals & Balatro-Style Mode/Difficulty Mastery Stamps!
    const earnedCareerMedals: CareerMedalIdV7[] = [];
    if (this.maxStreakInMatch >= 5) earnedCareerMedals.push('SHUTOUT_STREAK');
    if (this.crackedVaultOrSafeInMatch) earnedCareerMedals.push('SAFE_CRACKER');
    if (this.bigWheelHighRollInMatch) earnedCareerMedals.push('WHEEL_HIGH_ROLLER');
    if (this.dodgedGremlinInMatch) earnedCareerMedals.push('GREMLIN_DODGER');
    if (didWin && this.wonClutchTurn10InMatch) earnedCareerMedals.push('CLUTCH_TURN10_WINNER');
    if (this.newlyScoutedWeakInMatch.length > 0 || this.newlyScoutedStrongInMatch.length > 0) {
      earnedCareerMedals.push('SCOUTING_DETECTIVE');
    }
    if (didWin && !this.usedLifelineInMatch) {
      earnedCareerMedals.push('NO_LIFELINE_PURIST');
    }
    if (!this.isQuickPlay && didWin && nextChampStreak >= 2) {
      earnedCareerMedals.push('RETURNING_CHAMP_CROWN');
    }

    if (!saveBefore.careerMedalCounts) saveBefore.careerMedalCounts = {};
    let medalBonusTotal = 0;
    for (const mId of earnedCareerMedals) {
      saveBefore.careerMedalCounts[mId] = (saveBefore.careerMedalCounts[mId] ?? 0) + 1;
      medalBonusTotal += CAREER_MEDAL_SPECS_V7[mId].bonusCash;
      if (!this.isQuickPlay) {
        this.cleanBonusCashInMatch += CAREER_MEDAL_SPECS_V7[mId].bonusCash;
      }
    }

    // Record Board-Mode & Difficulty Mastery strictly on `didWin === true` (NEVER on a loss!)
    if (didWin) {
      if (!Array.isArray(saveBefore.masteredBoardModes)) saveBefore.masteredBoardModes = [];
      if (!saveBefore.masteredBoardModes.includes(this.activePlayMode)) {
        saveBefore.masteredBoardModes.push(this.activePlayMode);
      }
      if (!Array.isArray(saveBefore.masteredBoardModesV9)) saveBefore.masteredBoardModesV9 = [];
      if (!saveBefore.masteredBoardModesV9.includes(this.activeBoardModeV9)) {
        saveBefore.masteredBoardModesV9.push(this.activeBoardModeV9);
      }
      const activeDiff: DifficultyModeV7 = saveBefore.settings.difficultyMode ?? 'PRIMETIME_NORMAL';
      if (!Array.isArray(saveBefore.masteredDifficulties)) saveBefore.masteredDifficulties = [];
      if (!saveBefore.masteredDifficulties.includes(activeDiff)) {
        saveBefore.masteredDifficulties.push(activeDiff);
      }
      if (!Array.isArray(saveBefore.masteredModeDifficulties)) {
        saveBefore.masteredModeDifficulties = [];
      }
      const pairKey = `${this.activePlayMode}:${activeDiff}`;
      if (!saveBefore.masteredModeDifficulties.includes(pairKey)) {
        saveBefore.masteredModeDifficulties.push(pairKey);
      }
    }

    const bestMatchStreakRecorded = Math.max(this.maxStreakInMatch, this.currentStreak);
    recordMatchCompletedStatV8({
      tsIso: new Date().toISOString(),
      matchType: this.isQuickPlay ? 'QUICK_PLAY' : 'CAMPAIGN',
      label: this.isQuickPlay ? 'QUICK' : this.activeBlueprint.code,
      boardPlayMode: this.activeBoardModeV9,
      rivalName: CAST_PROFILES_V7[this.activeBlueprint.rivalId]?.name ?? 'Studio Champion',
      playerCash: this.playerMatchScore,
      rivalCash: this.rivalMatchScore,
      won: didWin,
      cluesAnswered: Math.max(1, this.cluesAnsweredInMatch),
      cluesCorrect: this.correctCountInMatch,
      bestMatchStreak: bestMatchStreakRecorded,
    });
    void this.audio.voices.playCue(
      isCoChampionTie
        ? 'VO_CEREMONY_CO_CHAMPION'
        : didWin
          ? nextChampStreak >= 2
            ? 'VO_CEREMONY_RETURNING_STREAK'
            : 'VO_CEREMONY_NEW_CHAMPION'
          : 'VO_CEREMONY_CLOSE_LOSS',
    );

    this.maxStreakInMatch = 0;
    this.crackedVaultOrSafeInMatch = false;
    this.bigWheelHighRollInMatch = false;
    this.dodgedGremlinInMatch = false;
    this.wonClutchTurn10InMatch = false;

    const summary: EpisodeOutcomeSummaryV7 = this.isQuickPlay
      ? {
          wonMatch: didWin,
          cleanCashAdded: didWin
            ? this.playerMatchScore + medalBonusTotal
            : medalBonusTotal,
          contrabandCashAdded: 0,
          grudgeBountyReclaimed: 0,
          grudgeBountyStoredOnLoss: 0,
          triggeredVaultDropNext: false,
          liberatedRival: null,
          resolvedCoupRegime: saveBefore.activeCoupRegime,
          unlockedEnding: null,
          newlyUnlockedTrophies: [],
          nextEpisodeNumber: saveBefore.currentEpisode,
        }
      : this.campaign.recordEpisodeOutcome({
          blueprint: this.activeBlueprint,
          playerMatchScore: this.playerMatchScore,
          // Non-zero exact Turn-10 tie (`$1,500 === $1,500`) resolves as Co-Champion Win with exact dollar ledger!
          rivalMatchScore: isCoChampionTie ? this.rivalMatchScore - 1 : this.rivalMatchScore,
          respectedAmberTruce: this.respectedAmberTruceInMatch && !this.poachedAmberTruceInMatch,
          poachedAmberTruce: this.poachedAmberTruceInMatch,
          canaryAction: this.pocketedCanaryThisMatch ? 'POCKETED' : 'BURNED',
          boothArrestsInMatch: this.boothArrestsInMatch,
          cleanBonusCash: this.cleanBonusCashInMatch,
          contrabandBonusCash: this.contrabandBonusCashInMatch,
          seenEntityKeysInMatch: this.seenEntitiesInMatch,
          earnedTrophyIdsInMatch: Array.from(this.earnedTrophiesInMatch),
          chosenCoupRegime: this.chosenCoupRegimeForPivot,
        });
    this.campaign.saveToStorage();
    this.persistShowrunnerMeta();

    if (summary.newlyUnlockedTrophies.length > 0) {
      this.audio.playTrophyUnlockChime();
    } else if (earnedCareerMedals.length > 0) {
      const hasPlatinum = earnedCareerMedals.some(
        (mId) => CAREER_MEDAL_SPECS_V7[mId].tier === 'PLATINUM CROWN',
      );
      const hasGold = earnedCareerMedals.some(
        (mId) => CAREER_MEDAL_SPECS_V7[mId].tier === 'GOLD TROPHY',
      );
      const hasSilver = earnedCareerMedals.some(
        (mId) => CAREER_MEDAL_SPECS_V7[mId].tier === 'SILVER MEDAL',
      );
      const chimeTier: 'BRONZE' | 'SILVER' | 'GOLD' | 'PLATINUM' = hasPlatinum
        ? 'PLATINUM'
        : hasGold
          ? 'GOLD'
          : hasSilver
            ? 'SILVER'
            : 'BRONZE';
      const maybeMedalChime = (
        this.audio as unknown as {
          playMedalRibbonChime?: (tier: 'BRONZE' | 'SILVER' | 'GOLD' | 'PLATINUM') => void;
        }
      ).playMedalRibbonChime;
      if (typeof maybeMedalChime === 'function') {
        maybeMedalChime.call(this.audio, chimeTier);
      } else {
        this.audio.playTrophyUnlockChime();
      }
    }

    // Preview Next Episode Champion & Combinatorial Board Mode for the Ceremony Teaser CTA!
    const nextBp = this.campaign.getCurrentEpisodeBlueprint();
    const previewNextCombo = drawCombinatorialBoardComboV7({
      episodeNumber: nextBp.episodeNumber,
      isCampaignEp1: false,
      fallbackBoardId: nextBp.boardId,
      recentCombos: this.campaign.getState().recentBoardCombos,
      seed: nextBp.episodeNumber * 2654435761 + this.campaign.getState().episodesPlayed * 40503,
    });
    const nextRivalName =
      CAST_PROFILES_V7[nextBp.rivalId]?.name ?? 'New Challenger';
    const nextBoardModeTitle =
      BOARD_MODE_RULE_BANNERS_V7[previewNextCombo.playMode].modeTitle;
    const rivalNotebook = this.getOrInitRivalNotebook(this.activeBlueprint.rivalId);
    const rivalProf = CAST_PROFILES_V7[this.activeBlueprint.rivalId];

    if (didWin) {
      await this.maybeOfferWinnersCircle(gen, matchShowroomCash);
      if (this.disposed || gen !== this.matchGenerationId) return;
    }

    let rematchTriggeredFromCeremony = false;
    const ceremonyChoice = await this.ui.playDualPurseCeremony(
      this.activeBlueprint,
      this.playerMatchScore,
      this.rivalMatchScore,
      summary,
      {
        returningChampStreak: nextChampStreak,
        newlyScoutedWeak: this.newlyScoutedWeakInMatch,
        newlyScoutedStrong: this.newlyScoutedStrongInMatch,
        scoutedPlaystyleLabel:
          rivalNotebook.traitRevealed && rivalProf?.playstyle
            ? `${rivalProf.playstyle.replace(/_/g, ' ')} (${(rivalProf.temperament ?? 'STEADY').replace(/_/g, ' ')})`
            : undefined,
        nextRivalName: !this.isQuickPlay ? nextRivalName : undefined,
        nextBoardModeTitle: !this.isQuickPlay ? nextBoardModeTitle : undefined,
        nextCliffhangerTeaser:
          !this.isQuickPlay && !this.activeBlueprint.isFinale
            ? this.resolveNextEpisodeCliffhangerTeaser(nextBp)
            : undefined,
        allowBackstageCustomization: !this.isQuickPlay,
        earnedCareerMedals,
        isCoChampionTie,
        consolationShowroomCash: !didWin ? matchShowroomCash : undefined,
        rematchButtonLabel: !didWin ? '🔥 PLAY RETURN CHAMPION REMATCH' : undefined,
        onRematchClick: !didWin
          ? () => {
              rematchTriggeredFromCeremony = true;
              if (this.isQuickPlay) {
                this.quickRematchNonce += 1;
                this.isQuickRematchPending = true;
              } else {
                const rm = this.campaign.startReturnChampionRematch(
                  this.activeBlueprint.episodeNumber,
                );
                this.activeAntiWallMercy = rm.mercy;
                this.activeMatchRetryNonce = rm.matchRetryNonce;
              }
            }
          : undefined,
      },
    );
    this.stageWorld?.triggerFinaleSpotlightSweep?.(false);
    this.activeVaultRenderer?.setFinaleShowcaseBoost(false);
    if (this.disposed || gen !== this.matchGenerationId) return;

    // Flush any Waiver Perks, Prop Shop equips, or Buyout Spokes adjusted during Ceremony!
    this.campaign.saveToStorage();
    this.persistShowrunnerMeta();

    if (ceremonyChoice === 'SAVE_AND_EXIT') {
      this.audio.playRubberStamp();
      const wasQuickPlay = this.isQuickPlay;
      this.returnToTitleHub();
      this.ui.showLiveToast(
        wasQuickPlay
          ? '✓ QUICK SHOW STATS, SCOUTING & MEDALS SAVED!'
          : `✓ PROGRESS SAVED — READY FOR ${nextBp.code} ANYTIME!`,
        'emerald',
        3200,
      );
      return;
    }

    if (this.isQuickPlay) {
      if (ceremonyChoice === 'PLAY_AGAIN') {
        this.audio.playTileSelect();
        await this.handleQuickPlayLaunch(
          this.activeQuickPlaySelection,
          rematchTriggeredFromCeremony || !didWin,
        );
        return;
      }
      this.returnToTitleHub();
      return;
    }

    if (!didWin && rematchTriggeredFromCeremony) {
      const rmBp = this.campaign.getCurrentEpisodeBlueprint();
      this.activeBlueprint = rmBp;
      this.ui.showTopBroadcastBug(false, false);
      this.skipCurtainRaiserOnce = true;
      await this.startMatch(rmBp, false, false);
      return;
    }

    // Seamless Next-Episode Progression:
    // Only interrupt for Coup Pivot regime choice; otherwise launch straight into Next Match's ~3s Curtain-Raiser!
    this.activeBlueprint = nextBp;
    this.ui.showTopBroadcastBug(false, false);

    if (nextBp.isCoupPivot) {
      this.audio.enterGreenRoom();
      const { chosenRegime } = await this.ui.showGreenRoomCallSheet(nextBp);
      if (this.disposed || gen !== this.matchGenerationId) return;
      this.chosenCoupRegimeForPivot = chosenRegime;
    }

    await this.startMatch(nextBp, false, false, previewNextCombo);
  }

  private async runCouchPartyFinale(gen: number): Promise<void> {
    if (this.disposed || gen !== this.matchGenerationId || !this.activeCouchDirector) return;
    const director = this.activeCouchDirector;
    this.phase = 'CEREMONY';
    this.reboundPot.setVisible(false);
    this.pipMonitor.hide();
    this.ui.hideRivalTurnChyron();
    this.ui.setBoardModeBanner(null);

    const save = this.campaign.getState();
    const catSeed =
      ((this.activeMatchSeedOffset + director.spec.totalTurns * 19 + 7) >>> 0) %
      ALL_CATEGORIES_V7.length;
    const finalCat = ALL_CATEGORIES_V7[catSeed] ?? 'HEADLINES';
    const draw = this.corpus.drawClueForTurn({
      category: finalCat,
      maxDifficulty: 3,
      preferredToyId: 'TOY_01_KNIFE_SWITCH',
      preferredCardStyle: 'CLASSIC_CUE',
      excludeTwoPaddle: true,
      forceClassicFourChoice: true,
      isBlitz: false,
      recentEntities: this.seenEntitiesInMatch,
    });
    const rawCouchSec = resolveQuestionTimerSecondsV8(save.settings.questionTimerMode);
    const configuredSec = rawCouchSec === 30 ? 35 : rawCouchSec;

    const showdown = await runCouchBlindFinalShowdownV8(this.uiRoot, {
      spec: director.spec,
      p1Cash: this.playerMatchScore,
      p2Cash: this.rivalMatchScore,
      p1FinalWagerShield: director.hasFinalWagerShield(0),
      p2FinalWagerShield: director.hasFinalWagerShield(1),
      clue: draw.clue,
      clueTimerSec: configuredSec ?? 90,
      reducedMotion: save.settings.reducedMotion,
      onTapSfx: () => this.audio.playUiTap(),
      onSealEnvelopeSfx: () => this.audio.playRubberStamp(),
      onClockTickSfx: (rem) => this.audio.playCountdownTick(rem),
      onRevealAnswerSfx: (ok) => this.audio.playAnswerReveal(ok, false),
      onFlipPodiumSfx: (_idx, ok) => {
        if (ok) this.audio.playRivalTileClaim();
        else this.audio.playSplitFlapTick();
      },
      onCelebrateSfx: () => {
        this.audio.playEpisodeCeremonyFanfare(true);
        this.vfx.burstLivingColorConfetti('MEDIUM');
      },
      onVoiceCue: (cueId) => {
        void this.audio.voices.playCue(cueId);
      },
    });
    if (this.disposed || gen !== this.matchGenerationId) return;

    const evaluation = director.applyFinalShowdownOutcome(showdown, draw.clue.answerIdx, {
      p1TimedOut: showdown.p1TimedOut,
      p2TimedOut: showdown.p2TimedOut,
    });
    this.playerMatchScore = evaluation.finalP1Cash;
    this.rivalMatchScore = evaluation.finalP2Cash;
    this.syncTopBroadcastBug();
    void this.audio.voices.playCue(
      evaluation.finalP1Cash >= evaluation.finalP2Cash
        ? 'VO_W4_COUCH_WIN_1'
        : 'VO_W4_COUCH_WIN_2',
    );

    recordMatchCompletedStatV8({
      tsIso: new Date().toISOString(),
      matchType: 'COUCH_2P',
      label: '2P COUCH',
      boardPlayMode: this.activeBoardModeV9,
      rivalName: director.spec.podium2.name,
      playerCash: evaluation.finalP1Cash,
      rivalCash: evaluation.finalP2Cash,
      won: evaluation.winnerPodium === 0 || evaluation.winnerPodium === 'CO_CHAMPIONS',
      cluesAnswered: Math.max(1, director.turnsTaken[0] + 1),
      cluesCorrect: director.correctClues[0] + (evaluation.p1Correct ? 1 : 0),
      bestMatchStreak: director.bestStreaks[0],
    });
    const couchSc = computeCouchShowdownShowroomCashV9(
      Math.max(1, director.turnsTaken[0] + director.turnsTaken[1] + 1),
    );
    if (couchSc > 0) {
      creditShowroomCashV9(couchSc, '2P Couch Showdown');
    }

    const ceremonyAction = await showCouchWinnerCheckCeremonyV8(this.uiRoot, {
      spec: director.spec,
      evaluation,
      p1CorrectClues: director.correctClues[0] + (evaluation.p1Correct ? 1 : 0),
      p2CorrectClues: director.correctClues[1] + (evaluation.p2Correct ? 1 : 0),
      p1BestStreak: director.bestStreaks[0],
      p2BestStreak: director.bestStreaks[1],
      p1Gremlins: director.gremlins[0],
      p2Gremlins: director.gremlins[1],
      reducedMotion: save.settings.reducedMotion,
      onTapSfx: () => this.audio.playUiTap(),
      onCelebrateSfx: () => this.vfx.burstLivingColorConfetti('MEDIUM'),
      onVoiceCue: (cueId) => {
        void this.audio.voices.playCue(cueId);
      },
    });
    if (this.disposed || gen !== this.matchGenerationId) return;

    if (ceremonyAction === 'REMATCH_SWAP_FIRST_PICK') {
      const swapped = director.buildSwappedRematchSpec();
      await this.openCouchPartyFlow(swapped);
      return;
    }
    this.activeCouchDirector = null;
    this.returnToTitleHub();
  }

  private syncTopBroadcastBug(emotionOverride?: PortraitEmotionV7): void {
    const emotion: PortraitEmotionV7 =
      emotionOverride ??
      (this.boothTellActive
        ? 'TELL'
        : this.playerMatchScore - this.rivalMatchScore >= 450
          ? 'RATTLED'
          : 'POISED');

    const activeRivalProfile =
      CAST_PROFILES_V7[this.activeBlueprint.rivalId] ?? CAST_PROFILES_V7.CARMEN_DELGADO;
    const activeTurnSide: 'PLAYER' | 'RIVAL' | 'BOTH' =
      this.phase === 'HUB'
        ? 'BOTH'
        : this.phase === 'RIVAL_TURN'
          ? 'RIVAL'
          : 'PLAYER';
    this.engine.setPodiumMatchState(
      this.playerMatchScore,
      this.rivalMatchScore,
      activeRivalProfile.name,
      activeRivalProfile.portraitAsset.split('/').pop(),
      this.phase === 'HUB',
      activeTurnSide,
    );

    this.ui.updateTopBroadcastBug({
      playerCash: this.playerMatchScore,
      rivalCash: this.rivalMatchScore,
      turnNumber: this.turnNumber,
      totalTurns: this.totalTurnsInCurrentMatch,
      streak: this.currentStreak,
      rivalId: this.activeBlueprint.rivalId,
      rivalEmotion: emotion,
      boothTellLive: this.boothTellActive,
      isDailyBroadcast: this.isDailyBroadcast,
      dailyEpisodeNumber: this.isDailyBroadcast
        ? this.activeDailyBlueprint?.dailyNumber
        : undefined,
      actNumber: this.getCurrentBroadcastAct(),
      isAct2Boosted: this.isAct3Showdown,
      isFinalWager: this.isFinalWagerPhase,
      turboEnabled: this.turboModeEnabled,
      mercyBellState: this.computeMercyBellState(),
      hotMicShowButton: Boolean(this.activeCouchDirector && this.phase === 'BOARD_SELECT'),
      hotMicAvailable: this.activeCouchDirector
        ? this.activeCouchDirector.canArmHotMic()
        : false,
      hotMicArmed: this.activeCouchDirector ? this.activeCouchDirector.hotMicArmed : false,
      blitzMode: this.isStandaloneBlitz,
      podiumTrimId: loadShowroomLedgerV9().equipped.PODIUM_TRIM,
    });
  }

  // --------------------------------------------------------------------------
  // 60fps Frame Update (3D Kinesthetics, ANSI VU Needle, Timers, Censor Hold)
  // --------------------------------------------------------------------------

  private onFrame(dtSec: number): void {
    const boardDt =
      this.phase === 'RIVAL_TURN' && this.turboModeEnabled
        ? dtSec * 4.0
        : this.phase === 'RIVAL_TURN' &&
            (this.rivalFastForwardHeld || this.rivalTurnSkipRequested)
          ? dtSec * (this.rivalTurnSkipRequested ? 3.5 : 2.2)
          : dtSec;

    this.board.update(boardDt);

    // Live 300ms ANSI Ballistic VU Meter driven by real Master WebAudio AnalyserNode
    const vu = this.audio.getBallisticVuState(dtSec);
    this.ui.updateVuNeedle(vu.needleAngleDeg, vu.peakLedActive);

    // Continuous Mic Shield Capacitor Hold (< 2.1kHz warm saturation — blocks Booth Timer Cut!)
    if (this.censorHeld) {
      this.censorCharge01 = Math.min(1, this.censorCharge01 + dtSec / 2.2);
      this.audio.setCensorMicHold(true, this.censorCharge01);
      if (this.censorCharge01 >= 1 && !this.censorShieldChargedThisMatch) {
        this.censorShieldChargedThisMatch = true;
        this.audio.setBellamySpiteChop(false);
        this.audio.playRubberStamp();
        this.ui.showLiveToast(
          'MIC SHIELD LOCKED ✓ — BOOTH TIMER SABOTAGE BLOCKED (+$250 WIN BONUS)',
          'emerald',
          2400,
        );
      }
      this.ui.updateCensorPaddleProgress(this.censorCharge01, this.censorShieldChargedThisMatch);
    } else if (this.censorCharge01 > 0 && !this.censorShieldChargedThisMatch) {
      this.censorCharge01 = Math.max(0, this.censorCharge01 - dtSec * 0.65);
      this.ui.updateCensorPaddleProgress(this.censorCharge01, false);
    }

    const utilityModalPaused = this.ui.isUtilityModalOpen() || this.coachModalOpen;

    // Live 8.0s Booth Cheat Tell Window (Paused while a utility or coach modal is open!)
    if (this.boothTellActive && !utilityModalPaused) {
      this.boothTellRemainingSec -= dtSec;
      if (this.boothTellChannel === 'SOLENOID_SPARK') {
        this.boothTellSparkAccumSec += dtSec;
        if (this.boothTellSparkAccumSec >= 0.85) {
          this.boothTellSparkAccumSec = 0;
          const openTile = this.board.getTiles().find((t) => t.state === 'OPEN');
          if (openTile) {
            this.engine.triggerSolenoidSpark(
              this.board.getTileWorldPosition(openTile.index),
              18,
            );
          }
        }
      }
      if (this.boothTellRemainingSec <= 0) {
        this.clearBoothCheatTell();
        this.syncTopBroadcastBug();
      }
    }

    // Continuous 60-Second Blitz Clock + Pass Cooldown + Final 5-Second Studio Ticks
    if (this.isStandaloneBlitz && !utilityModalPaused && !this.blitzTransitionBusy) {
      if (this.blitzPassCooldownSec > 0) {
        this.blitzPassCooldownSec = Math.max(0, this.blitzPassCooldownSec - dtSec);
        const roundedCd = Math.ceil(this.blitzPassCooldownSec);
        if (roundedCd !== this.blitzLastCooldownHudRounded) {
          this.syncBlitzHud();
        }
      }
      this.blitzTimeRemainingSec = Math.max(0, this.blitzTimeRemainingSec - dtSec);
      this.ui.updateQuestionCountdown(this.blitzTimeRemainingSec);
      const ceilBlitz = Math.max(0, Math.ceil(this.blitzTimeRemainingSec));
      if (ceilBlitz <= 5 && ceilBlitz !== this.blitzLastTickedSec) {
        this.blitzLastTickedSec = ceilBlitz;
        this.audio.playCountdownTick(ceilBlitz);
        if (ceilBlitz === 5) {
          this.setStudioSignAndCrowd('JACKPOT', 'GASP', 1800);
        }
      }
      if (this.blitzTimeRemainingSec <= 0) {
        void this.finishStandaloneBlitz(this.blitzGenId);
      }
      return;
    }

    // Live Question Countdown + Audible Final 5-Second Horological Studio Clock Ticks
    // (Freezes while a utility modal is open OR the instant `onLockInStart` fires!)
    if (
      this.phase === 'QUESTION_OPEN' &&
      this.activeClue &&
      !this.activeNoTimerInTurn &&
      !this.isAnswerLockingIn &&
      !utilityModalPaused
    ) {
      this.remainingClueSec -= dtSec;
      this.ui.updateQuestionCountdown(this.remainingClueSec);

      const ceilSec = Math.max(0, Math.ceil(this.remainingClueSec));
      if (ceilSec <= 5 && ceilSec !== this.lastTickedWholeSec) {
        this.lastTickedWholeSec = ceilSec;
        this.audio.playCountdownTick(ceilSec);
        if (ceilSec === 5) {
          this.setStudioSignAndCrowd('JACKPOT', 'GASP', 1500);
          void this.audio.voices.playClockFiveSecWarning();
        }
      }

      if (this.remainingClueSec <= 0) {
        const clue = this.activeClue;
        const timeoutResolution: ToyResolutionV7 = {
          isCorrect: false,
          accuracyRatio: 0,
          chipMultiplier: 1.0,
          chosenSummary: 'Time Expired',
          trueAnswerDisplay: clue.cyanotype
            ? clue.cyanotype.targetZoneName
            : clue.choices[clue.answerIdx],
          triggeredKlaxon: false,
          fellForPoisonedFix: false,
        };
        if (this.activeFinalWagerResolveHandler) {
          const fwResolve = this.activeFinalWagerResolveHandler;
          this.activeFinalWagerResolveHandler = null;
          fwResolve(timeoutResolution);
        } else {
          void this.resolvePlayerTurn(timeoutResolution);
        }
      }
    }
  }

  // --------------------------------------------------------------------------
  // Direct 3D Canvas Raycasting & Desktop Keyboard Shortcuts
  // --------------------------------------------------------------------------

  private setRaycasterFromClient(clientX: number, clientY: number): boolean {
    const rect = this.engine.renderer.domElement.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return false;
    const ndc = new THREE.Vector2(
      ((clientX - rect.left) / rect.width) * 2 - 1,
      -(((clientY - rect.top) / rect.height) * 2 - 1),
    );
    this.engine.raycaster.setFromCamera(ndc, this.engine.camera);
    return true;
  }

  private bindInputListeners(): void {
    const canvas = this.engine.renderer.domElement;

    const onPointerMove = (e: PointerEvent): void => {
      if (this.disposed) return;

      if (this.activePointers.has(e.pointerId)) {
        this.activePointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
      }

      // 2-Finger Pinch-to-Zoom on Mobile Touchscreens!
      if (this.activePointers.size === 2 && this.phase === 'BOARD_SELECT') {
        const pts = Array.from(this.activePointers.values());
        const distNow = Math.hypot(pts[1].x - pts[0].x, pts[1].y - pts[0].y);
        if (this.pinchInitialDist && this.pinchInitialDist > 12) {
          const nextZoom = this.engine.setUserZoom(
            this.pinchInitialZoom * (distNow / this.pinchInitialDist),
          );
          this.ui.updateZoomReadout(nextZoom);
          this.gestureDidPanOrPinch = true;
        }
        return;
      }

      if (this.draggingCrossfader && this.phase === 'BOARD_SELECT') {
        const rect = canvas.getBoundingClientRect();
        if (rect.width > 0) {
          const norm = ((e.clientX - rect.left) / rect.width) * 2 - 1;
          const snapped: -1 | 0 | 1 = norm < -0.22 ? -1 : norm > 0.22 ? 1 : 0;
          this.board.setCrossfaderPosition(snapped);
        }
        return;
      }

      // 1-Finger / Mouse Drag-to-Pan across the 3D Contraption Board!
      if (
        this.pointerDownPos &&
        this.lastDragClientPos &&
        this.activePointers.size === 1 &&
        this.phase === 'BOARD_SELECT'
      ) {
        const totalMove = Math.hypot(
          e.clientX - this.pointerDownPos.x,
          e.clientY - this.pointerDownPos.y,
        );
        if (totalMove > 12) {
          this.gestureDidPanOrPinch = true;
          this.board.setHoveredTile(null);
          canvas.style.cursor = 'grabbing';
          this.engine.panBoardCameraByPixels(
            e.clientX - this.lastDragClientPos.x,
            e.clientY - this.lastDragClientPos.y,
          );
          this.lastDragClientPos = { x: e.clientX, y: e.clientY };
          return;
        }
      }

      if (this.phase !== 'BOARD_SELECT') {
        canvas.style.cursor = 'default';
        return;
      }

      if (!this.setRaycasterFromClient(e.clientX, e.clientY)) return;
      const pick = this.board.updateHoverFromRaycaster(this.engine.raycaster);
      const stageHit = this.engine.pickInteractiveTarget(e.clientX, e.clientY);

      if (pick) {
        if (pick.type === 'TILE') {
          const t = this.board.getTile(pick.tileIndex);
          canvas.style.cursor =
            t && (t.state === 'OPEN' || t.state === 'BLITZ_SURVIVOR')
              ? 'pointer'
              : 'default';
        } else {
          canvas.style.cursor = 'pointer';
        }
      } else if (stageHit?.kind === 'ROW_C_GLINT' && this.boothTellActive) {
        canvas.style.cursor = 'pointer';
      } else {
        canvas.style.cursor = 'default';
      }
    };

    const onPointerDown = (e: PointerEvent): void => {
      if (this.disposed) return;
      if (this.phase === 'BOARD_SELECT' && performance.now() < this.boardSelectArmedAtMs) {
        return;
      }
      void this.unlockAudioAndSyncHub();
      this.activePointers.set(e.pointerId, { x: e.clientX, y: e.clientY });

      if (this.activePointers.size === 2) {
        const pts = Array.from(this.activePointers.values());
        this.pinchInitialDist = Math.hypot(pts[1].x - pts[0].x, pts[1].y - pts[0].y);
        this.pinchInitialZoom = this.engine.getUserZoom();
        this.gestureDidPanOrPinch = true;
        return;
      }

      this.pointerDownPos = { x: e.clientX, y: e.clientY };
      this.lastDragClientPos = { x: e.clientX, y: e.clientY };
      this.gestureDidPanOrPinch = false;

      if (this.phase === 'RIVAL_TURN') {
        this.rivalFastForwardHeld = true;
        this.rivalTurnSkipRequested = true;
        return;
      }

      if (this.phase !== 'BOARD_SELECT') return;
      if (!this.setRaycasterFromClient(e.clientX, e.clientY)) return;
      const pick = this.board.pickBoardInteraction(this.engine.raycaster);
      if (
        pick?.type === 'BOARD_GIMMICK' &&
        pick.boardId === 'BOARD_01_FUNK_CROSSFADER'
      ) {
        this.draggingCrossfader = true;
      }
    };

    const onPointerUp = (e: PointerEvent): void => {
      if (this.disposed) return;
      this.activePointers.delete(e.pointerId);
      if (this.activePointers.size < 2) {
        this.pinchInitialDist = null;
      }
      this.rivalFastForwardHeld = false;

      if (this.draggingCrossfader) {
        this.draggingCrossfader = false;
      }

      if (this.phase === 'BOARD_SELECT' && performance.now() < this.boardSelectArmedAtMs) {
        this.pointerDownPos = null;
        this.lastDragClientPos = null;
        this.gestureDidPanOrPinch = false;
        return;
      }

      const down = this.pointerDownPos;
      const wasPanOrPinch = this.gestureDidPanOrPinch;
      if (this.activePointers.size === 0) {
        this.pointerDownPos = null;
        this.lastDragClientPos = null;
        this.gestureDidPanOrPinch = false;
      }
      if (!down || wasPanOrPinch || this.phase !== 'BOARD_SELECT') return;

      // Generous 14px touch jitter tolerance for 1-handed mobile play
      const dist = Math.hypot(e.clientX - down.x, e.clientY - down.y);
      if (dist > 14) return;

      // 1) Check 3D Upstage Row-C Glint direct arrest click
      const stageHit = this.engine.pickInteractiveTarget(e.clientX, e.clientY);
      if (stageHit?.kind === 'ROW_C_GLINT' && this.boothTellActive) {
        this.handleBoothArrest();
        return;
      }

      // 2) Check 3D Contraption Board raycast hit (Tile / Toby's Mercy Switch / 3D Gimmick)
      if (!this.setRaycasterFromClient(e.clientX, e.clientY)) return;
      const pick = this.board.pickBoardInteraction(this.engine.raycaster);
      if (!pick) return;

      if (pick.type === 'TILE') {
        // Defer `selectBoardTile` out of `pointerup` AND arm a capture-phase trailing-click
        // shield (550ms) so the browser's synthesized `click` after `pointerup` NEVER auto-picks A/B/C/D!
        this.lastCanvasTileTapMs = performance.now();
        window.setTimeout(() => {
          if (!this.disposed) {
            void this.selectBoardTile(pick.tileIndex);
          }
        }, 0);
      } else if (pick.type === 'MERCY_SWITCH') {
        this.board.pullMercySwitch();
      } else if (pick.type === 'BOARD_GIMMICK') {
        this.board.activateBoardGimmick();
      }
    };

    const onQuestionPointerDownCapture = (e: PointerEvent): void => {
      if (this.disposed) return;
      const targetEl = e.target as HTMLElement | null;
      if (targetEl?.closest('#ws7-toy-mount, .ws7-question-stage')) {
        this.lastQuestionPointerDownMs = performance.now();
      }
    };

    const swallowTrailingBoardTapClick = (e: MouseEvent): void => {
      if (this.disposed) return;
      const elapsedSinceTap = performance.now() - this.lastCanvasTileTapMs;
      if (e.detail > 0 && elapsedSinceTap < 550) {
        const targetEl = e.target as HTMLElement | null;
        if (targetEl && targetEl !== canvas && targetEl.closest('#ws7-toy-mount, .ws7-question-stage')) {
          const hasFreshQuestionPress =
            elapsedSinceTap >= 320 && this.lastQuestionPointerDownMs > this.lastCanvasTileTapMs;
          if (!hasFreshQuestionPress) {
            e.preventDefault();
            e.stopPropagation();
            e.stopImmediatePropagation();
          }
        }
      }
    };

    const onKeyDown = (e: KeyboardEvent): void => {
      if (this.disposed) return;
      const tag = (document.activeElement?.tagName ?? '').toUpperCase();
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;

      void this.audio.unlock();

      if (e.key === ' ' && this.boothTellActive && !e.repeat) {
        e.preventDefault();
        this.handleBoothArrest();
        return;
      }

      if (e.key === 'Shift' && !e.repeat && this.phase === 'BOARD_SELECT') {
        this.handleCensorPaddleHold(true);
        return;
      }

      if ((e.key === 'f' || e.key === 'F') && !e.repeat && !e.ctrlKey && !e.metaKey && !e.altKey) {
        e.preventDefault();
        this.audio.playUiTap();
        void this.ui.handleFullscreenToggle();
        return;
      }

      // Direct 1..4 keyboard quick-throw when a choice-keyed contraption is open (guarded against Coach/Modals!)
      if (
        this.phase === 'QUESTION_OPEN' &&
        !this.coachModalOpen &&
        !this.isAnswerLockingIn &&
        !this.ui.isUtilityModalOpen() &&
        (e.key === '1' || e.key === '2' || e.key === '3' || e.key === '4')
      ) {
        const idx = Number(e.key) - 1;
        const btn = this.ui
          .getToyMountElement()
          .querySelector<HTMLButtonElement>(`button[data-choice-idx="${idx}"]`);
        btn?.click();
      }
    };

    const onKeyUp = (e: KeyboardEvent): void => {
      if (e.key === 'Shift') {
        this.handleCensorPaddleHold(false);
      }
    };

    const onWheel = (e: WheelEvent): void => {
      if (this.disposed || this.phase !== 'BOARD_SELECT') return;
      e.preventDefault();
      const step = e.deltaY < 0 ? 0.14 : -0.14;
      const nextZoom = this.engine.adjustUserZoom(step);
      this.ui.updateZoomReadout(nextZoom);
    };

    const onPointerCancel = (e: PointerEvent): void => {
      this.activePointers.delete(e.pointerId);
      if (this.activePointers.size < 2) {
        this.pinchInitialDist = null;
      }
    };

    canvas.addEventListener('pointermove', onPointerMove);
    canvas.addEventListener('pointerdown', onPointerDown);
    canvas.addEventListener('wheel', onWheel, { passive: false });
    window.addEventListener('pointerdown', onQuestionPointerDownCapture, true);
    window.addEventListener('pointerup', onPointerUp);
    window.addEventListener('pointercancel', onPointerCancel);
    window.addEventListener('click', swallowTrailingBoardTapClick, true);
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);

    this.detachListeners.push(() => {
      canvas.removeEventListener('pointermove', onPointerMove);
      canvas.removeEventListener('pointerdown', onPointerDown);
      canvas.removeEventListener('wheel', onWheel);
      window.removeEventListener('pointerdown', onQuestionPointerDownCapture, true);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('pointercancel', onPointerCancel);
      window.removeEventListener('click', swallowTrailingBoardTapClick, true);
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
    });
  }

  // --------------------------------------------------------------------------
  // Structural Sweep & Telemetry Bridge (`window.__WS_V7__`)
  // --------------------------------------------------------------------------

  private exposeDiagnosticsBridge(): void {
    if (typeof window === 'undefined') return;

    const api = {
      getTelemetry: () => {
        const tiles = this.board.getTiles();
        const minLocalTierY = tiles.reduce(
          (acc, t) => Math.min(acc, t.tierY),
          Infinity,
        );
        const worldVec = new THREE.Vector3();
        let minWorldTileY = Infinity;
        const tileScreenPoints: Array<{
          index: number;
          category: string;
          state: string;
          tvTwist: string;
          tvTwistV9: string;
          baseChips: number;
          tierY: number;
          worldY: number;
          clientX: number;
          clientY: number;
        }> = [];
        const rect = this.engine.renderer.domElement.getBoundingClientRect();

        for (const t of tiles) {
          this.board.getTileWorldPosition(t.index, worldVec);
          if (t.state !== 'RETRACTED') {
            minWorldTileY = Math.min(minWorldTileY, worldVec.y);
          }
          const proj = worldVec.clone().project(this.engine.camera);
          tileScreenPoints.push({
            index: t.index,
            category: t.category,
            state:
              t.state === 'OPEN' &&
              (t.isLiveWireLocked || t.isTopologyLocked || t.isVaultLocked)
                ? 'LOCKED'
                : t.state,
            tvTwist: t.tvTwist ?? 'NONE',
            tvTwistV9: t.tvTwistV9 ?? 'NONE',
            baseChips: t.baseChips,
            tierY: Number(t.tierY.toFixed(3)),
            worldY: Number(worldVec.y.toFixed(3)),
            clientX: Math.round(rect.left + (proj.x * 0.5 + 0.5) * rect.width),
            clientY: Math.round(rect.top + (-proj.y * 0.5 + 0.5) * rect.height),
          });
        }

        return {
          phase: this.phase,
          episodeCode: this.activeBlueprint.code,
          stageId: this.activeBlueprint.stageId,
          boardId: this.board.getActiveBoardId(),
          playMode: this.activePlayMode,
          unlockTopology: this.activeUnlockTopology,
          twistId: this.board.getActiveTwistId(),
          twistCount: Object.keys(BOARD_TWIST_SPECS_V7).length,
          boardCatalogCount: ALL_BOARD_IDS_V7.length,
          toyCatalogCount: ALL_TOY_IDS_V7.length,
          categoryCatalogCount: ALL_CATEGORIES_V7.length,
          trophyCatalogIds: TROPHY_CATALOG_V7.map((t) => t.trophyId),
          turnNumber: this.turnNumber,
          playerMatchScore: this.playerMatchScore,
          rivalMatchScore: this.rivalMatchScore,
          reboundPotCash: this.reboundPot.getPotCash(),
          cluesAnsweredInMatch: this.cluesAnsweredInMatch,
          correctCountInMatch: this.correctCountInMatch,
          scrabbleChains: this.board.getScrabbleChainSummary(),
          scrabbleCircuitMeshes: this.board.getVisibleScrabbleCircuitCount(),
          fiftyFiftyAvailable: this.fiftyFiftyAvailableInMatch,
          audiencePollAvailable: this.audiencePollAvailableInMatch,
          returningChampStreak: this.campaign.getState().returningChampStreak ?? 0,
          minLocalTierY: Number(minLocalTierY.toFixed(3)),
          minWorldTileY: Number(minWorldTileY.toFixed(3)),
          tileScreenPoints,
          engine: this.engine.getTelemetry(),
          frustumFit: this.engine.getLastFrustumFit(),
          corpus: this.corpus.getTelemetry(),
          audio: {
            scene: this.audio.getCurrentScene(),
            bpm: this.audio.getCurrentBpm(),
            timeSig: this.audio.getCurrentTimeSignature(),
            isSealedVault: this.audio.isSealedVaultScene(),
            bakedKernelBytes: this.audio.getBakedKernelBytes(),
            activeVoices: this.audio.getActiveVoiceCount(),
            chartCount: this.audio.getSongChartCount(),
            loopBars: this.audio.getLoopBars(),
            chartId: this.audio.getSongChartVariant(),
            chartTitle: this.audio.getSongChartTitle(),
            jukeboxTrackCount: this.audio.getJukeboxTrackCount(),
            voiceCatalogCount: this.audio.getVoiceCatalogCount(),
            activeBandstandTrack: this.audio.getActiveBandstandTrack(),
            vu: this.audio.getBallisticVuState(1 / 60),
          },
        };
      },
      previewStageAndBoard: (
        stageId: StageWorldIdV7,
        boardId: BoardIdV7,
        twistId?: BoardTwistIdV7,
      ) => {
        this.titleHub.hideAll();
        this.ui.hideTitleHub();
        this.ui.hideModalStage();
        this.ui.closeQuestionChassis();
        this.ui.showTopBroadcastBug(true, false);
        this.phase = 'BOARD_SELECT';
        this.engine.boardMount.visible = true;
        const resolvedSeason = this.resolveSeasonForQaOverride(stageId, null);
        this.activeSeasonId = resolvedSeason;
        this.activeBlueprint = {
          ...this.activeBlueprint,
          stageId,
          boardId,
          season: resolvedSeason,
        };
        const spec = this.engine.setStageWorld(stageId, resolvedSeason, 'CENTER_TOTE');
        this.engine.setStudioCameraZone('CENTER_TOTE', true);
        this.board.loadBoard({
          boardId,
          twistId: twistId ?? BOARD_SPECS_V7[boardId].defaultTwistId,
          rivalId: this.activeBlueprint.rivalId,
          tableBedHex: spec.tableBedHex,
          trimVeneerHex: spec.trimVeneerHex,
          trimAccentHex: spec.trimAccentHex,
          season: resolvedSeason,
        });
        this.board.setHeaderFasciaText('ROUND 1 - CATEGORIES');
        this.syncTopBroadcastBug();
        this.engine.fitBoardToViewport(
          this.canvasRoot.clientWidth || window.innerWidth,
          this.canvasRoot.clientHeight || window.innerHeight,
        );
        this.audio.setStageWorld(stageId);
        this.engine.renderFrameNow(1 / 60);
      },
      setStudioCameraZone: (
        zone: 'HUB_WIDE' | 'CENTER_TOTE' | 'LEFT_APPARATUS' | 'RIGHT_SHOWCASE',
        immediate = false,
      ) => {
        this.engine.setStudioCameraZone(zone, immediate);
        this.engine.renderFrameNow(1 / 60);
      },
      getStudioCameraZone: () => this.engine.getStudioCameraZone(),
      playGremlinSkitPreview: (skitId?: GremlinSkitIdV8) => {
        const resolvedSkit: GremlinSkitIdV8 =
          skitId && ALL_GREMLIN_SKIT_IDS_V8.includes(skitId) ? skitId : 'TNT_PLUNGER';
        return this.playGremlinCartoonShowpiece({
          isPlayerVictim: true,
          victimName: 'YOU',
          scoreBefore: 1650,
          cashLost: 660,
          skitIdOverride: resolvedSkit,
          previewOnly: true,
        });
      },
      triggerRightCurtainReveal: (opts?: {
        chosenBay?: number;
        peekMs?: number;
        durationMs?: number;
        skip?: boolean;
      }) => this.stageWorld?.triggerRightCurtainReveal?.(opts),
      skipRightCurtainReveal: () =>
        this.stageWorld?.skipRightCurtainReveal?.(),
      resetRightCurtain: () => this.stageWorld?.resetRightCurtain?.(),
      spawnFloatingScorePop: (
        xPx: number,
        yPx: number,
        headline: string,
        subline = '',
        tone: ScorePopToneV7 = 'GOLD',
      ) => this.vfx.spawnFloatingScorePop(xPx, yPx, headline, subline, tone),
      getStandeeDiagnostics: () => this.engine.getStandeeDiagnosticsV11(),
      setPreviewScores: (playerCash: number, rivalCash = 0, animate = false) => {
        this.playerMatchScore = Math.max(0, Math.round(playerCash));
        this.rivalMatchScore = Math.max(0, Math.round(rivalCash));
        this.syncTopBroadcastBug();
        if (!animate) {
          this.ui.setTopScoresImmediate(this.playerMatchScore, this.rivalMatchScore);
        }
        this.engine.renderFrameNow(1 / 60);
      },
      evalScrabbleChain: (tileIndex: number, owner: ChainOwnerV13 = 'PLAYER') =>
        this.board.getScrabbleChainEval(tileIndex, owner),
      peekRivalTargetIndex: () => this.board.previewRivalIntent(),
      setMatchSeed: (seed: number) => {
        this.activeMatchSeedOffset = (Math.floor(seed) >>> 0);
      },
      setSongChartVariant: (chartIdx?: number) => {
        this.audio.setSongChartVariant(chartIdx);
      },
      openContraptionPreview: (tileIndex: number, toyId: ToyIdV7) => {
        if (this.phase !== 'BOARD_SELECT') {
          this.disposeActiveContraption();
          this.ui.closeQuestionChassis();
          this.phase = 'BOARD_SELECT';
        }
        this.selectBoardTile(tileIndex, toyId);
      },
      recordMasterAudioSamples: async (
        durationMs = 3000,
        opts?: { skipDemo?: boolean },
      ) => {
        await this.audio.unlock();
        if (!opts?.skipDemo) {
          await this.audio.waitForSamplesReady();
        }
        const ctx = this.audio.getAudioContext();
        const bus = this.audio.masterBus;
        if (!ctx || !bus) return { sampleRate: 24000, samples: [] as number[] };
        const proc = ctx.createScriptProcessor(2048, 1, 1);
        const mute = ctx.createGain();
        mute.gain.value = 0;
        const collected: number[] = [];
        proc.onaudioprocess = (ev) => {
          const ch = ev.inputBuffer.getChannelData(0);
          for (let i = 0; i < ch.length; i++) {
            collected.push(Number(ch[i].toFixed(5)));
          }
        };
        bus.connect(proc);
        proc.connect(mute);
        mute.connect(ctx.destination);
        // Trigger representative 16-bar Showband + new foley/lock-in/reaction beats during playback unless skipDemo is requested
        if (!opts?.skipDemo) {
          this.audio.playTileHover();
          window.setTimeout(() => this.audio.playTileSelectFlip(), 380);
          window.setTimeout(() => this.audio.playAnswerLockInSting(true), 920);
          window.setTimeout(() => this.audio.playAnswerReveal(true, false), 1850);
          window.setTimeout(() => this.audio.playBandReaction('LEAD_CHANGE'), 2250);
          window.setTimeout(() => {
            void this.audio.voices.playHostRightQuip();
          }, 2650);
          window.setTimeout(() => this.audio.showpieceFoley.playReboundPotScoop(), 4400);
        }
        await sleepMs(durationMs);
        try {
          bus.disconnect(proc);
          proc.disconnect();
          mute.disconnect();
        } catch {
          // ignore
        }
        return {
          sampleRate: Math.round(ctx.sampleRate),
          samples: collected,
        };
      },
      getShowroomState: () => loadShowroomLedgerV9(),
      getSweepsState: () => loadSweepsStateV9(),
      getActiveBoardMode: (): BoardPlayModeV9 => {
        return this.board.getActiveBoardModeV9?.() ?? this.activeBoardModeV9;
      },
      getSeasonId: (): SeasonIdV7 => {
        const engineFn = (
          this.engine as unknown as { getSeasonId?: () => SeasonIdV7 }
        ).getSeasonId;
        if (typeof engineFn === 'function') {
          return engineFn.call(this.engine);
        }
        return this.activeSeasonId;
      },
      getStudioSignStates: () => {
        const engineFn = (
          this.engine as unknown as {
            getStudioSignStates?: () => Partial<Record<ReactiveSignIdV9, boolean>>;
          }
        ).getStudioSignStates;
        if (typeof engineFn === 'function') {
          return { ...this.studioSignStates, ...engineFn.call(this.engine) };
        }
        return { ...this.studioSignStates };
      },
      getCrowdMood: (): CrowdMoodV9 => {
        const engineFn = (
          this.engine as unknown as { getCrowdMood?: () => CrowdMoodV9 }
        ).getCrowdMood;
        if (typeof engineFn === 'function') {
          return engineFn.call(this.engine);
        }
        return this.crowdMood;
      },
      getStageLayoutDiagnostics: () => {
        type ScreenRectDiag = {
          left: number;
          top: number;
          right: number;
          bottom: number;
          width: number;
          height: number;
        };
        type StudioSignDiag = ScreenRectDiag & {
          visible: boolean;
          source: '3d' | 'dom' | 'none';
        };
        type StudioSignKey =
          | 'ON_THE_AIR'
          | 'APPLAUSE'
          | 'LAUGH'
          | 'JACKPOT'
          | 'MARQUEE_TITLE';

        const emptyRect = (): ScreenRectDiag => ({
          left: 0,
          top: 0,
          right: 0,
          bottom: 0,
          width: 0,
          height: 0,
        });

        const engineAny = this.engine as unknown as Record<string, unknown> | undefined;
        const boardAny = this.board as unknown as Record<string, unknown> | undefined;
        const scene = (engineAny?.scene as THREE.Scene | undefined) ?? null;
        const camera = (engineAny?.camera as THREE.Camera | undefined) ?? null;
        const renderer = engineAny?.renderer as
          | { domElement?: HTMLElement }
          | undefined;
        const canvas = renderer?.domElement ?? null;
        const boardMount = (engineAny?.boardMount as THREE.Object3D | undefined) ?? null;

        const canvasRect = canvas?.getBoundingClientRect();
        const width =
          (canvas?.clientWidth && canvas.clientWidth > 0 ? canvas.clientWidth : 0) ||
          (canvasRect?.width && canvasRect.width > 0 ? canvasRect.width : 0) ||
          window.innerWidth ||
          1;
        const height =
          (canvas?.clientHeight && canvas.clientHeight > 0 ? canvas.clientHeight : 0) ||
          (canvasRect?.height && canvasRect.height > 0 ? canvasRect.height : 0) ||
          window.innerHeight ||
          1;
        const offsetX = canvasRect && canvasRect.width > 0 ? canvasRect.left : 0;
        const offsetY = canvasRect && canvasRect.height > 0 ? canvasRect.top : 0;

        const clampNum = (v: number, lo: number, hi: number): number =>
          Math.max(lo, Math.min(hi, v));
        const round2 = (v: number): number => Math.round(v * 100) / 100;
        const round3 = (v: number): number => Math.round(v * 1000) / 1000;

        const isEffectivelyVisible = (obj: THREE.Object3D | null | undefined): boolean => {
          let cur: THREE.Object3D | null | undefined = obj;
          while (cur) {
            if (!cur.visible) return false;
            cur = cur.parent;
          }
          return true;
        };

        const projectWorldPoint = (
          worldVec: THREE.Vector3,
        ): { screenX: number; screenY: number } => {
          if (!camera) return { screenX: 0, screenY: 0 };
          const ndc = worldVec.clone().project(camera);
          return {
            screenX: offsetX + (ndc.x * 0.5 + 0.5) * width,
            screenY: offsetY + (-ndc.y * 0.5 + 0.5) * height,
          };
        };

        const projectBoxToScreenRect = (box: THREE.Box3): ScreenRectDiag => {
          if (!camera || box.isEmpty()) return emptyRect();
          const xs = [box.min.x, box.max.x];
          const ys = [box.min.y, box.max.y];
          const zs = [box.min.z, box.max.z];
          let minX = Infinity;
          let maxX = -Infinity;
          let minY = Infinity;
          let maxY = -Infinity;
          const corner = new THREE.Vector3();

          for (const cx of xs) {
            for (const cy of ys) {
              for (const cz of zs) {
                corner.set(cx, cy, cz).project(camera);
                const sx = offsetX + (corner.x * 0.5 + 0.5) * width;
                const sy = offsetY + (-corner.y * 0.5 + 0.5) * height;
                if (Number.isFinite(sx) && Number.isFinite(sy)) {
                  if (sx < minX) minX = sx;
                  if (sx > maxX) maxX = sx;
                  if (sy < minY) minY = sy;
                  if (sy > maxY) maxY = sy;
                }
              }
            }
          }

          if (!Number.isFinite(minX) || !Number.isFinite(minY)) return emptyRect();
          const left = clampNum(minX, offsetX, offsetX + width);
          const right = clampNum(maxX, offsetX, offsetX + width);
          const top = clampNum(minY, offsetY, offsetY + height);
          const bottom = clampNum(maxY, offsetY, offsetY + height);
          return {
            left: round2(left),
            top: round2(top),
            right: round2(right),
            bottom: round2(bottom),
            width: round2(Math.max(0, right - left)),
            height: round2(Math.max(0, bottom - top)),
          };
        };

        if (scene) {
          scene.updateMatrixWorld(true);
        }
        if (camera) {
          camera.updateMatrixWorld(true);
        }

        // 1. Crowd meshes from scene.traverse
        const crowdMeshes: Array<{
          name: string;
          worldPos: { x: number; y: number; z: number };
          screenY: number;
          visible: boolean;
        }> = [];
        const tmpWorldPos = new THREE.Vector3();
        const tmpBox = new THREE.Box3();

        if (scene) {
          scene.traverse((obj) => {
            const isRenderable =
              Boolean((obj as THREE.Mesh).isMesh) ||
              Boolean((obj as THREE.Sprite).isSprite);
            if (!isRenderable) return;

            let matchingName = /crowd/i.test(obj.name) ? obj.name : '';
            if (!matchingName) {
              let anc: THREE.Object3D | null = obj.parent;
              while (anc) {
                if (/crowd/i.test(anc.name)) {
                  matchingName = anc.name;
                  break;
                }
                anc = anc.parent;
              }
            }
            if (!matchingName) return;

            tmpBox.setFromObject(obj);
            if (!tmpBox.isEmpty()) {
              tmpBox.getCenter(tmpWorldPos);
            } else {
              obj.getWorldPosition(tmpWorldPos);
            }

            const { screenY } = projectWorldPoint(tmpWorldPos);
            crowdMeshes.push({
              name: obj.name || matchingName,
              worldPos: {
                x: round3(tmpWorldPos.x),
                y: round3(tmpWorldPos.y),
                z: round3(tmpWorldPos.z),
              },
              screenY: round2(screenY),
              visible: isEffectivelyVisible(obj),
            });
          });
        }

        // 2. Board bounds & centerY
        let boardScreenRect = emptyRect();
        const getBoardBoundsFn = boardAny?.getBoardBounds as
          | (() => { tilePlayfieldBox?: THREE.Box3; worldBox?: THREE.Box3 })
          | undefined;
        let boardBox: THREE.Box3 | null = null;
        if (typeof getBoardBoundsFn === 'function') {
          const bounds = getBoardBoundsFn.call(this.board);
          if (bounds?.tilePlayfieldBox && !bounds.tilePlayfieldBox.isEmpty()) {
            boardBox = bounds.tilePlayfieldBox;
          } else if (bounds?.worldBox && !bounds.worldBox.isEmpty()) {
            boardBox = bounds.worldBox;
          }
        }
        if (!boardBox) {
          const boardRoot =
            (boardAny?.boardGroup as THREE.Object3D | undefined) ??
            (boardAny?.rakedChassisGroup as THREE.Object3D | undefined) ??
            (boardAny?.root as THREE.Object3D | undefined) ??
            (boardAny?.rootGroup as THREE.Object3D | undefined) ??
            (boardAny?.group as THREE.Object3D | undefined) ??
            boardMount;
          if (boardRoot) {
            boardRoot.updateMatrixWorld(true);
            const candidateBox = new THREE.Box3().setFromObject(boardRoot);
            if (!candidateBox.isEmpty()) {
              boardBox = candidateBox;
            }
          }
        }
        if (boardBox) {
          boardScreenRect = projectBoxToScreenRect(boardBox);
        }
        const boardCenterY = round2(
          (boardScreenRect.top + boardScreenRect.bottom) * 0.5,
        );

        // 3. Studio signs (3D scene objects + DOM overlay fallback)
        const activeStageWorldAny = (
          engineAny?.getActiveStageWorld as (() => Record<string, unknown> | null) | undefined
        )?.call(this.engine);
        const reactiveSignsMap =
          (engineAny?.reactiveSigns as Record<string, THREE.Object3D | undefined> | undefined) ??
          (activeStageWorldAny?.reactiveSigns as
            | Record<string, THREE.Object3D | undefined>
            | undefined) ??
          null;

        const signMatchers: Record<StudioSignKey, (obj: THREE.Object3D) => boolean> = {
          ON_THE_AIR: (obj) =>
            obj.name !== 'OnTheAirLivingColorCrown' &&
            /^StudioLightbox_OnTheAir$|^ON_THE_AIR$|OnTheAir.*(Sign|Lightbox|Box)|Sign.*OnTheAir/i.test(
              obj.name,
            ),
          APPLAUSE: (obj) =>
            /^StudioLightbox_Applause$|^APPLAUSE$|Applause.*(Sign|Lightbox|Box)|Sign.*Applause/i.test(
              obj.name,
            ),
          LAUGH: (obj) =>
            /^StudioLightbox_Laugh$|^LAUGH$|Laugh.*(Sign|Lightbox|Box)|Sign.*Laugh/i.test(
              obj.name,
            ),
          JACKPOT: (obj) =>
            /^StudioLightbox_Jackpot$|^JACKPOT!?$|Jackpot.*(Sign|Lightbox|Box)|Sign.*Jackpot/i.test(
              obj.name,
            ),
          MARQUEE_TITLE: (obj) =>
            /^MARQUEE_TITLE$|MarqueeTitle|ShowHeader|StageTitleSign|MarqueeSignFrame|TitleMarquee/i.test(
              obj.name,
            ),
        };

        const signKeys: readonly StudioSignKey[] = [
          'ON_THE_AIR',
          'APPLAUSE',
          'LAUGH',
          'JACKPOT',
          'MARQUEE_TITLE',
        ];
        const found3dSigns: Partial<Record<StudioSignKey, THREE.Object3D>> = {};
        if (reactiveSignsMap) {
          for (const key of signKeys) {
            const candidate = reactiveSignsMap[key];
            if (candidate) found3dSigns[key] = candidate;
          }
        }

        if (scene) {
          scene.traverse((obj) => {
            for (const key of signKeys) {
              if (!found3dSigns[key] && signMatchers[key](obj)) {
                found3dSigns[key] = obj;
              }
            }
          });
          if (!found3dSigns.MARQUEE_TITLE) {
            const crown = scene.getObjectByName('OnTheAirLivingColorCrown');
            if (crown) {
              const titleFrame = crown.children.find(
                (ch) =>
                  ch.name === 'HorologicalChamferedBox' &&
                  ch.children.some(
                    (gc) =>
                      Boolean((gc as THREE.Mesh).isMesh) &&
                      (gc as THREE.Mesh).geometry?.type === 'PlaneGeometry',
                  ),
              );
              if (titleFrame) {
                found3dSigns.MARQUEE_TITLE = titleFrame;
              }
            }
          }
        }

        const resolveDomSign = (key: StudioSignKey): StudioSignDiag | null => {
          if (typeof document === 'undefined') return null;
          const slug = key.toLowerCase().replace(/_/g, '-');
          const sel = `[data-studio-sign="${key}"],[data-sign-id="${key}"],[data-reactive-sign="${key}"],.ws7-studio-sign-${slug},.ws9-studio-sign-${slug},#ws7-sign-${slug}`;
          const els = Array.from(document.querySelectorAll<HTMLElement>(sel));
          for (const el of els) {
            const style = window.getComputedStyle(el);
            if (
              style.display === 'none' ||
              style.visibility === 'hidden' ||
              Number(style.opacity) === 0
            ) {
              continue;
            }
            const r = el.getBoundingClientRect();
            if (r.width <= 0 || r.height <= 0) continue;
            const left = clampNum(r.left, offsetX, offsetX + width);
            const right = clampNum(r.right, offsetX, offsetX + width);
            const top = clampNum(r.top, offsetY, offsetY + height);
            const bottom = clampNum(r.bottom, offsetY, offsetY + height);
            return {
              left: round2(left),
              top: round2(top),
              right: round2(right),
              bottom: round2(bottom),
              width: round2(Math.max(0, right - left)),
              height: round2(Math.max(0, bottom - top)),
              visible: true,
              source: 'dom',
            };
          }
          return null;
        };

        const studioSigns = {} as Record<StudioSignKey, StudioSignDiag>;
        for (const key of signKeys) {
          const obj3d = found3dSigns[key];
          if (obj3d) {
            const effVisible = isEffectivelyVisible(obj3d);
            const signBox = new THREE.Box3().setFromObject(obj3d);
            const rect3d = projectBoxToScreenRect(signBox);
            if (effVisible && rect3d.width > 0 && rect3d.height > 0) {
              studioSigns[key] = { ...rect3d, visible: true, source: '3d' };
              continue;
            }
            const domFallback = resolveDomSign(key);
            if (domFallback) {
              studioSigns[key] = domFallback;
              continue;
            }
            studioSigns[key] = { ...rect3d, visible: effVisible, source: '3d' };
            continue;
          }

          const domMatch = resolveDomSign(key);
          if (domMatch) {
            studioSigns[key] = domMatch;
          } else {
            studioSigns[key] = { ...emptyRect(), visible: false, source: 'none' };
          }
        }

        return {
          crowdMeshes,
          boardCenterY,
          boardScreenRect,
          studioSigns,
        };
      },
      openView: (viewName: DiagnosticOpenViewNameV9) => {
        switch (viewName) {
          case 'hub':
            this.returnToTitleHub();
            break;
          case 'showroom':
            void this.openShowroomFlow('PRIZES');
            break;
          case 'plinko':
            void this.openPlinkoStandaloneFlow();
            break;
          case 'sweeps':
            void this.openSweepsWeekFlow();
            break;
          case 'blitz':
            void this.startSixtySecondBlitz();
            break;
          case 'couch':
            void this.openCouchPartyFlow();
            break;
          case 'campaign':
            void this.launchCampaignWithColdOpenIfNeeded(
              this.campaign.getCurrentEpisodeBlueprint(),
            );
            break;
          case 'quick':
            void this.handleQuickPlayLaunch();
            break;
        }
      },
      getContestantProfile: () => resolveContestantProfileV12(),
      setContestantProfile: (patch: Parameters<typeof saveContestantProfileV12>[0]) =>
        saveContestantProfileV12(patch),
    };

    (window as unknown as { __WS_V7__?: WindowWsDiagnosticsV7 }).__WS_V7__ = api;
  }

  public dispose(): void {
    if (this.disposed) return;
    this.disposed = true;
    this.matchGenerationId += 1;
    this.blitzGenId += 1;
    this.clearBlitzCeremonyOverlay();
    for (const tid of Object.values(this.signResetTimers)) {
      if (tid) window.clearTimeout(tid);
    }
    if (this.crowdMoodResetTimer !== null) {
      window.clearTimeout(this.crowdMoodResetTimer);
      this.crowdMoodResetTimer = null;
    }

    for (const fn of this.detachListeners) fn();
    this.detachListeners.length = 0;

    this.disposeActiveContraption();
    this.disposeActiveVaultRenderer();
    this.pipMonitor.hide();
    this.reboundPot.dispose();
    this.twistTheater.dispose();
    this.announcer.dispose();
    this.vfx.dispose();
    this.titleHub.dispose();
    this.ui.dispose();
    this.board.dispose();
    this.engine.dispose();
    this.audio.dispose();
  }
}

export function bootShowtimeV7(
  canvasRoot: HTMLElement,
  uiRoot: HTMLElement,
): ShowtimeAppV7 {
  return new ShowtimeAppV7(canvasRoot, uiRoot);
}
