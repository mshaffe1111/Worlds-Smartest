// ============================================================================
// WORLD'S SMARTEST: SWEETS WEEK DELUXE (v8.0) — DUAL SPOKEN STUDIO 6A VOICE BANK
// `src/v7/audio/StudioVoiceBankV8.ts`
//
// - 55 Pre-Baked 1966 RCA 44-BX Ribbon-Mastered Offline Broadcast Voice Cues
//   (`public/assets/v7/audio/vo/*.mp3`, 44.1 kHz mono, -14.5 dBFS active RMS):
//     1. BOOTH_ANNOUNCER — Golden-Age Deep Velvet Baritone (Don Pardo / Johnny Olson)
//     2. GRANT_BELLAMY   — Charismatic 1966 Prime-Time Emcee (Gene Rayburn / Peter Marshall)
//     3. STUDIO_GREMLIN  — Hanna-Barbera / UPA Slapstick Cartoon Studio Imp
// - Lazy on-demand fetch + `decodeAudioData` cache + non-blocking `warmPreloadCoreCues`
// - Single-Channel Priority Arbiter (`3 > 2 > 1`, ZERO overlapping voices):
//     * `newPriority >= activePriority`: smooth 45ms linear fade-out (`0.0001`) & stop
//       before launching the incoming cue (zero clicks, zero dual-voice talk-over)
//     * `newPriority < activePriority`: drops stale lower-tier quips cleanly
//     * `stopCurrentVoice(fadeSec = 0.045)`: instant studio hush on fast player taps
// - Automatic `-5.0 dB` showband music ducking via `onDuckMusic` callback
// ============================================================================

import type {
  CategoryIdV7,
  ChatterFrequencyV11,
  GremlinSkitIdV8,
  RivalIdV7,
  StudioVoiceCueIdV8,
  StudioVoiceCueSpecV8,
  StudioVoicePoolIdV8,
  VoicePriorityTierV8,
  VoiceSpeakerIdV8,
} from '../contracts_v7';

export const DEFAULT_VOICE_VOLUME_V8 = 88;
export const DEFAULT_VOICE_DUCK_DB_V8 = -5.5;
const DEFAULT_CROSS_HUSH_SEC = 0.045;

/** Stored Gemini 3.8 / Studio 6A Voice Design IDs for provenance. */
export const STUDIO_VOICE_DESIGN_IDS_V8: Readonly<Record<VoiceSpeakerIdV8, string>> = {
  BOOTH_ANNOUNCER: 'voice_rrh84z5dymb0',
  GRANT_BELLAMY: 'voice_qk23il7n9sbi',
  STUDIO_GREMLIN: 'voice_q93uh19vg0rz',
  ROZ_KORMAN: 'voice_roz_korman_66',
  VERA_KARP: 'voice_vera_karp_66',
  RIVAL_CHAMPION: 'voice_champion_ensemble_66',
};

/**
 * Exhaustive 55-cue Studio 6A Voice Catalog (`100%` `StudioVoiceCueIdV8` coverage).
 */
export const STUDIO_VOICE_CUE_CATALOG_V8: Readonly<
  Record<StudioVoiceCueIdV8, StudioVoiceCueSpecV8>
> = {
  VO_COLD_OPEN_WELCOME: {
    cueId: 'VO_COLD_OPEN_WELCOME',
    speaker: 'BOOTH_ANNOUNCER',
    priority: 3,
    mp3Path: './assets/v7/audio/vo/vo_cold_open_welcome.mp3',
    subtitle: "From Studio 6A, in Living Color \u2014 fifty million are watching World's Smartest!",
    durationSecEst: 5.15,
  },
  VO_SHOW_CURTAIN_RAISER: {
    cueId: 'VO_SHOW_CURTAIN_RAISER',
    speaker: 'BOOTH_ANNOUNCER',
    priority: 3,
    mp3Path: './assets/v7/audio/vo/vo_show_curtain_raiser.mp3',
    subtitle: "Places everyone! Light the Tote Board \u2014 here comes your host, Grant Bellamy!",
    durationSecEst: 5.12,
  },
  VO_ACT2_DOUBLE_STAKES: {
    cueId: 'VO_ACT2_DOUBLE_STAKES',
    speaker: 'BOOTH_ANNOUNCER',
    priority: 3,
    mp3Path: './assets/v7/audio/vo/vo_act2_double_stakes.mp3',
    subtitle: "Act Two is live \u2014 and the studio stakes just jumped to Double Dollars!",
    durationSecEst: 4.96,
  },
  VO_ACT3_FINAL_WAGER_INTRO: {
    cueId: 'VO_ACT3_FINAL_WAGER_INTRO',
    speaker: 'BOOTH_ANNOUNCER',
    priority: 3,
    mp3Path: './assets/v7/audio/vo/vo_act3_final_wager_intro.mp3',
    subtitle: "Act Three! It all comes down to Tonight's Final Broadcast Wager!",
    durationSecEst: 5.07,
  },
  VO_DAILY_BROADCAST_OPEN: {
    cueId: 'VO_DAILY_BROADCAST_OPEN',
    speaker: 'BOOTH_ANNOUNCER',
    priority: 3,
    mp3Path: './assets/v7/audio/vo/vo_daily_broadcast_open.mp3',
    subtitle: "Coast to coast, it's Today's Worldwide Daily Broadcast Challenge!",
    durationSecEst: 4.97,
  },
  VO_COUCH_2P_OPEN: {
    cueId: 'VO_COUCH_2P_OPEN',
    speaker: 'BOOTH_ANNOUNCER',
    priority: 3,
    mp3Path: './assets/v7/audio/vo/vo_couch_2p_open.mp3',
    subtitle: "Two podiums, one living room \u2014 welcome to Couch Showdown Live!",
    durationSecEst: 4.78,
  },
  VO_TWIST_SECRET_SQUARE: {
    cueId: 'VO_TWIST_SECRET_SQUARE',
    speaker: 'BOOTH_ANNOUNCER',
    priority: 3,
    mp3Path: './assets/v7/audio/vo/vo_twist_secret_square.mp3',
    subtitle: "Hold everything \u2014 you've uncovered the Studio Secret Square!",
    durationSecEst: 4.52,
  },
  VO_TWIST_GOLD_VAULT_OPEN: {
    cueId: 'VO_TWIST_GOLD_VAULT_OPEN',
    speaker: 'BOOTH_ANNOUNCER',
    priority: 3,
    mp3Path: './assets/v7/audio/vo/vo_twist_gold_vault_open.mp3',
    subtitle: "The brass tumblers click \u2014 the Locked Gold Vault is wide open!",
    durationSecEst: 5.07,
  },
  VO_TWIST_BIG_WHEEL_SPIN: {
    cueId: 'VO_TWIST_BIG_WHEEL_SPIN',
    speaker: 'BOOTH_ANNOUNCER',
    priority: 3,
    mp3Path: './assets/v7/audio/vo/vo_twist_big_wheel_spin.mp3',
    subtitle: "Step right up and give the Big Studio Wheel a mighty spin!",
    durationSecEst: 4.53,
  },
  VO_TWIST_BIG_WHEEL_JACKPOT: {
    cueId: 'VO_TWIST_BIG_WHEEL_JACKPOT',
    speaker: 'BOOTH_ANNOUNCER',
    priority: 3,
    mp3Path: './assets/v7/audio/vo/vo_twist_big_wheel_jackpot.mp3',
    subtitle: "Top dollar on the Big Wheel \u2014 Prime-Time Jackpot!",
    durationSecEst: 3.54,
  },
  VO_TWIST_BIG_WHEEL_DOUBLE: {
    cueId: 'VO_TWIST_BIG_WHEEL_DOUBLE',
    speaker: 'BOOTH_ANNOUNCER',
    priority: 3,
    mp3Path: './assets/v7/audio/vo/vo_twist_big_wheel_double.mp3',
    subtitle: "Double on the Wheel! Your very next claim pays twice the cash!",
    durationSecEst: 4.65,
  },
  VO_TWIST_LIGHT_BOARD_OPEN: {
    cueId: 'VO_TWIST_LIGHT_BOARD_OPEN',
    speaker: 'BOOTH_ANNOUNCER',
    priority: 3,
    mp3Path: './assets/v7/audio/vo/vo_twist_light_board_open.mp3',
    subtitle: "Fire up the flashing Light Board \u2014 big bucks, no Studio Gremlins!",
    durationSecEst: 4.51,
  },
  VO_TWIST_LIGHT_BOARD_PASS: {
    cueId: 'VO_TWIST_LIGHT_BOARD_PASS',
    speaker: 'BOOTH_ANNOUNCER',
    priority: 3,
    mp3Path: './assets/v7/audio/vo/vo_twist_light_board_pass.mp3',
    subtitle: "Hot spins passed across the stage \u2014 your rival has to take the heat!",
    durationSecEst: 4.95,
  },
  VO_TWIST_MYSTERY_CURTAIN: {
    cueId: 'VO_TWIST_MYSTERY_CURTAIN',
    speaker: 'BOOTH_ANNOUNCER',
    priority: 3,
    mp3Path: './assets/v7/audio/vo/vo_twist_mystery_curtain.mp3',
    subtitle: "Curtain One, Two, or Three \u2014 let's make a prime-time deal!",
    durationSecEst: 4.66,
  },
  VO_TWIST_OPPONENT_CHOICE: {
    cueId: 'VO_TWIST_OPPONENT_CHOICE',
    speaker: 'BOOTH_ANNOUNCER',
    priority: 3,
    mp3Path: './assets/v7/audio/vo/vo_twist_opponent_choice.mp3',
    subtitle: "Opponent's Choice! Let's see how you handle a curveball category!",
    durationSecEst: 3.63,
  },
  VO_TWIST_PRIZE_MATCH_STEAL: {
    cueId: 'VO_TWIST_PRIZE_MATCH_STEAL',
    speaker: 'BOOTH_ANNOUNCER',
    priority: 3,
    mp3Path: './assets/v7/audio/vo/vo_twist_prize_match_steal.mp3',
    subtitle: "Prize Match Steal! You snatched that pair right out from under them!",
    durationSecEst: 4.03,
  },
  VO_BOOTH_TELL_ALERT: {
    cueId: 'VO_BOOTH_TELL_ALERT',
    speaker: 'BOOTH_ANNOUNCER',
    priority: 3,
    mp3Path: './assets/v7/audio/vo/vo_booth_tell_alert.mp3',
    subtitle: "Eyes on Control Booth A \u2014 somebody upstairs is tipping the clue!",
    durationSecEst: 3.32,
  },
  VO_BOOTH_FEED_INTERCEPTED: {
    cueId: 'VO_BOOTH_FEED_INTERCEPTED',
    speaker: 'BOOTH_ANNOUNCER',
    priority: 3,
    mp3Path: './assets/v7/audio/vo/vo_booth_feed_intercepted.mp3',
    subtitle: "Busted on live television! Control Booth A's rigged signal is cut!",
    durationSecEst: 4.0,
  },
  VO_BARGAIN_ROLLOUT: {
    cueId: 'VO_BARGAIN_ROLLOUT',
    speaker: 'BOOTH_ANNOUNCER',
    priority: 3,
    mp3Path: './assets/v7/audio/vo/vo_bargain_rollout.mp3',
    subtitle: "Roll out the velvet Curtain Call Instant Bargain Desk!",
    durationSecEst: 3.97,
  },
  VO_BARGAIN_SOLD: {
    cueId: 'VO_BARGAIN_SOLD',
    speaker: 'GRANT_BELLAMY',
    priority: 2,
    mp3Path: './assets/v7/audio/vo/vo_bargain_sold.mp3',
    subtitle: "Sold! Ring the bell \u2014 that studio bargain is all yours!",
    durationSecEst: 3.6,
  },
  VO_BARGAIN_NO_SALE: {
    cueId: 'VO_BARGAIN_NO_SALE',
    speaker: 'GRANT_BELLAMY',
    priority: 2,
    mp3Path: './assets/v7/audio/vo/vo_bargain_no_sale.mp3',
    subtitle: "No sale! Smart discipline \u2014 keeping every dollar of your lead!",
    durationSecEst: 3.63,
  },
  VO_MYTH_KLAXON_1: {
    cueId: 'VO_MYTH_KLAXON_1',
    speaker: 'GRANT_BELLAMY',
    priority: 2,
    mp3Path: './assets/v7/audio/vo/vo_myth_klaxon_1.mp3',
    subtitle: "Sound the Myth Klaxon! Everyone swears that's true \u2014 and everyone's wrong!",
    durationSecEst: 4.75,
  },
  VO_MYTH_KLAXON_2: {
    cueId: 'VO_MYTH_KLAXON_2',
    speaker: 'GRANT_BELLAMY',
    priority: 2,
    mp3Path: './assets/v7/audio/vo/vo_myth_klaxon_2.mp3',
    subtitle: "Ooh, the Popular Myth Trap strikes again! Folks fall for that every week!",
    durationSecEst: 4.1,
  },
  VO_QUICK_DRAW_1: {
    cueId: 'VO_QUICK_DRAW_1',
    speaker: 'GRANT_BELLAMY',
    priority: 2,
    mp3Path: './assets/v7/audio/vo/vo_quick_draw_1.mp3',
    subtitle: "Quick-Draw lightning on the buzzer \u2014 the ink wasn't even dry!",
    durationSecEst: 2.94,
  },
  VO_QUICK_DRAW_2: {
    cueId: 'VO_QUICK_DRAW_2',
    speaker: 'GRANT_BELLAMY',
    priority: 2,
    mp3Path: './assets/v7/audio/vo/vo_quick_draw_2.mp3',
    subtitle: "Fastest thumb in Studio 6A \u2014 didn't even blink!",
    durationSecEst: 2.84,
  },
  VO_DIAL_BULLSEYE: {
    cueId: 'VO_DIAL_BULLSEYE',
    speaker: 'GRANT_BELLAMY',
    priority: 2,
    mp3Path: './assets/v7/audio/vo/vo_dial_bullseye.mp3',
    subtitle: "Dead-center bullseye on the dial! Give that brain a cigar!",
    durationSecEst: 3.29,
  },
  VO_DIAL_NEAR_MISS: {
    cueId: 'VO_DIAL_NEAR_MISS',
    speaker: 'GRANT_BELLAMY',
    priority: 2,
    mp3Path: './assets/v7/audio/vo/vo_dial_near_miss.mp3',
    subtitle: "Razor-close on the dial! Right in the prime-time neighborhood!",
    durationSecEst: 2.86,
  },
  VO_SHUTTER_EARLY_JACKPOT: {
    cueId: 'VO_SHUTTER_EARLY_JACKPOT',
    speaker: 'BOOTH_ANNOUNCER',
    priority: 3,
    mp3Path: './assets/v7/audio/vo/vo_shutter_early_jackpot.mp3',
    subtitle: "Solved before the shutters cleared \u2014 Early-Solve Bonus Payout!",
    durationSecEst: 3.93,
  },
  VO_REBOUND_POT_SCOOP: {
    cueId: 'VO_REBOUND_POT_SCOOP',
    speaker: 'GRANT_BELLAMY',
    priority: 2,
    mp3Path: './assets/v7/audio/vo/vo_rebound_pot_scoop.mp3',
    subtitle: "They fumbled it, and you scoop the glowing Studio Rebound Pot!",
    durationSecEst: 3.24,
  },
  VO_STREAK_3_HOT: {
    cueId: 'VO_STREAK_3_HOT',
    speaker: 'GRANT_BELLAMY',
    priority: 2,
    mp3Path: './assets/v7/audio/vo/vo_streak_3_hot.mp3',
    subtitle: "Three in a row! Call the fire marshal, this podium's heating up!",
    durationSecEst: 3.13,
  },
  VO_STREAK_5_UNSTOPPABLE: {
    cueId: 'VO_STREAK_5_UNSTOPPABLE',
    speaker: 'BOOTH_ANNOUNCER',
    priority: 3,
    mp3Path: './assets/v7/audio/vo/vo_streak_5_unstoppable.mp3',
    subtitle: "Five straight on the Tote Board \u2014 an unstoppable prime-time heater!",
    durationSecEst: 3.44,
  },
  VO_HOST_RIGHT_1: {
    cueId: 'VO_HOST_RIGHT_1',
    speaker: 'GRANT_BELLAMY',
    priority: 1,
    mp3Path: './assets/v7/audio/vo/vo_host_right_1.mp3',
    subtitle: "Right on the money! Stack those crisp broadcast dollars!",
    durationSecEst: 3.01,
  },
  VO_HOST_RIGHT_2: {
    cueId: 'VO_HOST_RIGHT_2',
    speaker: 'GRANT_BELLAMY',
    priority: 1,
    mp3Path: './assets/v7/audio/vo/vo_host_right_2.mp3',
    subtitle: "Bingo! Clean as a whistle \u2014 put it on the Tote Board!",
    durationSecEst: 2.22,
  },
  VO_HOST_RIGHT_3: {
    cueId: 'VO_HOST_RIGHT_3',
    speaker: 'GRANT_BELLAMY',
    priority: 1,
    mp3Path: './assets/v7/audio/vo/vo_host_right_3.mp3',
    subtitle: "Nailed it! You made that look like Sunday morning!",
    durationSecEst: 2.14,
  },
  VO_HOST_RIGHT_4: {
    cueId: 'VO_HOST_RIGHT_4',
    speaker: 'GRANT_BELLAMY',
    priority: 1,
    mp3Path: './assets/v7/audio/vo/vo_host_right_4.mp3',
    subtitle: "Spot on! Our research department tips their hats to you!",
    durationSecEst: 3.22,
  },
  VO_HOST_WRONG_1: {
    cueId: 'VO_HOST_WRONG_1',
    speaker: 'GRANT_BELLAMY',
    priority: 1,
    mp3Path: './assets/v7/audio/vo/vo_host_wrong_1.mp3',
    subtitle: "Ooh, tough break! Our writers tucked a sneaky curveball in there!",
    durationSecEst: 3.54,
  },
  VO_HOST_WRONG_2: {
    cueId: 'VO_HOST_WRONG_2',
    speaker: 'GRANT_BELLAMY',
    priority: 1,
    mp3Path: './assets/v7/audio/vo/vo_host_wrong_2.mp3',
    subtitle: "Ah, just missed the mark \u2014 shake it off, plenty of board left!",
    durationSecEst: 3.26,
  },
  VO_HOST_WRONG_3: {
    cueId: 'VO_HOST_WRONG_3',
    speaker: 'GRANT_BELLAMY',
    priority: 1,
    mp3Path: './assets/v7/audio/vo/vo_host_wrong_3.mp3',
    subtitle: "Buzzer bites on that one \u2014 file that twist away for next time!",
    durationSecEst: 2.99,
  },
  VO_HOST_WRONG_4: {
    cueId: 'VO_HOST_WRONG_4',
    speaker: 'GRANT_BELLAMY',
    priority: 1,
    mp3Path: './assets/v7/audio/vo/vo_host_wrong_4.mp3',
    subtitle: "So tempting, yet no cigar! Let's win the next tile right back!",
    durationSecEst: 3.35,
  },
  VO_FINAL_WAGER_LOCKED: {
    cueId: 'VO_FINAL_WAGER_LOCKED',
    speaker: 'GRANT_BELLAMY',
    priority: 2,
    mp3Path: './assets/v7/audio/vo/vo_final_wager_locked.mp3',
    subtitle: "The wagers are sealed in the vault \u2014 here is your Final Clue!",
    durationSecEst: 2.96,
  },
  VO_FINAL_REVEAL_SHOWDOWN: {
    cueId: 'VO_FINAL_REVEAL_SHOWDOWN',
    speaker: 'GRANT_BELLAMY',
    priority: 3,
    mp3Path: './assets/v7/audio/vo/vo_final_reveal_showdown.mp3',
    subtitle: "Pencils down, fifty million leaning in \u2014 let's reveal the final answers!",
    durationSecEst: 4.01,
  },
  VO_CEREMONY_NEW_CHAMPION: {
    cueId: 'VO_CEREMONY_NEW_CHAMPION',
    speaker: 'BOOTH_ANNOUNCER',
    priority: 3,
    mp3Path: './assets/v7/audio/vo/vo_ceremony_new_champion.mp3',
    subtitle: "Strike up the brass! Sign the check for our brand-new Champion!",
    durationSecEst: 5.06,
  },
  VO_CEREMONY_RETURNING_STREAK: {
    cueId: 'VO_CEREMONY_RETURNING_STREAK',
    speaker: 'BOOTH_ANNOUNCER',
    priority: 3,
    mp3Path: './assets/v7/audio/vo/vo_ceremony_returning_streak.mp3',
    subtitle: "Still undefeated! Our Returning Champion defends the crown in Living Color!",
    durationSecEst: 4.86,
  },
  VO_CEREMONY_CLOSE_LOSS: {
    cueId: 'VO_CEREMONY_CLOSE_LOSS',
    speaker: 'GRANT_BELLAMY',
    priority: 3,
    mp3Path: './assets/v7/audio/vo/vo_ceremony_close_loss.mp3',
    subtitle: "What a photo finish! Hold your head high and come win it right back!",
    durationSecEst: 3.75,
  },
  VO_CEREMONY_CO_CHAMPION: {
    cueId: 'VO_CEREMONY_CO_CHAMPION',
    speaker: 'BOOTH_ANNOUNCER',
    priority: 3,
    mp3Path: './assets/v7/audio/vo/vo_ceremony_co_champion.mp3',
    subtitle: "Dead-heat tie on the Tote Board \u2014 tonight we crown Co-Champions!",
    durationSecEst: 4.77,
  },
  VO_CEREMONY_DAILY_WIN: {
    cueId: 'VO_CEREMONY_DAILY_WIN',
    speaker: 'BOOTH_ANNOUNCER',
    priority: 3,
    mp3Path: './assets/v7/audio/vo/vo_ceremony_daily_win.mp3',
    subtitle: "You conquered Today's Daily Broadcast \u2014 share your score coast to coast!",
    durationSecEst: 4.94,
  },
  VO_CEREMONY_COUCH_WINNER: {
    cueId: 'VO_CEREMONY_COUCH_WINNER',
    speaker: 'BOOTH_ANNOUNCER',
    priority: 3,
    mp3Path: './assets/v7/audio/vo/vo_ceremony_couch_winner.mp3',
    subtitle: "Bragging rights in the living room \u2014 hail tonight's Couch Showdown Champion!",
    durationSecEst: 4.86,
  },
  VO_GREMLIN_REEL_MOWER: {
    cueId: 'VO_GREMLIN_REEL_MOWER',
    speaker: 'STUDIO_GREMLIN',
    priority: 3,
    mp3Path: './assets/v7/audio/vo/vo_gremlin_reel_mower.mp3',
    subtitle: "Nyah-ha-ha! Time to mow down that bankroll \u2014 trim it nice and short!",
    durationSecEst: 4.54,
  },
  VO_GREMLIN_CANISTER_VAC: {
    cueId: 'VO_GREMLIN_CANISTER_VAC',
    speaker: 'STUDIO_GREMLIN',
    priority: 3,
    mp3Path: './assets/v7/audio/vo/vo_gremlin_canister_vac.mp3',
    subtitle: "Hoo-hoo-ha! Stand back, folks \u2014 vacuuming up every shiny dollar!",
    durationSecEst: 4.25,
  },
  VO_GREMLIN_JACKHAMMER: {
    cueId: 'VO_GREMLIN_JACKHAMMER',
    speaker: 'STUDIO_GREMLIN',
    priority: 3,
    mp3Path: './assets/v7/audio/vo/vo_gremlin_jackhammer.mp3',
    subtitle: "Heh-heh-heh! Jackhammer crew coming through \u2014 watch out below, yikes!",
    durationSecEst: 4.32,
  },
  VO_GREMLIN_TNT_PLUNGER: {
    cueId: 'VO_GREMLIN_TNT_PLUNGER',
    speaker: 'STUDIO_GREMLIN',
    priority: 3,
    mp3Path: './assets/v7/audio/vo/vo_gremlin_tnt_plunger.mp3',
    subtitle: "Tee-hee-hee! Fire in the scoreboard \u2014 one push of the plunger, kaboom!",
    durationSecEst: 4.27,
  },
  VO_GREMLIN_CABLE_SHEARS: {
    cueId: 'VO_GREMLIN_CABLE_SHEARS',
    speaker: 'STUDIO_GREMLIN',
    priority: 3,
    mp3Path: './assets/v7/audio/vo/vo_gremlin_cable_shears.mp3',
    subtitle: "Snip-snip, nyah-ha! Oopsie \u2014 did you actually need that scoreboard cable?",
    durationSecEst: 4.44,
  },
  VO_GREMLIN_WATUSI_BROOM: {
    cueId: 'VO_GREMLIN_WATUSI_BROOM',
    speaker: 'STUDIO_GREMLIN',
    priority: 3,
    mp3Path: './assets/v7/audio/vo/vo_gremlin_watusi_broom.mp3',
    subtitle: "Do the Watusi, baby \u2014 sweeping your cash right into my dustpan!",
    durationSecEst: 4.48,
  },
  VO_GREMLIN_CATWALK_MAGNET: {
    cueId: 'VO_GREMLIN_CATWALK_MAGNET',
    speaker: 'STUDIO_GREMLIN',
    priority: 3,
    mp3Path: './assets/v7/audio/vo/vo_gremlin_catwalk_magnet.mp3',
    subtitle: "Yoink, heh-heh! Giant studio magnet coming down \u2014 thanks for the loot!",
    durationSecEst: 4.94,
  },
  VO_GREMLIN_TIN_UFO: {
    cueId: 'VO_GREMLIN_TIN_UFO',
    speaker: 'STUDIO_GREMLIN',
    priority: 3,
    mp3Path: './assets/v7/audio/vo/vo_gremlin_tin_ufo.mp3',
    subtitle: "Beep-boop, nyah-ha! Beaming your bankroll straight to outer space \u2014 bye-bye!",
    durationSecEst: 5.04,
  },
  VO_TV_INTRO_1: {
    cueId: 'VO_TV_INTRO_1',
    speaker: 'BOOTH_ANNOUNCER',
    priority: 3,
    mp3Path: './assets/v7/audio/vo/vo_tv_intro_1.mp3',
    subtitle: "An IBC Living Color Presentation, live from Studio 6A! Step up for World's Smartest!",
    durationSecEst: 4.87,
  },
  VO_TV_INTRO_2: {
    cueId: 'VO_TV_INTRO_2',
    speaker: 'BOOTH_ANNOUNCER',
    priority: 3,
    mp3Path: './assets/v7/audio/vo/vo_tv_intro_2.mp3',
    subtitle: "Direct from Television City in radiant Living Color \u2014 America's biggest battle of wits, World's Smartest!",
    durationSecEst: 4.86,
  },
  VO_TV_INTRO_3: {
    cueId: 'VO_TV_INTRO_3',
    speaker: 'BOOTH_ANNOUNCER',
    priority: 3,
    mp3Path: './assets/v7/audio/vo/vo_tv_intro_3.mp3',
    subtitle: "Fifty million viewers coast to coast! Light the Tote Board \u2014 it's showtime on World's Smartest!",
    durationSecEst: 4.86,
  },
  VO_TV_INTRO_4: {
    cueId: 'VO_TV_INTRO_4',
    speaker: 'BOOTH_ANNOUNCER',
    priority: 3,
    mp3Path: './assets/v7/audio/vo/vo_tv_intro_4.mp3',
    subtitle: "Cue the brass band and roll Camera One! Here is your star emcee, Grant Bellamy!",
    durationSecEst: 4.87,
  },
  VO_COLD_OPEN_ALT_1: {
    cueId: 'VO_COLD_OPEN_ALT_1',
    speaker: 'BOOTH_ANNOUNCER',
    priority: 3,
    mp3Path: './assets/v7/audio/vo/vo_cold_open_alt_1.mp3',
    subtitle: "Good evening, America! The Tote Board is lit and big broadcast dollars are on the line!",
    durationSecEst: 4.87,
  },
  VO_COLD_OPEN_ALT_2: {
    cueId: 'VO_COLD_OPEN_ALT_2',
    speaker: 'BOOTH_ANNOUNCER',
    priority: 3,
    mp3Path: './assets/v7/audio/vo/vo_cold_open_alt_2.mp3',
    subtitle: "Live under the Klieg lights, a brand-new challenger steps up to test tonight's Champion!",
    durationSecEst: 4.99,
  },
  VO_COLD_OPEN_ALT_3: {
    cueId: 'VO_COLD_OPEN_ALT_3',
    speaker: 'BOOTH_ANNOUNCER',
    priority: 3,
    mp3Path: './assets/v7/audio/vo/vo_cold_open_alt_3.mp3',
    subtitle: "Hands on your buzzers and eyes on the board \u2014 let's play World's Smartest!",
    durationSecEst: 4.49,
  },
  VO_CREDITS_SIGNOFF_1: {
    cueId: 'VO_CREDITS_SIGNOFF_1',
    speaker: 'BOOTH_ANNOUNCER',
    priority: 3,
    mp3Path: './assets/v7/audio/vo/vo_credits_signoff_1.mp3',
    subtitle: "World's Smartest was brought to you in Living Color! Good night from Studio 6A!",
    durationSecEst: 4.75,
  },
  VO_CREDITS_SIGNOFF_2: {
    cueId: 'VO_CREDITS_SIGNOFF_2',
    speaker: 'BOOTH_ANNOUNCER',
    priority: 3,
    mp3Path: './assets/v7/audio/vo/vo_credits_signoff_2.mp3',
    subtitle: "For Grant Bellamy and our entire Studio 6A crew \u2014 so long, coast to coast!",
    durationSecEst: 4.81,
  },
  VO_CREDITS_SIGNOFF_3: {
    cueId: 'VO_CREDITS_SIGNOFF_3',
    speaker: 'BOOTH_ANNOUNCER',
    priority: 3,
    mp3Path: './assets/v7/audio/vo/vo_credits_signoff_3.mp3',
    subtitle: "Stay tuned for the 11 O'Clock News on most of these IBC stations! Good night, everybody!",
    durationSecEst: 4.59,
  },
  VO_CREDITS_SIGNOFF_4: {
    cueId: 'VO_CREDITS_SIGNOFF_4',
    speaker: 'BOOTH_ANNOUNCER',
    priority: 3,
    mp3Path: './assets/v7/audio/vo/vo_credits_signoff_4.mp3',
    subtitle: "Contestant accommodations furnished by the Beverly Continental! Join us next time on World's Smartest!",
    durationSecEst: 4.87,
  },
  VO_SECRET_SQUARE_ALT_1: {
    cueId: 'VO_SECRET_SQUARE_ALT_1',
    speaker: 'BOOTH_ANNOUNCER',
    priority: 3,
    mp3Path: './assets/v7/audio/vo/vo_secret_square_alt_1.mp3',
    subtitle: "Ding-ding-ding! You just hit tonight's hidden Secret Square!",
    durationSecEst: 3.49,
  },
  VO_SECRET_SQUARE_ALT_2: {
    cueId: 'VO_SECRET_SQUARE_ALT_2',
    speaker: 'BOOTH_ANNOUNCER',
    priority: 3,
    mp3Path: './assets/v7/audio/vo/vo_secret_square_alt_2.mp3',
    subtitle: "Flash those marquee bulbs \u2014 it's a double-payout Secret Square!",
    durationSecEst: 3.96,
  },
  VO_GOLD_VAULT_ALT_1: {
    cueId: 'VO_GOLD_VAULT_ALT_1',
    speaker: 'BOOTH_ANNOUNCER',
    priority: 3,
    mp3Path: './assets/v7/audio/vo/vo_gold_vault_alt_1.mp3',
    subtitle: "Swing open the steel door \u2014 the $500 Gold Vault is live!",
    durationSecEst: 4.73,
  },
  VO_GOLD_VAULT_ALT_2: {
    cueId: 'VO_GOLD_VAULT_ALT_2',
    speaker: 'BOOTH_ANNOUNCER',
    priority: 3,
    mp3Path: './assets/v7/audio/vo/vo_gold_vault_alt_2.mp3',
    subtitle: "Heavy brass bolts unlocked! Big vault money is up for grabs!",
    durationSecEst: 3.93,
  },
  VO_BIG_WHEEL_ALT_1: {
    cueId: 'VO_BIG_WHEEL_ALT_1',
    speaker: 'BOOTH_ANNOUNCER',
    priority: 3,
    mp3Path: './assets/v7/audio/vo/vo_big_wheel_alt_1.mp3',
    subtitle: "Round and round goes the 20-Wedge Studio Wheel!",
    durationSecEst: 3.26,
  },
  VO_BIG_WHEEL_ALT_2: {
    cueId: 'VO_BIG_WHEEL_ALT_2',
    speaker: 'BOOTH_ANNOUNCER',
    priority: 3,
    mp3Path: './assets/v7/audio/vo/vo_big_wheel_alt_2.mp3',
    subtitle: "Listen to that leather clapper click \u2014 big wheel cash on the line!",
    durationSecEst: 3.95,
  },
  VO_MYSTERY_CURTAIN_ALT_1: {
    cueId: 'VO_MYSTERY_CURTAIN_ALT_1',
    speaker: 'BOOTH_ANNOUNCER',
    priority: 3,
    mp3Path: './assets/v7/audio/vo/vo_mystery_curtain_alt_1.mp3',
    subtitle: "Part the crimson velvet! What's hiding behind the Mystery Curtain?",
    durationSecEst: 3.64,
  },
  VO_MYSTERY_CURTAIN_ALT_2: {
    cueId: 'VO_MYSTERY_CURTAIN_ALT_2',
    speaker: 'BOOTH_ANNOUNCER',
    priority: 3,
    mp3Path: './assets/v7/audio/vo/vo_mystery_curtain_alt_2.mp3',
    subtitle: "A prime-time gamble! Pick your velvet curtain and cross your fingers!",
    durationSecEst: 3.69,
  },
  VO_SHOWCASE_SPOTLIGHT_1: {
    cueId: 'VO_SHOWCASE_SPOTLIGHT_1',
    speaker: 'BOOTH_ANNOUNCER',
    priority: 2,
    mp3Path: './assets/v7/audio/vo/vo_showcase_spotlight_1.mp3',
    subtitle: "Spotlight on center stage \u2014 it's a Studio 6A Special Showcase!",
    durationSecEst: 4.58,
  },
  VO_SHOWCASE_SPOTLIGHT_2: {
    cueId: 'VO_SHOWCASE_SPOTLIGHT_2',
    speaker: 'BOOTH_ANNOUNCER',
    priority: 2,
    mp3Path: './assets/v7/audio/vo/vo_showcase_spotlight_2.mp3',
    subtitle: "Roll out our custom studio contraption for bonus multiplier cash!",
    durationSecEst: 4.38,
  },
  VO_SHOWCASE_SPOTLIGHT_3: {
    cueId: 'VO_SHOWCASE_SPOTLIGHT_3',
    speaker: 'BOOTH_ANNOUNCER',
    priority: 2,
    mp3Path: './assets/v7/audio/vo/vo_showcase_spotlight_3.mp3',
    subtitle: "Hands-on television! Step up to the Special Showcase Monitor!",
    durationSecEst: 3.94,
  },
  VO_BOOTH_BUSTED_ALT_1: {
    cueId: 'VO_BOOTH_BUSTED_ALT_1',
    speaker: 'BOOTH_ANNOUNCER',
    priority: 3,
    mp3Path: './assets/v7/audio/vo/vo_booth_busted_alt_1.mp3',
    subtitle: "Standards & Practices steps in! Caught red-handed on network TV!",
    durationSecEst: 4.31,
  },
  VO_BOOTH_BUSTED_ALT_2: {
    cueId: 'VO_BOOTH_BUSTED_ALT_2',
    speaker: 'BOOTH_ANNOUNCER',
    priority: 3,
    mp3Path: './assets/v7/audio/vo/vo_booth_busted_alt_2.mp3',
    subtitle: "Pull the plug on Booth A! That sneaky signal just backfired!",
    durationSecEst: 4.06,
  },
  VO_BARGAIN_ROLLOUT_ALT_1: {
    cueId: 'VO_BARGAIN_ROLLOUT_ALT_1',
    speaker: 'BOOTH_ANNOUNCER',
    priority: 3,
    mp3Path: './assets/v7/audio/vo/vo_bargain_rollout_alt_1.mp3',
    subtitle: "Sound the bargain bell! Three tempting studio deals just hit the turntable!",
    durationSecEst: 4.91,
  },
  VO_HOST_RIGHT_5: {
    cueId: 'VO_HOST_RIGHT_5',
    speaker: 'GRANT_BELLAMY',
    priority: 1,
    mp3Path: './assets/v7/audio/vo/vo_host_right_5.mp3',
    subtitle: "Right on the money! Stack those crisp studio dollars!",
    durationSecEst: 3.51,
  },
  VO_HOST_RIGHT_6: {
    cueId: 'VO_HOST_RIGHT_6',
    speaker: 'GRANT_BELLAMY',
    priority: 1,
    mp3Path: './assets/v7/audio/vo/vo_host_right_6.mp3',
    subtitle: "Bingo! Clean as a whistle and straight into your bank!",
    durationSecEst: 3.02,
  },
  VO_HOST_RIGHT_7: {
    cueId: 'VO_HOST_RIGHT_7',
    speaker: 'GRANT_BELLAMY',
    priority: 1,
    mp3Path: './assets/v7/audio/vo/vo_host_right_7.mp3',
    subtitle: "Sharp thinking! Our research department tips its hat to you!",
    durationSecEst: 3.2,
  },
  VO_HOST_RIGHT_8: {
    cueId: 'VO_HOST_RIGHT_8',
    speaker: 'GRANT_BELLAMY',
    priority: 1,
    mp3Path: './assets/v7/audio/vo/vo_host_right_8.mp3',
    subtitle: "Nailed it! Look at that split-flap scoreboard climb!",
    durationSecEst: 3.36,
  },
  VO_HOST_RIGHT_9: {
    cueId: 'VO_HOST_RIGHT_9',
    speaker: 'GRANT_BELLAMY',
    priority: 1,
    mp3Path: './assets/v7/audio/vo/vo_host_right_9.mp3',
    subtitle: "Bullseye! You read that cue card like a seasoned pro!",
    durationSecEst: 2.92,
  },
  VO_HOST_RIGHT_10: {
    cueId: 'VO_HOST_RIGHT_10',
    speaker: 'GRANT_BELLAMY',
    priority: 1,
    mp3Path: './assets/v7/audio/vo/vo_host_right_10.mp3',
    subtitle: "Yes indeed! Ring the bell and light up another square!",
    durationSecEst: 3.13,
  },
  VO_HOST_RIGHT_11: {
    cueId: 'VO_HOST_RIGHT_11',
    speaker: 'GRANT_BELLAMY',
    priority: 1,
    mp3Path: './assets/v7/audio/vo/vo_host_right_11.mp3',
    subtitle: "Pure gold! That's how you command a prime-time board!",
    durationSecEst: 3.32,
  },
  VO_HOST_RIGHT_12: {
    cueId: 'VO_HOST_RIGHT_12',
    speaker: 'GRANT_BELLAMY',
    priority: 1,
    mp3Path: './assets/v7/audio/vo/vo_host_right_12.mp3',
    subtitle: "Count it! Not a shadow of a doubt on Podium One!",
    durationSecEst: 2.65,
  },
  VO_STREAK_HOT_ALT_1: {
    cueId: 'VO_STREAK_HOT_ALT_1',
    speaker: 'GRANT_BELLAMY',
    priority: 2,
    mp3Path: './assets/v7/audio/vo/vo_streak_hot_alt_1.mp3',
    subtitle: "Look out folks \u2014 Podium One is officially on a heater!",
    durationSecEst: 2.77,
  },
  VO_STREAK_HOT_ALT_2: {
    cueId: 'VO_STREAK_HOT_ALT_2',
    speaker: 'GRANT_BELLAMY',
    priority: 2,
    mp3Path: './assets/v7/audio/vo/vo_streak_hot_alt_2.mp3',
    subtitle: "Another one falls! Somebody check if that buzzer is smoking!",
    durationSecEst: 3.55,
  },
  VO_STREAK_HOT_ALT_3: {
    cueId: 'VO_STREAK_HOT_ALT_3',
    speaker: 'GRANT_BELLAMY',
    priority: 2,
    mp3Path: './assets/v7/audio/vo/vo_streak_hot_alt_3.mp3',
    subtitle: "Hot streak rolling! Every consecutive hit juices your multiplier!",
    durationSecEst: 3.83,
  },
  VO_COMEBACK_SURGE_1: {
    cueId: 'VO_COMEBACK_SURGE_1',
    speaker: 'GRANT_BELLAMY',
    priority: 2,
    mp3Path: './assets/v7/audio/vo/vo_comeback_surge_1.mp3',
    subtitle: "Hold the phone \u2014 we have got ourselves a prime-time comeback!",
    durationSecEst: 3.3,
  },
  VO_COMEBACK_SURGE_2: {
    cueId: 'VO_COMEBACK_SURGE_2',
    speaker: 'GRANT_BELLAMY',
    priority: 2,
    mp3Path: './assets/v7/audio/vo/vo_comeback_surge_2.mp3',
    subtitle: "Right back in contention! Never count this challenger out!",
    durationSecEst: 3.06,
  },
  VO_HOST_WRONG_5: {
    cueId: 'VO_HOST_WRONG_5',
    speaker: 'GRANT_BELLAMY',
    priority: 1,
    mp3Path: './assets/v7/audio/vo/vo_host_wrong_5.mp3',
    subtitle: "Ooh, close shave! Shake it off \u2014 plenty of cash still on the rack!",
    durationSecEst: 3.49,
  },
  VO_HOST_WRONG_6: {
    cueId: 'VO_HOST_WRONG_6',
    speaker: 'GRANT_BELLAMY',
    priority: 1,
    mp3Path: './assets/v7/audio/vo/vo_host_wrong_6.mp3',
    subtitle: "Ah, tricky curveball from our writers! File that fact away!",
    durationSecEst: 3.22,
  },
  VO_HOST_WRONG_7: {
    cueId: 'VO_HOST_WRONG_7',
    speaker: 'GRANT_BELLAMY',
    priority: 1,
    mp3Path: './assets/v7/audio/vo/vo_host_wrong_7.mp3',
    subtitle: "Not quite! And remember \u2014 misses feed $100 into the Rebound Pot!",
    durationSecEst: 3.56,
  },
  VO_HOST_WRONG_8: {
    cueId: 'VO_HOST_WRONG_8',
    speaker: 'GRANT_BELLAMY',
    priority: 1,
    mp3Path: './assets/v7/audio/vo/vo_host_wrong_8.mp3',
    subtitle: "Buzzer bites on that one! Don't sweat it \u2014 steal the momentum right back!",
    durationSecEst: 3.39,
  },
  VO_HOST_WRONG_9: {
    cueId: 'VO_HOST_WRONG_9',
    speaker: 'GRANT_BELLAMY',
    priority: 1,
    mp3Path: './assets/v7/audio/vo/vo_host_wrong_9.mp3',
    subtitle: "Oof, tempting decoy! Even our defending champs trip over that one!",
    durationSecEst: 3.82,
  },
  VO_HOST_WRONG_10: {
    cueId: 'VO_HOST_WRONG_10',
    speaker: 'GRANT_BELLAMY',
    priority: 1,
    mp3Path: './assets/v7/audio/vo/vo_host_wrong_10.mp3',
    subtitle: "Missed it by a whisker! Eyes on the next high-dollar square!",
    durationSecEst: 3.01,
  },
  VO_RIVAL_STUMBLED_1: {
    cueId: 'VO_RIVAL_STUMBLED_1',
    speaker: 'GRANT_BELLAMY',
    priority: 1,
    mp3Path: './assets/v7/audio/vo/vo_rival_stumbled_1.mp3',
    subtitle: "Aha, the Champion misses! That leaves the door wide open for you!",
    durationSecEst: 3.42,
  },
  VO_RIVAL_STUMBLED_2: {
    cueId: 'VO_RIVAL_STUMBLED_2',
    speaker: 'GRANT_BELLAMY',
    priority: 1,
    mp3Path: './assets/v7/audio/vo/vo_rival_stumbled_2.mp3',
    subtitle: "Even the reigning champ is human! Your turn to pounce on the board!",
    durationSecEst: 3.25,
  },
  VO_RIVAL_STUMBLED_3: {
    cueId: 'VO_RIVAL_STUMBLED_3',
    speaker: 'GRANT_BELLAMY',
    priority: 1,
    mp3Path: './assets/v7/audio/vo/vo_rival_stumbled_3.mp3',
    subtitle: "Swing and a miss on Podium Two \u2014 plus $100 into the Rebound Pot!",
    durationSecEst: 3.68,
  },
  VO_LIFELINE_5050_1: {
    cueId: 'VO_LIFELINE_5050_1',
    speaker: 'GRANT_BELLAMY',
    priority: 2,
    mp3Path: './assets/v7/audio/vo/vo_lifeline_5050_1.mp3',
    subtitle: "50/50 Studio Cut! Clear two wrong decoys off the monitor!",
    durationSecEst: 3.56,
  },
  VO_LIFELINE_5050_2: {
    cueId: 'VO_LIFELINE_5050_2',
    speaker: 'GRANT_BELLAMY',
    priority: 2,
    mp3Path: './assets/v7/audio/vo/vo_lifeline_5050_2.mp3',
    subtitle: "Smart move! Snipping two traps leaves you a clean 50/50 shot!",
    durationSecEst: 3.54,
  },
  VO_LIFELINE_5050_3: {
    cueId: 'VO_LIFELINE_5050_3',
    speaker: 'GRANT_BELLAMY',
    priority: 2,
    mp3Path: './assets/v7/audio/vo/vo_lifeline_5050_3.mp3',
    subtitle: "Control room, slice two wrong choices right off that board!",
    durationSecEst: 2.99,
  },
  VO_LIFELINE_POLL_1: {
    cueId: 'VO_LIFELINE_POLL_1',
    speaker: 'GRANT_BELLAMY',
    priority: 2,
    mp3Path: './assets/v7/audio/vo/vo_lifeline_poll_1.mp3',
    subtitle: "Let's poll our live Studio 6A audience! Light up your keypads, folks!",
    durationSecEst: 3.93,
  },
  VO_LIFELINE_POLL_2: {
    cueId: 'VO_LIFELINE_POLL_2',
    speaker: 'GRANT_BELLAMY',
    priority: 2,
    mp3Path: './assets/v7/audio/vo/vo_lifeline_poll_2.mp3',
    subtitle: "Going to the gallery! Let's see where fifty million viewers are leaning!",
    durationSecEst: 3.05,
  },
  VO_LIFELINE_POLL_3: {
    cueId: 'VO_LIFELINE_POLL_3',
    speaker: 'GRANT_BELLAMY',
    priority: 2,
    mp3Path: './assets/v7/audio/vo/vo_lifeline_poll_3.mp3',
    subtitle: "Audience Poll is in! Check those percentages right on your pads!",
    durationSecEst: 3.17,
  },
  VO_LIFELINE_SWAP_1: {
    cueId: 'VO_LIFELINE_SWAP_1',
    speaker: 'GRANT_BELLAMY',
    priority: 2,
    mp3Path: './assets/v7/audio/vo/vo_lifeline_swap_1.mp3',
    subtitle: "Free Cue-Card Swap! Toss that card out and deal a brand-new question!",
    durationSecEst: 4.1,
  },
  VO_LIFELINE_SWAP_2: {
    cueId: 'VO_LIFELINE_SWAP_2',
    speaker: 'GRANT_BELLAMY',
    priority: 2,
    mp3Path: './assets/v7/audio/vo/vo_lifeline_swap_2.mp3',
    subtitle: "Switching cue cards! Same cash stakes, fresh question on the monitor!",
    durationSecEst: 3.64,
  },
  VO_LIFELINE_SWAP_3: {
    cueId: 'VO_LIFELINE_SWAP_3',
    speaker: 'GRANT_BELLAMY',
    priority: 2,
    mp3Path: './assets/v7/audio/vo/vo_lifeline_swap_3.mp3',
    subtitle: "Smart audible! Let's pull a fresh envelope from the category stack!",
    durationSecEst: 3.2,
  },
  VO_BARGAIN_SOLD_ALT_1: {
    cueId: 'VO_BARGAIN_SOLD_ALT_1',
    speaker: 'GRANT_BELLAMY',
    priority: 2,
    mp3Path: './assets/v7/audio/vo/vo_bargain_sold_alt_1.mp3',
    subtitle: "Ring it up at the Bargain Desk! Let's see that bold investment pay off!",
    durationSecEst: 3.29,
  },
  VO_MYTH_KLAXON_3: {
    cueId: 'VO_MYTH_KLAXON_3',
    speaker: 'GRANT_BELLAMY',
    priority: 2,
    mp3Path: './assets/v7/audio/vo/vo_myth_klaxon_3.mp3',
    subtitle: "Whoop-whoop! Another famous urban legend bites the dust in Studio 6A!",
    durationSecEst: 4.16,
  },
  VO_REBOUND_SCOOP_ALT_1: {
    cueId: 'VO_REBOUND_SCOOP_ALT_1',
    speaker: 'GRANT_BELLAMY',
    priority: 2,
    mp3Path: './assets/v7/audio/vo/vo_rebound_scoop_alt_1.mp3',
    subtitle: "Cha-ching! You just swept every bonus dollar out of the Studio Rebound Pot!",
    durationSecEst: 4.14,
  },
  VO_COUCH_PASS_TURN_1: {
    cueId: 'VO_COUCH_PASS_TURN_1',
    speaker: 'GRANT_BELLAMY',
    priority: 2,
    mp3Path: './assets/v7/audio/vo/vo_couch_pass_turn_1.mp3',
    subtitle: "Hand the controls across the couch \u2014 Podium Two is up next!",
    durationSecEst: 2.93,
  },
  VO_COUCH_PASS_TURN_2: {
    cueId: 'VO_COUCH_PASS_TURN_2',
    speaker: 'GRANT_BELLAMY',
    priority: 2,
    mp3Path: './assets/v7/audio/vo/vo_couch_pass_turn_2.mp3',
    subtitle: "Pass the spotlight! Your couch rival steps up to the Tote Board!",
    durationSecEst: 3.06,
  },
  VO_GREMLIN_TAUNT_1: {
    cueId: 'VO_GREMLIN_TAUNT_1',
    speaker: 'STUDIO_GREMLIN',
    priority: 3,
    mp3Path: './assets/v7/audio/vo/vo_gremlin_taunt_1.mp3',
    subtitle: "Heh-heh-heh! Thanks for the shiny broadcast bucks, pal!",
    durationSecEst: 4.87,
  },
  VO_GREMLIN_TAUNT_2: {
    cueId: 'VO_GREMLIN_TAUNT_2',
    speaker: 'STUDIO_GREMLIN',
    priority: 3,
    mp3Path: './assets/v7/audio/vo/vo_gremlin_taunt_2.mp3',
    subtitle: "Boing-oing-oing! Should've hit STOP while you were ahead, hotshot!",
    durationSecEst: 3.49,
  },
  VO_GREMLIN_TAUNT_3: {
    cueId: 'VO_GREMLIN_TAUNT_3',
    speaker: 'STUDIO_GREMLIN',
    priority: 3,
    mp3Path: './assets/v7/audio/vo/vo_gremlin_taunt_3.mp3',
    subtitle: "Yoo-hoo from Studio 6A! Your stash just went poof!",
    durationSecEst: 4.47,
  },
  VO_GREMLIN_TAUNT_4: {
    cueId: 'VO_GREMLIN_TAUNT_4',
    speaker: 'STUDIO_GREMLIN',
    priority: 3,
    mp3Path: './assets/v7/audio/vo/vo_gremlin_taunt_4.mp3',
    subtitle: "Nyah-hah-hah! Gremlin tax collected in glorious Living Color!",
    durationSecEst: 4.38,
  },
  // --- Wave 3 Multi-Character Studio Cast & Spoken Champion Expansion (92 Cues) ---
  VO_W3_ROZ_COLD_BEAT1: {
    cueId: 'VO_W3_ROZ_COLD_BEAT1',
    speaker: 'ROZ_KORMAN',
    priority: 3,
    mp3Path: './assets/v10/vo/vo_w3_roz_cold_beat1.mp3',
    subtitle: "New York, 1966. Fifty million Americans are watching\u2014and you're the unvetted challenger stepping onto Studio 6A.",
    durationSecEst: 8.42,
  },
  VO_W3_VERA_COLD_BEAT2: {
    cueId: 'VO_W3_VERA_COLD_BEAT2',
    speaker: 'VERA_KARP',
    priority: 3,
    mp3Path: './assets/v10/vo/vo_w3_vera_cold_beat2.mp3',
    subtitle: "Careful under the lights. Someone in Control Booth A is rigging the boards\u2014and watching your every move.",
    durationSecEst: 6.64,
  },
  VO_W3_GRANT_COLD_BEAT3: {
    cueId: 'VO_W3_GRANT_COLD_BEAT3',
    speaker: 'GRANT_BELLAMY',
    priority: 3,
    mp3Path: './assets/v10/vo/vo_w3_grant_cold_beat3.mp3',
    subtitle: "Ten turns. Thirty seconds on the studio clock. Outscore the Champion to stay on the air!",
    durationSecEst: 6.63,
  },
  VO_W3_ROZ_TRUNK_1: {
    cueId: 'VO_W3_ROZ_TRUNK_1',
    speaker: 'ROZ_KORMAN',
    priority: 2,
    mp3Path: './assets/v10/vo/vo_w3_roz_trunk_1.mp3',
    subtitle: "Keep your voice down\u2014pick out a lucky studio prop before the stage manager calls places.",
    durationSecEst: 5.02,
  },
  VO_W3_ROZ_TRUNK_2: {
    cueId: 'VO_W3_ROZ_TRUNK_2',
    speaker: 'ROZ_KORMAN',
    priority: 2,
    mp3Path: './assets/v10/vo/vo_w3_roz_trunk_2.mp3',
    subtitle: "Fresh gear in the green-room trunk, kid. Spend smart and watch your back out there.",
    durationSecEst: 5.11,
  },
  VO_W3_VERA_AUDIT_1: {
    cueId: 'VO_W3_VERA_AUDIT_1',
    speaker: 'VERA_KARP',
    priority: 2,
    mp3Path: './assets/v10/vo/vo_w3_vera_audit_1.mp3',
    subtitle: "Standards and Practices is logging every dollar on that tote board. Play it sharp.",
    durationSecEst: 5.54,
  },
  VO_W3_ANN_HUB_1: {
    cueId: 'VO_W3_ANN_HUB_1',
    speaker: 'BOOTH_ANNOUNCER',
    priority: 2,
    mp3Path: './assets/v10/vo/vo_w3_ann_hub_1.mp3',
    subtitle: "Live, in Living Color from Studio 6A\u2014welcome to World's Smartest!",
    durationSecEst: 4.96,
  },
  VO_W3_ANN_HUB_2: {
    cueId: 'VO_W3_ANN_HUB_2',
    speaker: 'BOOTH_ANNOUNCER',
    priority: 2,
    mp3Path: './assets/v10/vo/vo_w3_ann_hub_2.mp3',
    subtitle: "Good evening, America! The marquee is lit and the band is hot\u2014it's World's Smartest!",
    durationSecEst: 6.12,
  },
  VO_W3_ANN_SHOWROOM_1: {
    cueId: 'VO_W3_ANN_SHOWROOM_1',
    speaker: 'BOOTH_ANNOUNCER',
    priority: 3,
    mp3Path: './assets/v10/vo/vo_w3_ann_showroom_1.mp3',
    subtitle: "Step inside the glittering Studio 6A Velvet Prize Showroom!",
    durationSecEst: 3.79,
  },
  VO_W3_ANN_SHOWROOM_2: {
    cueId: 'VO_W3_ANN_SHOWROOM_2',
    speaker: 'BOOTH_ANNOUNCER',
    priority: 3,
    mp3Path: './assets/v10/vo/vo_w3_ann_showroom_2.mp3',
    subtitle: "Brand-new luxury prizes, Plinko chips, and custom podiums\u2014welcome to the Showroom!",
    durationSecEst: 5.65,
  },
  VO_W3_ANN_SWEEPS_1: {
    cueId: 'VO_W3_ANN_SWEEPS_1',
    speaker: 'BOOTH_ANNOUNCER',
    priority: 3,
    mp3Path: './assets/v10/vo/vo_w3_ann_sweeps_1.mp3',
    subtitle: "Hold onto your bankroll\u2014it's Prime-Time Sweeps Week, Five-Night Gauntlet!",
    durationSecEst: 4.46,
  },
  VO_W3_ANN_SWEEPS_2: {
    cueId: 'VO_W3_ANN_SWEEPS_2',
    speaker: 'BOOTH_ANNOUNCER',
    priority: 3,
    mp3Path: './assets/v10/vo/vo_w3_ann_sweeps_2.mp3',
    subtitle: "National ratings are on the line\u2014welcome to the Sweeps Week Championship Ladder!",
    durationSecEst: 4.37,
  },
  VO_W3_ANN_QUICK_1: {
    cueId: 'VO_W3_ANN_QUICK_1',
    speaker: 'BOOTH_ANNOUNCER',
    priority: 3,
    mp3Path: './assets/v10/vo/vo_w3_ann_quick_1.mp3',
    subtitle: "Clear the stage for a fast-paced Prime-Time Quick Show Exhibition!",
    durationSecEst: 3.69,
  },
  VO_W3_ANN_QUICK_2: {
    cueId: 'VO_W3_ANN_QUICK_2',
    speaker: 'BOOTH_ANNOUNCER',
    priority: 3,
    mp3Path: './assets/v10/vo/vo_w3_ann_quick_2.mp3',
    subtitle: "Ten brisk turns under the spotlights\u2014let's play Quick Show Live!",
    durationSecEst: 4.03,
  },
  VO_W3_ANN_BLITZ_1: {
    cueId: 'VO_W3_ANN_BLITZ_1',
    speaker: 'BOOTH_ANNOUNCER',
    priority: 3,
    mp3Path: './assets/v10/vo/vo_w3_ann_blitz_1.mp3',
    subtitle: "Sixty seconds on the master clock\u2014fire up the Studio Lightning Blitz!",
    durationSecEst: 4.21,
  },
  VO_W3_ANN_BLITZ_2: {
    cueId: 'VO_W3_ANN_BLITZ_2',
    speaker: 'BOOTH_ANNOUNCER',
    priority: 3,
    mp3Path: './assets/v10/vo/vo_w3_ann_blitz_2.mp3',
    subtitle: "Hands on your buzzers\u2014it's Sixty-Second Rapid-Fire Blitz!",
    durationSecEst: 3.52,
  },
  VO_W3_HOST_CAT_SCI_1: {
    cueId: 'VO_W3_HOST_CAT_SCI_1',
    speaker: 'GRANT_BELLAMY',
    priority: 1,
    mp3Path: './assets/v10/vo/vo_w3_host_cat_sci_1.mp3',
    subtitle: "Into the laboratory we go\u2014eyes on the monitor!",
    durationSecEst: 2.49,
  },
  VO_W3_HOST_CAT_SCI_2: {
    cueId: 'VO_W3_HOST_CAT_SCI_2',
    speaker: 'GRANT_BELLAMY',
    priority: 1,
    mp3Path: './assets/v10/vo/vo_w3_host_cat_sci_2.mp3',
    subtitle: "Science and engineering on the tote\u2014let's test that brainpower!",
    durationSecEst: 3.14,
  },
  VO_W3_HOST_CAT_SCI_3: {
    cueId: 'VO_W3_HOST_CAT_SCI_3',
    speaker: 'GRANT_BELLAMY',
    priority: 1,
    mp3Path: './assets/v10/vo/vo_w3_host_cat_sci_3.mp3',
    subtitle: "White lab coats ready\u2014here comes your science clue!",
    durationSecEst: 2.52,
  },
  VO_W3_HOST_CAT_POP_1: {
    cueId: 'VO_W3_HOST_CAT_POP_1',
    speaker: 'GRANT_BELLAMY',
    priority: 1,
    mp3Path: './assets/v10/vo/vo_w3_host_cat_pop_1.mp3',
    subtitle: "Showbiz, jukebox, and silver screen\u2014right up the crowd's alley!",
    durationSecEst: 3.37,
  },
  VO_W3_HOST_CAT_POP_2: {
    cueId: 'VO_W3_HOST_CAT_POP_2',
    speaker: 'GRANT_BELLAMY',
    priority: 1,
    mp3Path: './assets/v10/vo/vo_w3_host_cat_pop_2.mp3',
    subtitle: "Bright lights and culture\u2014let's see if you catch this one!",
    durationSecEst: 2.62,
  },
  VO_W3_HOST_CAT_POP_3: {
    cueId: 'VO_W3_HOST_CAT_POP_3',
    speaker: 'GRANT_BELLAMY',
    priority: 1,
    mp3Path: './assets/v10/vo/vo_w3_host_cat_pop_3.mp3',
    subtitle: "Spinning into arts and entertainment\u2014take a look!",
    durationSecEst: 2.47,
  },
  VO_W3_HOST_CAT_LIT_1: {
    cueId: 'VO_W3_HOST_CAT_LIT_1',
    speaker: 'GRANT_BELLAMY',
    priority: 1,
    mp3Path: './assets/v10/vo/vo_w3_host_cat_lit_1.mp3',
    subtitle: "Books, sharp words, and clever traps\u2014read every syllable!",
    durationSecEst: 3.2,
  },
  VO_W3_HOST_CAT_LIT_2: {
    cueId: 'VO_W3_HOST_CAT_LIT_2',
    speaker: 'GRANT_BELLAMY',
    priority: 1,
    mp3Path: './assets/v10/vo/vo_w3_host_cat_lit_2.mp3',
    subtitle: "From the library shelf to Studio 6A\u2014here's your clue!",
    durationSecEst: 2.86,
  },
  VO_W3_HOST_CAT_LIT_3: {
    cueId: 'VO_W3_HOST_CAT_LIT_3',
    speaker: 'GRANT_BELLAMY',
    priority: 1,
    mp3Path: './assets/v10/vo/vo_w3_host_cat_lit_3.mp3',
    subtitle: "Wordplay and literature\u2014watch out for the twist!",
    durationSecEst: 2.42,
  },
  VO_W3_HOST_CAT_HIST_1: {
    cueId: 'VO_W3_HOST_CAT_HIST_1',
    speaker: 'GRANT_BELLAMY',
    priority: 1,
    mp3Path: './assets/v10/vo/vo_w3_host_cat_hist_1.mp3',
    subtitle: "Opening the history vaults and front-page headlines!",
    durationSecEst: 2.56,
  },
  VO_W3_HOST_CAT_HIST_2: {
    cueId: 'VO_W3_HOST_CAT_HIST_2',
    speaker: 'GRANT_BELLAMY',
    priority: 1,
    mp3Path: './assets/v10/vo/vo_w3_host_cat_hist_2.mp3',
    subtitle: "Legends, empires, and yesteryear\u2014let's see what you remember!",
    durationSecEst: 3.36,
  },
  VO_W3_HOST_CAT_HIST_3: {
    cueId: 'VO_W3_HOST_CAT_HIST_3',
    speaker: 'GRANT_BELLAMY',
    priority: 1,
    mp3Path: './assets/v10/vo/vo_w3_host_cat_hist_3.mp3',
    subtitle: "Straight off the newsreel\u2014here comes your clue!",
    durationSecEst: 2.25,
  },
  VO_W3_HOST_CAT_WORLD_1: {
    cueId: 'VO_W3_HOST_CAT_WORLD_1',
    speaker: 'GRANT_BELLAMY',
    priority: 1,
    mp3Path: './assets/v10/vo/vo_w3_host_cat_world_1.mp3',
    subtitle: "Around the globe, stadiums, and kitchens\u2014here we go!",
    durationSecEst: 3.01,
  },
  VO_W3_HOST_CAT_WORLD_2: {
    cueId: 'VO_W3_HOST_CAT_WORLD_2',
    speaker: 'GRANT_BELLAMY',
    priority: 1,
    mp3Path: './assets/v10/vo/vo_w3_host_cat_world_2.mp3',
    subtitle: "Passport stamped\u2014let's see where this clue takes us!",
    durationSecEst: 2.45,
  },
  VO_W3_HOST_CAT_WORLD_3: {
    cueId: 'VO_W3_HOST_CAT_WORLD_3',
    speaker: 'GRANT_BELLAMY',
    priority: 1,
    mp3Path: './assets/v10/vo/vo_w3_host_cat_world_3.mp3',
    subtitle: "World atlas and everyday life\u2014good luck!",
    durationSecEst: 2.13,
  },
  VO_W3_HOST_CAT_MONEY_1: {
    cueId: 'VO_W3_HOST_CAT_MONEY_1',
    speaker: 'GRANT_BELLAMY',
    priority: 1,
    mp3Path: './assets/v10/vo/vo_w3_host_cat_money_1.mp3',
    subtitle: "Dollars, odds, and sharp numbers\u2014count carefully!",
    durationSecEst: 2.7,
  },
  VO_W3_HOST_CAT_MONEY_2: {
    cueId: 'VO_W3_HOST_CAT_MONEY_2',
    speaker: 'GRANT_BELLAMY',
    priority: 1,
    mp3Path: './assets/v10/vo/vo_w3_host_cat_money_2.mp3',
    subtitle: "Wall Street to Main Street pricing\u2014here's the clue!",
    durationSecEst: 2.42,
  },
  VO_W3_HOST_CAT_MONEY_3: {
    cueId: 'VO_W3_HOST_CAT_MONEY_3',
    speaker: 'GRANT_BELLAMY',
    priority: 1,
    mp3Path: './assets/v10/vo/vo_w3_host_cat_money_3.mp3',
    subtitle: "Playing the odds on the tote board\u2014check those figures!",
    durationSecEst: 2.61,
  },
  VO_W3_HOST_TOP_SHELF_1: {
    cueId: 'VO_W3_HOST_TOP_SHELF_1',
    speaker: 'GRANT_BELLAMY',
    priority: 2,
    mp3Path: './assets/v10/vo/vo_w3_host_top_shelf_1.mp3',
    subtitle: "Ooh, reaching right for the big-money row! Nerve of steel!",
    durationSecEst: 3.95,
  },
  VO_W3_HOST_TOP_SHELF_2: {
    cueId: 'VO_W3_HOST_TOP_SHELF_2',
    speaker: 'GRANT_BELLAMY',
    priority: 2,
    mp3Path: './assets/v10/vo/vo_w3_host_top_shelf_2.mp3',
    subtitle: "Top-dollar territory! Heavy cash riding on this clue!",
    durationSecEst: 4.03,
  },
  VO_W3_HOST_TOP_SHELF_3: {
    cueId: 'VO_W3_HOST_TOP_SHELF_3',
    speaker: 'GRANT_BELLAMY',
    priority: 2,
    mp3Path: './assets/v10/vo/vo_w3_host_top_shelf_3.mp3',
    subtitle: "Going straight for the heavyweight purse\u2014audience loves a gambler!",
    durationSecEst: 3.08,
  },
  VO_W3_HOST_TOP_SHELF_4: {
    cueId: 'VO_W3_HOST_TOP_SHELF_4',
    speaker: 'GRANT_BELLAMY',
    priority: 2,
    mp3Path: './assets/v10/vo/vo_w3_host_top_shelf_4.mp3',
    subtitle: "High-altitude dollars on the board\u2014make this one count!",
    durationSecEst: 2.66,
  },
  VO_W3_HOST_CLOCK_5S_1: {
    cueId: 'VO_W3_HOST_CLOCK_5S_1',
    speaker: 'GRANT_BELLAMY',
    priority: 2,
    mp3Path: './assets/v10/vo/vo_w3_host_clock_5s_1.mp3',
    subtitle: "Five seconds on the studio clock\u2014lock it in!",
    durationSecEst: 2.38,
  },
  VO_W3_HOST_CLOCK_5S_2: {
    cueId: 'VO_W3_HOST_CLOCK_5S_2',
    speaker: 'GRANT_BELLAMY',
    priority: 2,
    mp3Path: './assets/v10/vo/vo_w3_host_clock_5s_2.mp3',
    subtitle: "Down to five seconds\u2014trust your hunch!",
    durationSecEst: 1.99,
  },
  VO_W3_HOST_CLOCK_5S_3: {
    cueId: 'VO_W3_HOST_CLOCK_5S_3',
    speaker: 'GRANT_BELLAMY',
    priority: 2,
    mp3Path: './assets/v10/vo/vo_w3_host_clock_5s_3.mp3',
    subtitle: "Five seconds left\u2014hit that buzzer!",
    durationSecEst: 1.77,
  },
  VO_W3_HOST_LEAD_SWING_1: {
    cueId: 'VO_W3_HOST_LEAD_SWING_1',
    speaker: 'GRANT_BELLAMY',
    priority: 2,
    mp3Path: './assets/v10/vo/vo_w3_host_lead_swing_1.mp3',
    subtitle: "And just like that, we have a brand-new leader on the tote board!",
    durationSecEst: 3.03,
  },
  VO_W3_HOST_LEAD_SWING_2: {
    cueId: 'VO_W3_HOST_LEAD_SWING_2',
    speaker: 'GRANT_BELLAMY',
    priority: 2,
    mp3Path: './assets/v10/vo/vo_w3_host_lead_swing_2.mp3',
    subtitle: "Lead change in Studio 6A! Feel the electricity in this room!",
    durationSecEst: 4.46,
  },
  VO_W3_HOST_LEAD_SWING_3: {
    cueId: 'VO_W3_HOST_LEAD_SWING_3',
    speaker: 'GRANT_BELLAMY',
    priority: 2,
    mp3Path: './assets/v10/vo/vo_w3_host_lead_swing_3.mp3',
    subtitle: "Look at those split-flaps spin\u2014you've surged into first place!",
    durationSecEst: 3.02,
  },
  VO_W3_HOST_LEAD_SWING_4: {
    cueId: 'VO_W3_HOST_LEAD_SWING_4',
    speaker: 'GRANT_BELLAMY',
    priority: 2,
    mp3Path: './assets/v10/vo/vo_w3_host_lead_swing_4.mp3',
    subtitle: "Whoa, trading punches at the top of the scoreboard!",
    durationSecEst: 2.7,
  },
  VO_W3_HOST_NECK_1: {
    cueId: 'VO_W3_HOST_NECK_1',
    speaker: 'GRANT_BELLAMY',
    priority: 1,
    mp3Path: './assets/v10/vo/vo_w3_host_neck_1.mp3',
    subtitle: "Folks, you couldn't slip a postcard between these two scores!",
    durationSecEst: 3.12,
  },
  VO_W3_HOST_NECK_2: {
    cueId: 'VO_W3_HOST_NECK_2',
    speaker: 'GRANT_BELLAMY',
    priority: 1,
    mp3Path: './assets/v10/vo/vo_w3_host_neck_2.mp3',
    subtitle: "Dead heat under the lights\u2014every single tile matters now!",
    durationSecEst: 2.79,
  },
  VO_W3_HOST_NECK_3: {
    cueId: 'VO_W3_HOST_NECK_3',
    speaker: 'GRANT_BELLAMY',
    priority: 1,
    mp3Path: './assets/v10/vo/vo_w3_host_neck_3.mp3',
    subtitle: "Neck and neck! This is prime-time television at its finest!",
    durationSecEst: 4.06,
  },
  VO_W3_RIV_DOTTY_INTRO: {
    cueId: 'VO_W3_RIV_DOTTY_INTRO',
    speaker: 'RIVAL_CHAMPION',
    priority: 2,
    mp3Path: './assets/v10/vo/vo_w3_riv_dotty_intro.mp3',
    subtitle: "Welcome to the bright lights, honey! Don't blink or I'll sweep the top row!",
    durationSecEst: 3.66,
  },
  VO_W3_RIV_DOTTY_CLAIM_1: {
    cueId: 'VO_W3_RIV_DOTTY_CLAIM_1',
    speaker: 'RIVAL_CHAMPION',
    priority: 1,
    mp3Path: './assets/v10/vo/vo_w3_riv_dotty_claim_1.mp3',
    subtitle: "Oh, I know this category backwards\u2014chalk those dollars on my side!",
    durationSecEst: 3.62,
  },
  VO_W3_RIV_DOTTY_CLAIM_2: {
    cueId: 'VO_W3_RIV_DOTTY_CLAIM_2',
    speaker: 'RIVAL_CHAMPION',
    priority: 1,
    mp3Path: './assets/v10/vo/vo_w3_riv_dotty_claim_2.mp3',
    subtitle: "Excuse me while I help myself to that lovely square!",
    durationSecEst: 2.74,
  },
  VO_W3_RIV_DOTTY_TRAILED: {
    cueId: 'VO_W3_RIV_DOTTY_TRAILED',
    speaker: 'RIVAL_CHAMPION',
    priority: 1,
    mp3Path: './assets/v10/vo/vo_w3_riv_dotty_trailed.mp3',
    subtitle: "My goodness, you've got quick reflexes\u2014now you've really woken me up!",
    durationSecEst: 3.56,
  },
  VO_W3_RIV_CARMEN_INTRO: {
    cueId: 'VO_W3_RIV_CARMEN_INTRO',
    speaker: 'RIVAL_CHAMPION',
    priority: 2,
    mp3Path: './assets/v10/vo/vo_w3_riv_carmen_intro.mp3',
    subtitle: "I didn't win this champion's podium by playing polite. Let's see what you've got.",
    durationSecEst: 4.43,
  },
  VO_W3_RIV_CARMEN_CLAIM_1: {
    cueId: 'VO_W3_RIV_CARMEN_CLAIM_1',
    speaker: 'RIVAL_CHAMPION',
    priority: 1,
    mp3Path: './assets/v10/vo/vo_w3_riv_carmen_claim_1.mp3',
    subtitle: "Leaving that tile open was generous. I'll cash it right in.",
    durationSecEst: 3.66,
  },
  VO_W3_RIV_CARMEN_CLAIM_2: {
    cueId: 'VO_W3_RIV_CARMEN_CLAIM_2',
    speaker: 'RIVAL_CHAMPION',
    priority: 1,
    mp3Path: './assets/v10/vo/vo_w3_riv_carmen_claim_2.mp3',
    subtitle: "Clean read, clean bank. Keep trying to keep pace.",
    durationSecEst: 3.6,
  },
  VO_W3_RIV_CARMEN_TRAILED: {
    cueId: 'VO_W3_RIV_CARMEN_TRAILED',
    speaker: 'RIVAL_CHAMPION',
    priority: 1,
    mp3Path: './assets/v10/vo/vo_w3_riv_carmen_trailed.mp3',
    subtitle: "Enjoy that slim lead while it lasts\u2014the heavy money is still on the board.",
    durationSecEst: 3.91,
  },
  VO_W3_RIV_CHET_INTRO: {
    cueId: 'VO_W3_RIV_CHET_INTRO',
    speaker: 'RIVAL_CHAMPION',
    priority: 2,
    mp3Path: './assets/v10/vo/vo_w3_riv_chet_intro.mp3',
    subtitle: "Hey there! Boys down at the bowling alley bet five bucks I hold this title tonight!",
    durationSecEst: 5.1,
  },
  VO_W3_RIV_CHET_CLAIM_1: {
    cueId: 'VO_W3_RIV_CHET_CLAIM_1',
    speaker: 'RIVAL_CHAMPION',
    priority: 1,
    mp3Path: './assets/v10/vo/vo_w3_riv_chet_claim_1.mp3',
    subtitle: "Boom, right in the pocket! Ring up that cash, Grant!",
    durationSecEst: 3.7,
  },
  VO_W3_RIV_CHET_CLAIM_2: {
    cueId: 'VO_W3_RIV_CHET_CLAIM_2',
    speaker: 'RIVAL_CHAMPION',
    priority: 1,
    mp3Path: './assets/v10/vo/vo_w3_riv_chet_claim_2.mp3',
    subtitle: "Lunch-pail trivia right there\u2014another strike on my tote!",
    durationSecEst: 3.63,
  },
  VO_W3_RIV_CHET_TRAILED: {
    cueId: 'VO_W3_RIV_CHET_TRAILED',
    speaker: 'RIVAL_CHAMPION',
    priority: 1,
    mp3Path: './assets/v10/vo/vo_w3_riv_chet_trailed.mp3',
    subtitle: "Whoa, nice shot! Guess I gotta roll a turkey to catch back up!",
    durationSecEst: 4.08,
  },
  VO_W3_RIV_PEGGY_INTRO: {
    cueId: 'VO_W3_RIV_PEGGY_INTRO',
    speaker: 'RIVAL_CHAMPION',
    priority: 2,
    mp3Path: './assets/v10/vo/vo_w3_riv_peggy_intro.mp3',
    subtitle: "Hiya! Everybody back home gathered round the color set\u2014let's give 'em a show!",
    durationSecEst: 4.79,
  },
  VO_W3_RIV_PEGGY_CLAIM_1: {
    cueId: 'VO_W3_RIV_PEGGY_CLAIM_1',
    speaker: 'RIVAL_CHAMPION',
    priority: 1,
    mp3Path: './assets/v10/vo/vo_w3_riv_peggy_claim_1.mp3',
    subtitle: "Ooh, I just read about that last week\u2014thank you kindly!",
    durationSecEst: 3.2,
  },
  VO_W3_RIV_PEGGY_CLAIM_2: {
    cueId: 'VO_W3_RIV_PEGGY_CLAIM_2',
    speaker: 'RIVAL_CHAMPION',
    priority: 1,
    mp3Path: './assets/v10/vo/vo_w3_riv_peggy_claim_2.mp3',
    subtitle: "Another bright square for my column! Don't count me out!",
    durationSecEst: 3.44,
  },
  VO_W3_RIV_PEGGY_TRAILED: {
    cueId: 'VO_W3_RIV_PEGGY_TRAILED',
    speaker: 'RIVAL_CHAMPION',
    priority: 1,
    mp3Path: './assets/v10/vo/vo_w3_riv_peggy_trailed.mp3',
    subtitle: "Golly, you're quick on that buzzer! Better step on the gas!",
    durationSecEst: 3.8,
  },
  VO_W3_RIV_TOBY_INTRO: {
    cueId: 'VO_W3_RIV_TOBY_INTRO',
    speaker: 'RIVAL_CHAMPION',
    priority: 2,
    mp3Path: './assets/v10/vo/vo_w3_riv_toby_intro.mp3',
    subtitle: "Every board has a mathematical rhythm. Let's see who reads it faster tonight.",
    durationSecEst: 4.69,
  },
  VO_W3_RIV_TOBY_CLAIM_1: {
    cueId: 'VO_W3_RIV_TOBY_CLAIM_1',
    speaker: 'RIVAL_CHAMPION',
    priority: 1,
    mp3Path: './assets/v10/vo/vo_w3_riv_toby_claim_1.mp3',
    subtitle: "Calculated and banked. That lane belongs to me.",
    durationSecEst: 3.42,
  },
  VO_W3_RIV_TOBY_CLAIM_2: {
    cueId: 'VO_W3_RIV_TOBY_CLAIM_2',
    speaker: 'RIVAL_CHAMPION',
    priority: 1,
    mp3Path: './assets/v10/vo/vo_w3_riv_toby_claim_2.mp3',
    subtitle: "Textbook deduction\u2014watch the scoreboard climb.",
    durationSecEst: 2.48,
  },
  VO_W3_RIV_TOBY_TRAILED: {
    cueId: 'VO_W3_RIV_TOBY_TRAILED',
    speaker: 'RIVAL_CHAMPION',
    priority: 1,
    mp3Path: './assets/v10/vo/vo_w3_riv_toby_trailed.mp3',
    subtitle: "Impressive surge! Time to recalibrate and press the upper rows.",
    durationSecEst: 4.1,
  },
  VO_W3_RIV_INEZ_INTRO: {
    cueId: 'VO_W3_RIV_INEZ_INTRO',
    speaker: 'RIVAL_CHAMPION',
    priority: 2,
    mp3Path: './assets/v10/vo/vo_w3_riv_inez_intro.mp3',
    subtitle: "I fact-check headlines for a living, darling. Nothing slips past this podium.",
    durationSecEst: 5.9,
  },
  VO_W3_RIV_INEZ_CLAIM_1: {
    cueId: 'VO_W3_RIV_INEZ_CLAIM_1',
    speaker: 'RIVAL_CHAMPION',
    priority: 1,
    mp3Path: './assets/v10/vo/vo_w3_riv_inez_claim_1.mp3',
    subtitle: "Put it in the morning edition\u2014that square is mine!",
    durationSecEst: 3.21,
  },
  VO_W3_RIV_INEZ_CLAIM_2: {
    cueId: 'VO_W3_RIV_INEZ_CLAIM_2',
    speaker: 'RIVAL_CHAMPION',
    priority: 1,
    mp3Path: './assets/v10/vo/vo_w3_riv_inez_claim_2.mp3',
    subtitle: "Too easy! You left my favorite column wide open.",
    durationSecEst: 4.1,
  },
  VO_W3_RIV_INEZ_TRAILED: {
    cueId: 'VO_W3_RIV_INEZ_TRAILED',
    speaker: 'RIVAL_CHAMPION',
    priority: 1,
    mp3Path: './assets/v10/vo/vo_w3_riv_inez_trailed.mp3',
    subtitle: "Well now, we've got a real story brewing\u2014my turn to answer back!",
    durationSecEst: 4.36,
  },
  VO_W3_RIV_KERR_INTRO: {
    cueId: 'VO_W3_RIV_KERR_INTRO',
    speaker: 'RIVAL_CHAMPION',
    priority: 2,
    mp3Path: './assets/v10/vo/vo_w3_riv_kerr_intro.mp3',
    subtitle: "Good evening. Shall we see how parlor intuition fares against proper scholarship?",
    durationSecEst: 5.15,
  },
  VO_W3_RIV_KERR_CLAIM_1: {
    cueId: 'VO_W3_RIV_KERR_CLAIM_1',
    speaker: 'RIVAL_CHAMPION',
    priority: 1,
    mp3Path: './assets/v10/vo/vo_w3_riv_kerr_claim_1.mp3',
    subtitle: "Elementary, really. Do add that to my side of the ledger.",
    durationSecEst: 3.94,
  },
  VO_W3_RIV_KERR_CLAIM_2: {
    cueId: 'VO_W3_RIV_KERR_CLAIM_2',
    speaker: 'RIVAL_CHAMPION',
    priority: 1,
    mp3Path: './assets/v10/vo/vo_w3_riv_kerr_claim_2.mp3',
    subtitle: "Splendid category. I'll gladly pocket those dollars.",
    durationSecEst: 3.78,
  },
  VO_W3_RIV_KERR_TRAILED: {
    cueId: 'VO_W3_RIV_KERR_TRAILED',
    speaker: 'RIVAL_CHAMPION',
    priority: 1,
    mp3Path: './assets/v10/vo/vo_w3_riv_kerr_trailed.mp3',
    subtitle: "A spirited move! Clearly I shan't hold anything in reserve.",
    durationSecEst: 4.12,
  },
  VO_W3_RIV_REX_INTRO: {
    cueId: 'VO_W3_RIV_REX_INTRO',
    speaker: 'RIVAL_CHAMPION',
    priority: 2,
    mp3Path: './assets/v10/vo/vo_w3_riv_rex_intro.mp3',
    subtitle: "Down in Dallas we don't nibble at small change\u2014we drill straight for the gusher!",
    durationSecEst: 4.45,
  },
  VO_W3_RIV_REX_CLAIM_1: {
    cueId: 'VO_W3_RIV_REX_CLAIM_1',
    speaker: 'RIVAL_CHAMPION',
    priority: 1,
    mp3Path: './assets/v10/vo/vo_w3_riv_rex_claim_1.mp3',
    subtitle: "Strike oil on the tote board! Stack them bills high!",
    durationSecEst: 3.54,
  },
  VO_W3_RIV_REX_CLAIM_2: {
    cueId: 'VO_W3_RIV_REX_CLAIM_2',
    speaker: 'RIVAL_CHAMPION',
    priority: 1,
    mp3Path: './assets/v10/vo/vo_w3_riv_rex_claim_2.mp3',
    subtitle: "Big hats, big stakes\u2014that square's coming home with me!",
    durationSecEst: 3.53,
  },
  VO_W3_RIV_REX_TRAILED: {
    cueId: 'VO_W3_RIV_REX_TRAILED',
    speaker: 'RIVAL_CHAMPION',
    priority: 1,
    mp3Path: './assets/v10/vo/vo_w3_riv_rex_trailed.mp3',
    subtitle: "Well rope my boots\u2014you pulled ahead! Time to double down!",
    durationSecEst: 4.14,
  },
  VO_W3_RIV_MILES_INTRO: {
    cueId: 'VO_W3_RIV_MILES_INTRO',
    speaker: 'RIVAL_CHAMPION',
    priority: 2,
    mp3Path: './assets/v10/vo/vo_w3_riv_miles_intro.mp3',
    subtitle: "Cool lights, swinging band, and ten turns of truth. Let's groove, challenger.",
    durationSecEst: 5.33,
  },
  VO_W3_RIV_MILES_CLAIM_1: {
    cueId: 'VO_W3_RIV_MILES_CLAIM_1',
    speaker: 'RIVAL_CHAMPION',
    priority: 1,
    mp3Path: './assets/v10/vo/vo_w3_riv_miles_claim_1.mp3',
    subtitle: "Smooth as velvet\u2014sliding that cash right into the pocket.",
    durationSecEst: 4.12,
  },
  VO_W3_RIV_MILES_CLAIM_2: {
    cueId: 'VO_W3_RIV_MILES_CLAIM_2',
    speaker: 'RIVAL_CHAMPION',
    priority: 1,
    mp3Path: './assets/v10/vo/vo_w3_riv_miles_claim_2.mp3',
    subtitle: "Right on the downbeat. I'll take that square.",
    durationSecEst: 2.3,
  },
  VO_W3_RIV_MILES_TRAILED: {
    cueId: 'VO_W3_RIV_MILES_TRAILED',
    speaker: 'RIVAL_CHAMPION',
    priority: 1,
    mp3Path: './assets/v10/vo/vo_w3_riv_miles_trailed.mp3',
    subtitle: "Nice riff, challenger\u2014now watch my solo on the back nine.",
    durationSecEst: 3.34,
  },
  VO_W3_RIV_MALE_INTRO: {
    cueId: 'VO_W3_RIV_MALE_INTRO',
    speaker: 'RIVAL_CHAMPION',
    priority: 2,
    mp3Path: './assets/v10/vo/vo_w3_riv_male_intro.mp3',
    subtitle: "Nobody takes this champion's lectern cheap\u2014hope you brought your fastball tonight!",
    durationSecEst: 4.2,
  },
  VO_W3_RIV_MALE_CLAIM_1: {
    cueId: 'VO_W3_RIV_MALE_CLAIM_1',
    speaker: 'RIVAL_CHAMPION',
    priority: 1,
    mp3Path: './assets/v10/vo/vo_w3_riv_male_claim_1.mp3',
    subtitle: "Right in my wheelhouse\u2014ring up those points!",
    durationSecEst: 2.69,
  },
  VO_W3_RIV_MALE_CLAIM_2: {
    cueId: 'VO_W3_RIV_MALE_CLAIM_2',
    speaker: 'RIVAL_CHAMPION',
    priority: 1,
    mp3Path: './assets/v10/vo/vo_w3_riv_male_claim_2.mp3',
    subtitle: "I'll snap up that tile before you get ideas!",
    durationSecEst: 2.49,
  },
  VO_W3_RIV_MALE_TRAILED: {
    cueId: 'VO_W3_RIV_MALE_TRAILED',
    speaker: 'RIVAL_CHAMPION',
    priority: 1,
    mp3Path: './assets/v10/vo/vo_w3_riv_male_trailed.mp3',
    subtitle: "Okay, you've got my attention\u2014no more playing safe!",
    durationSecEst: 3.27,
  },
  VO_W3_RIV_FEM_INTRO: {
    cueId: 'VO_W3_RIV_FEM_INTRO',
    speaker: 'RIVAL_CHAMPION',
    priority: 2,
    mp3Path: './assets/v10/vo/vo_w3_riv_fem_intro.mp3',
    subtitle: "The spotlights feel wonderful from the champion's desk\u2014let's see if you can take it!",
    durationSecEst: 4.24,
  },
  VO_W3_RIV_FEM_CLAIM_1: {
    cueId: 'VO_W3_RIV_FEM_CLAIM_1',
    speaker: 'RIVAL_CHAMPION',
    priority: 1,
    mp3Path: './assets/v10/vo/vo_w3_riv_fem_claim_1.mp3',
    subtitle: "Spotted that answer a mile away\u2014chalk it up!",
    durationSecEst: 2.44,
  },
  VO_W3_RIV_FEM_CLAIM_2: {
    cueId: 'VO_W3_RIV_FEM_CLAIM_2',
    speaker: 'RIVAL_CHAMPION',
    priority: 1,
    mp3Path: './assets/v10/vo/vo_w3_riv_fem_claim_2.mp3',
    subtitle: "Smart pick on the board\u2014keeping the pressure right on you!",
    durationSecEst: 2.89,
  },
  VO_W3_RIV_FEM_TRAILED: {
    cueId: 'VO_W3_RIV_FEM_TRAILED',
    speaker: 'RIVAL_CHAMPION',
    priority: 1,
    mp3Path: './assets/v10/vo/vo_w3_riv_fem_trailed.mp3',
    subtitle: "Sharp play! Guess it's time I aim for the top shelf!",
    durationSecEst: 3.88,
  },
  // --- Wave 4 & Wave 5 Studio 6A Ribbon-Mastered Expansion (+64 Cues = 277 Total!) ---
  VO_W4_CURTAIN_GRAND_1: { cueId: 'VO_W4_CURTAIN_GRAND_1', speaker: 'BOOTH_ANNOUNCER', priority: 2, mp3Path: './assets/v10/vo/vo_w4_curtain_grand_1.mp3', subtitle: "Behind the velvet curtain, a brand-new Living Color Grand Showcase Prize!", durationSecEst: 4.8 },
  VO_W4_CURTAIN_GRAND_2: { cueId: 'VO_W4_CURTAIN_GRAND_2', speaker: 'BOOTH_ANNOUNCER', priority: 2, mp3Path: './assets/v10/vo/vo_w4_curtain_grand_2.mp3', subtitle: "Jackpot in the Showroom! Roll out the spotlight, it's a luxury grand prize!", durationSecEst: 5.1 },
  VO_W4_CURTAIN_GRAND_3: { cueId: 'VO_W4_CURTAIN_GRAND_3', speaker: 'GRANT_BELLAMY', priority: 2, mp3Path: './assets/v10/vo/vo_w4_curtain_grand_3.mp3', subtitle: "Look at the shine on that beauty! Straight from Studio 6A to your Winner's Den!", durationSecEst: 4.9 },
  VO_W4_CURTAIN_MID_1: { cueId: 'VO_W4_CURTAIN_MID_1', speaker: 'GRANT_BELLAMY', priority: 2, mp3Path: './assets/v10/vo/vo_w4_curtain_mid_1.mp3', subtitle: "Swanky pick! That mid-century treasure is heading straight to your lounge!", durationSecEst: 4.5 },
  VO_W4_CURTAIN_MID_2: { cueId: 'VO_W4_CURTAIN_MID_2', speaker: 'BOOTH_ANNOUNCER', priority: 2, mp3Path: './assets/v10/vo/vo_w4_curtain_mid_2.mp3', subtitle: "A handsome studio prize behind the drapes! Chalk another gem into your vault!", durationSecEst: 4.9 },
  VO_W4_CURTAIN_ZONK_1: { cueId: 'VO_W4_CURTAIN_ZONK_1', speaker: 'BOOTH_ANNOUNCER', priority: 2, mp3Path: './assets/v10/vo/vo_w4_curtain_zonk_1.mp3', subtitle: "Uh oh! Cue the sad trombone, you just traded for a genuine Studio 6A Zonk!", durationSecEst: 5.4 },
  VO_W4_CURTAIN_ZONK_2: { cueId: 'VO_W4_CURTAIN_ZONK_2', speaker: 'GRANT_BELLAMY', priority: 2, mp3Path: './assets/v10/vo/vo_w4_curtain_zonk_2.mp3', subtitle: "Oh, my stars! Our prop department really outdid themselves with that ridiculous comedy Zonk!", durationSecEst: 5.3 },
  VO_W4_CURTAIN_ZONK_3: { cueId: 'VO_W4_CURTAIN_ZONK_3', speaker: 'GRANT_BELLAMY', priority: 2, mp3Path: './assets/v10/vo/vo_w4_curtain_zonk_3.mp3', subtitle: "Every comedy Zonk gets a place of honor in your museum!", durationSecEst: 4.2 },
  VO_W4_CURTAIN_ZONK_4: { cueId: 'VO_W4_CURTAIN_ZONK_4', speaker: 'BOOTH_ANNOUNCER', priority: 2, mp3Path: './assets/v10/vo/vo_w4_curtain_zonk_4.mp3', subtitle: "Busted behind the velvet! It's a certified prime-time gag prize!", durationSecEst: 4.5 },
  VO_W4_CURTAIN_ZONK_5: { cueId: 'VO_W4_CURTAIN_ZONK_5', speaker: 'GRANT_BELLAMY', priority: 2, mp3Path: './assets/v10/vo/vo_w4_curtain_zonk_5.mp3', subtitle: "Try keeping a straight face, folks—you just won the goofiest prop in 30 Rock!", durationSecEst: 4.2 },
  VO_W4_COUCH_PASS_1: { cueId: 'VO_W4_COUCH_PASS_1', speaker: 'GRANT_BELLAMY', priority: 2, mp3Path: './assets/v10/vo/vo_w4_couch_pass_1.mp3', subtitle: "Hand the screen across the couch! Next player, step right up to the microphone!", durationSecEst: 4.6 },
  VO_W4_COUCH_PASS_2: { cueId: 'VO_W4_COUCH_PASS_2', speaker: 'GRANT_BELLAMY', priority: 2, mp3Path: './assets/v10/vo/vo_w4_couch_pass_2.mp3', subtitle: "Pass the controls! No peeking at your rival's strategy on the sofa!", durationSecEst: 4.5 },
  VO_W4_COUCH_PASS_3: { cueId: 'VO_W4_COUCH_PASS_3', speaker: 'BOOTH_ANNOUNCER', priority: 2, mp3Path: './assets/v10/vo/vo_w4_couch_pass_3.mp3', subtitle: "Switching podiums in the living room! Next contestant, take the buzzer!", durationSecEst: 4.6 },
  VO_W4_COUCH_PASS_4: { cueId: 'VO_W4_COUCH_PASS_4', speaker: 'GRANT_BELLAMY', priority: 2, mp3Path: './assets/v10/vo/vo_w4_couch_pass_4.mp3', subtitle: "Back across the coffee table! Your spotlight is live on the tote board!", durationSecEst: 4.3 },
  VO_W4_COUCH_LEAD_1: { cueId: 'VO_W4_COUCH_LEAD_1', speaker: 'GRANT_BELLAMY', priority: 2, mp3Path: './assets/v10/vo/vo_w4_couch_lead_1.mp3', subtitle: "Ooh, bragging rights just flipped on the living-room sofa!", durationSecEst: 3.4 },
  VO_W4_COUCH_LEAD_2: { cueId: 'VO_W4_COUCH_LEAD_2', speaker: 'BOOTH_ANNOUNCER', priority: 2, mp3Path: './assets/v10/vo/vo_w4_couch_lead_2.mp3', subtitle: "Couch Showdown upset! Somebody on that sofa better sit up straight!", durationSecEst: 4.5 },
  VO_W4_COUCH_WIN_1: { cueId: 'VO_W4_COUCH_WIN_1', speaker: 'BOOTH_ANNOUNCER', priority: 3, mp3Path: './assets/v10/vo/vo_w4_couch_win_1.mp3', subtitle: "Crown the champion of the living room! What a two-player broadcast battle!", durationSecEst: 4.5 },
  VO_W4_COUCH_WIN_2: { cueId: 'VO_W4_COUCH_WIN_2', speaker: 'GRANT_BELLAMY', priority: 3, mp3Path: './assets/v10/vo/vo_w4_couch_win_2.mp3', subtitle: "Game, set, and bragging rights! Take a bow right there by the television!", durationSecEst: 4.5 },
  VO_W4_DAILY_WIN_1: { cueId: 'VO_W4_DAILY_WIN_1', speaker: 'BOOTH_ANNOUNCER', priority: 2, mp3Path: './assets/v10/vo/vo_w4_daily_win_1.mp3', subtitle: "Victory on Today's Worldwide Daily Broadcast! Another flame on your streak!", durationSecEst: 4.9 },
  VO_W4_DAILY_WIN_2: { cueId: 'VO_W4_DAILY_WIN_2', speaker: 'GRANT_BELLAMY', priority: 2, mp3Path: './assets/v10/vo/vo_w4_daily_win_2.mp3', subtitle: "You conquered today's global board! Share that retro scorecard coast to coast!", durationSecEst: 4.7 },
  VO_W4_DAILY_WIN_3: { cueId: 'VO_W4_DAILY_WIN_3', speaker: 'BOOTH_ANNOUNCER', priority: 2, mp3Path: './assets/v10/vo/vo_w4_daily_win_3.mp3', subtitle: "Certified winner on the Daily 1966 Telecast! See you tomorrow night at eight!", durationSecEst: 5.4 },
  VO_W4_DAILY_STREAK_1: { cueId: 'VO_W4_DAILY_STREAK_1', speaker: 'GRANT_BELLAMY', priority: 2, mp3Path: './assets/v10/vo/vo_w4_daily_streak_1.mp3', subtitle: "Your Daily Broadcast streak keeps burning! Coast-to-coast brilliance!", durationSecEst: 4.2 },
  VO_W4_DAILY_STREAK_2: { cueId: 'VO_W4_DAILY_STREAK_2', speaker: 'BOOTH_ANNOUNCER', priority: 2, mp3Path: './assets/v10/vo/vo_w4_daily_streak_2.mp3', subtitle: "Multi-day heater on the Global Broadcast! Fifty million viewers salute you!", durationSecEst: 4.8 },
  VO_W4_DAILY_CLOSE_1: { cueId: 'VO_W4_DAILY_CLOSE_1', speaker: 'GRANT_BELLAMY', priority: 2, mp3Path: './assets/v10/vo/vo_w4_daily_close_1.mp3', subtitle: "Tough global board today! Tune in tomorrow for a fresh Studio 6A telecast!", durationSecEst: 4.7 },
  VO_W4_FINAL_TURN_1: { cueId: 'VO_W4_FINAL_TURN_1', speaker: 'BOOTH_ANNOUNCER', priority: 2, mp3Path: './assets/v10/vo/vo_w4_final_turn_1.mp3', subtitle: "Final turn on the Tote Board! Everything rides on this last pick!", durationSecEst: 4.3 },
  VO_W4_FINAL_TURN_2: { cueId: 'VO_W4_FINAL_TURN_2', speaker: 'GRANT_BELLAMY', priority: 2, mp3Path: './assets/v10/vo/vo_w4_final_turn_2.mp3', subtitle: "Last turn of the act, folks—every single broadcast dollar is on the line!", durationSecEst: 3.9 },
  VO_W4_FINAL_TURN_3: { cueId: 'VO_W4_FINAL_TURN_3', speaker: 'GRANT_BELLAMY', priority: 2, mp3Path: './assets/v10/vo/vo_w4_final_turn_3.mp3', subtitle: "Down to the wire on the final square! Make this pick count!", durationSecEst: 3.9 },
  VO_W4_COMEBACK_CLUTCH_1: { cueId: 'VO_W4_COMEBACK_CLUTCH_1', speaker: 'BOOTH_ANNOUNCER', priority: 2, mp3Path: './assets/v10/vo/vo_w4_comeback_clutch_1.mp3', subtitle: "From behind on the Tote Board—what a fearless prime-time rally!", durationSecEst: 3.6 },
  VO_W4_COMEBACK_CLUTCH_2: { cueId: 'VO_W4_COMEBACK_CLUTCH_2', speaker: 'GRANT_BELLAMY', priority: 2, mp3Path: './assets/v10/vo/vo_w4_comeback_clutch_2.mp3', subtitle: "Down, but never out! You just snatched the lead right out of the fire!", durationSecEst: 4.4 },
  VO_W4_COMEBACK_CLUTCH_3: { cueId: 'VO_W4_COMEBACK_CLUTCH_3', speaker: 'GRANT_BELLAMY', priority: 2, mp3Path: './assets/v10/vo/vo_w4_comeback_clutch_3.mp3', subtitle: "Listen to this studio roar! That clutch answer turned the whole game upside down!", durationSecEst: 4.7 },
  VO_W4_COMEBACK_CLUTCH_4: { cueId: 'VO_W4_COMEBACK_CLUTCH_4', speaker: 'BOOTH_ANNOUNCER', priority: 2, mp3Path: './assets/v10/vo/vo_w4_comeback_clutch_4.mp3', subtitle: "Momentum swing in Studio 6A! The challenger refuses to fold!", durationSecEst: 4.8 },
  VO_W4_ACT2_MAMBO_OPEN: { cueId: 'VO_W4_ACT2_MAMBO_OPEN', speaker: 'GRANT_BELLAMY', priority: 3, mp3Path: './assets/v10/vo/vo_w4_act2_mambo_open.mp3', subtitle: "Double Dollars are live on the board! Strike up the brass mambo and play bold!", durationSecEst: 4.6 },
  VO_W5_HOST_MARGIN_WIDE_1: { cueId: 'VO_W5_HOST_MARGIN_WIDE_1', speaker: 'GRANT_BELLAMY', priority: 1, mp3Path: './assets/v10/vo/vo_w5_host_margin_wide_1.mp3', subtitle: "Look at that cushion on the split-flap board—you're running away with the studio bank!", durationSecEst: 4.9 },
  VO_W5_HOST_MARGIN_WIDE_2: { cueId: 'VO_W5_HOST_MARGIN_WIDE_2', speaker: 'GRANT_BELLAMY', priority: 1, mp3Path: './assets/v10/vo/vo_w5_host_margin_wide_2.mp3', subtitle: "Commanding lead in Living Color! Our reigning champion is sweating under the spotlights!", durationSecEst: 6.1 },
  VO_W5_HOST_MARGIN_TRAIL_1: { cueId: 'VO_W5_HOST_MARGIN_TRAIL_1', speaker: 'GRANT_BELLAMY', priority: 1, mp3Path: './assets/v10/vo/vo_w5_host_margin_trail_1.mp3', subtitle: "Plenty of big-dollar squares left on that tote board—one hot streak flips this whole show!", durationSecEst: 5.3 },
  VO_W5_HOST_NEARMISS_1: { cueId: 'VO_W5_HOST_NEARMISS_1', speaker: 'GRANT_BELLAMY', priority: 1, mp3Path: './assets/v10/vo/vo_w5_host_nearmiss_1.mp3', subtitle: "Ooh, right on the tip of your tongue! Shake it off, the next square has your name on it!", durationSecEst: 6.0 },
  VO_W5_HOST_NEARMISS_2: { cueId: 'VO_W5_HOST_NEARMISS_2', speaker: 'GRANT_BELLAMY', priority: 1, mp3Path: './assets/v10/vo/vo_w5_host_nearmiss_2.mp3', subtitle: "Missed it by a whisker! Even our sharpest champions stumble on a curveball like that!", durationSecEst: 6.0 },
  VO_W5_HOST_WITTY_WRONG_1: { cueId: 'VO_W5_HOST_WITTY_WRONG_1', speaker: 'GRANT_BELLAMY', priority: 1, mp3Path: './assets/v10/vo/vo_w5_host_witty_wrong_1.mp3', subtitle: "Bold guess, wrong century! Our writers tucked a sneaky decoy right in front of you!", durationSecEst: 6.1 },
  VO_W5_HOST_WITTY_WRONG_2: { cueId: 'VO_W5_HOST_WITTY_WRONG_2', speaker: 'GRANT_BELLAMY', priority: 1, mp3Path: './assets/v10/vo/vo_w5_host_witty_wrong_2.mp3', subtitle: "Ah, the decoy claims another victim! Half the folks at home picked that one too!", durationSecEst: 6.4 },
  VO_W5_HOST_WITTY_WRONG_3: { cueId: 'VO_W5_HOST_WITTY_WRONG_3', speaker: 'GRANT_BELLAMY', priority: 1, mp3Path: './assets/v10/vo/vo_w5_host_witty_wrong_3.mp3', subtitle: "Close, but no brass ring! Keep your chin up and eyes on the big money!", durationSecEst: 5.3 },
  VO_W5_HOST_STREAK_HYPE_1: { cueId: 'VO_W5_HOST_STREAK_HYPE_1', speaker: 'GRANT_BELLAMY', priority: 2, mp3Path: './assets/v10/vo/vo_w5_host_streak_hype_1.mp3', subtitle: "Three in a row—the Tote Board is practically smoking! Who stops this challenger?!", durationSecEst: 4.8 },
  VO_W5_HOST_STREAK_HYPE_2: { cueId: 'VO_W5_HOST_STREAK_HYPE_2', speaker: 'GRANT_BELLAMY', priority: 2, mp3Path: './assets/v10/vo/vo_w5_host_streak_hype_2.mp3', subtitle: "Unstoppable rhythm on the buzzer! Every bulb in Studio 6A is chasing gold!", durationSecEst: 5.1 },
  VO_W5_HOST_STREAK_HYPE_3: { cueId: 'VO_W5_HOST_STREAK_HYPE_3', speaker: 'GRANT_BELLAMY', priority: 2, mp3Path: './assets/v10/vo/vo_w5_host_streak_hype_3.mp3', subtitle: "Red-hot streak under the cameras! Bandleader, keep those brass horns warm!", durationSecEst: 4.9 },
  VO_W5_HOST_VAULT_DRAMA_1: { cueId: 'VO_W5_HOST_VAULT_DRAMA_1', speaker: 'GRANT_BELLAMY', priority: 2, mp3Path: './assets/v10/vo/vo_w5_host_vault_drama_1.mp3', subtitle: "You cracked the steel tumblers! Big Vault dollars are wide open on the board!", durationSecEst: 4.9 },
  VO_W5_HOST_BARGAIN_TEASE_1: { cueId: 'VO_W5_HOST_BARGAIN_TEASE_1', speaker: 'GRANT_BELLAMY', priority: 2, mp3Path: './assets/v10/vo/vo_w5_host_bargain_tease_1.mp3', subtitle: "Temptation time at the Bargain Desk—trade live cash for permanent power, or guard your lead?", durationSecEst: 5.8 },
  VO_W5_HOST_CAT_FLAVOR_1: { cueId: 'VO_W5_HOST_CAT_FLAVOR_1', speaker: 'GRANT_BELLAMY', priority: 1, mp3Path: './assets/v10/vo/vo_w5_host_cat_flavor_1.mp3', subtitle: "Crowd-pleaser category on the monitor—let's see how fast you lock it in!", durationSecEst: 4.6 },
  VO_W5_HOST_CAT_FLAVOR_2: { cueId: 'VO_W5_HOST_CAT_FLAVOR_2', speaker: 'GRANT_BELLAMY', priority: 1, mp3Path: './assets/v10/vo/vo_w5_host_cat_flavor_2.mp3', subtitle: "A studio favorite right off the wire—read that bottom ribbon carefully!", durationSecEst: 4.6 },
  VO_W5_RIV_CARMEN_RESPECT: { cueId: 'VO_W5_RIV_CARMEN_RESPECT', speaker: 'RIVAL_CHAMPION', priority: 2, mp3Path: './assets/v10/vo/vo_w5_riv_carmen_respect.mp3', subtitle: "Alright, that streak was surgical. You actually came prepared tonight.", durationSecEst: 4.4 },
  VO_W5_RIV_CARMEN_STEAL: { cueId: 'VO_W5_RIV_CARMEN_STEAL', speaker: 'RIVAL_CHAMPION', priority: 1, mp3Path: './assets/v10/vo/vo_w5_riv_carmen_steal.mp3', subtitle: "Lead's back on my side of the stage, right where it belongs.", durationSecEst: 3.8 },
  VO_W5_RIV_TOBY_RESPECT: { cueId: 'VO_W5_RIV_TOBY_RESPECT', speaker: 'RIVAL_CHAMPION', priority: 2, mp3Path: './assets/v10/vo/vo_w5_riv_toby_respect.mp3', subtitle: "Clean streak! Your board geometry is sharper than I projected.", durationSecEst: 4.3 },
  VO_W5_RIV_TOBY_NERVOUS: { cueId: 'VO_W5_RIV_TOBY_NERVOUS', speaker: 'RIVAL_CHAMPION', priority: 1, mp3Path: './assets/v10/vo/vo_w5_riv_toby_nervous.mp3', subtitle: "Wait, how did you pull that far ahead? I need a Vault square fast!", durationSecEst: 4.5 },
  VO_W5_RIV_INEZ_RESPECT: { cueId: 'VO_W5_RIV_INEZ_RESPECT', speaker: 'RIVAL_CHAMPION', priority: 2, mp3Path: './assets/v10/vo/vo_w5_riv_inez_respect.mp3', subtitle: "Well, stop the presses, darling—that hot streak deserves front-page ink!", durationSecEst: 4.8 },
  VO_W5_RIV_INEZ_STEAL: { cueId: 'VO_W5_RIV_INEZ_STEAL', speaker: 'RIVAL_CHAMPION', priority: 1, mp3Path: './assets/v10/vo/vo_w5_riv_inez_steal.mp3', subtitle: "Pardon me while I reclaim first place on the evening edition!", durationSecEst: 4.1 },
  VO_W5_RIV_KERR_RESPECT: { cueId: 'VO_W5_RIV_KERR_RESPECT', speaker: 'RIVAL_CHAMPION', priority: 2, mp3Path: './assets/v10/vo/vo_w5_riv_kerr_respect.mp3', subtitle: "Bravo, challenger! Even Oxford would tip its cap to a run like that.", durationSecEst: 4.8 },
  VO_W5_RIV_KERR_NERVOUS: { cueId: 'VO_W5_RIV_KERR_NERVOUS', speaker: 'RIVAL_CHAMPION', priority: 1, mp3Path: './assets/v10/vo/vo_w5_riv_kerr_nervous.mp3', subtitle: "Good heavens, my lead is evaporating under these studio lamps!", durationSecEst: 4.4 },
  VO_W5_RIV_REX_RESPECT: { cueId: 'VO_W5_RIV_REX_RESPECT', speaker: 'RIVAL_CHAMPION', priority: 2, mp3Path: './assets/v10/vo/vo_w5_riv_rex_respect.mp3', subtitle: "Hot diggity, partner—you're hitting gusher after gusher on that board!", durationSecEst: 4.6 },
  VO_W5_RIV_MILES_RESPECT: { cueId: 'VO_W5_RIV_MILES_RESPECT', speaker: 'RIVAL_CHAMPION', priority: 2, mp3Path: './assets/v10/vo/vo_w5_riv_miles_respect.mp3', subtitle: "Man, you're swinging right in the pocket tonight—pure jazz on that buzzer.", durationSecEst: 4.8 },
  VO_W5_RIV_DOTTY_NERVOUS: { cueId: 'VO_W5_RIV_DOTTY_NERVOUS', speaker: 'RIVAL_CHAMPION', priority: 1, mp3Path: './assets/v10/vo/vo_w5_riv_dotty_nervous.mp3', subtitle: "Oh, gracious, look at your score climb! Save a few squares for me, sugar!", durationSecEst: 5.0 },
  VO_W5_RIV_CHET_STEAL: { cueId: 'VO_W5_RIV_CHET_STEAL', speaker: 'RIVAL_CHAMPION', priority: 1, mp3Path: './assets/v10/vo/vo_w5_riv_chet_steal.mp3', subtitle: "Back on top of the league sheet! Nobody rolls past Chet without a fight!", durationSecEst: 4.5 },
  VO_W5_ROZ_RATINGS_1: { cueId: 'VO_W5_ROZ_RATINGS_1', speaker: 'ROZ_KORMAN', priority: 2, mp3Path: './assets/v10/vo/vo_w5_roz_ratings_1.mp3', subtitle: "Hold the phones upstairs—overnight Arbitron meters just jumped six points on that streak!", durationSecEst: 5.2 },
  VO_W5_ROZ_RATINGS_2: { cueId: 'VO_W5_ROZ_RATINGS_2', speaker: 'ROZ_KORMAN', priority: 2, mp3Path: './assets/v10/vo/vo_w5_roz_ratings_2.mp3', subtitle: "Keep playing fearless, kid—our sponsors love fireworks on the Tote Board!", durationSecEst: 4.6 },
  VO_W5_ROZ_BARGAIN_1: { cueId: 'VO_W5_ROZ_BARGAIN_1', speaker: 'ROZ_KORMAN', priority: 2, mp3Path: './assets/v10/vo/vo_w5_roz_bargain_1.mp3', subtitle: "Take a good look at the prop desk, sweetheart—smart perks win championships!", durationSecEst: 4.8 },
  VO_W5_ANN_BANDSTAND_1: { cueId: 'VO_W5_ANN_BANDSTAND_1', speaker: 'BOOTH_ANNOUNCER', priority: 2, mp3Path: './assets/v10/vo/vo_w5_ann_bandstand_1.mp3', subtitle: "Live from the Studio 6A Bandstand—twenty prime-time charts in Living Color!", durationSecEst: 4.7 },
  VO_W5_ANN_STREAK_OVATION: { cueId: 'VO_W5_ANN_STREAK_OVATION', speaker: 'BOOTH_ANNOUNCER', priority: 2, mp3Path: './assets/v10/vo/vo_w5_ann_streak_ovation.mp3', subtitle: "Listen to that Studio 6A ovation! Another blazing streak on the Tote Board!", durationSecEst: 4.8 },
};

export const STUDIO_VOICE_POOLS_V8: Readonly<Record<StudioVoicePoolIdV8, readonly StudioVoiceCueIdV8[]>> = {
  POOL_TV_INTRO: ['VO_TV_INTRO_1', 'VO_TV_INTRO_2', 'VO_TV_INTRO_3', 'VO_TV_INTRO_4'],
  POOL_COLD_OPEN: ['VO_COLD_OPEN_WELCOME', 'VO_SHOW_CURTAIN_RAISER', 'VO_COLD_OPEN_ALT_1', 'VO_COLD_OPEN_ALT_2', 'VO_COLD_OPEN_ALT_3'],
  POOL_ACT2_BUMPER: ['VO_ACT2_DOUBLE_STAKES', 'VO_W4_ACT2_MAMBO_OPEN'],
  POOL_ACT3_WAGER: ['VO_ACT3_FINAL_WAGER_INTRO', 'VO_FINAL_WAGER_LOCKED'],
  POOL_HOST_RIGHT: [
    'VO_HOST_RIGHT_1', 'VO_HOST_RIGHT_2', 'VO_HOST_RIGHT_3', 'VO_HOST_RIGHT_4',
    'VO_HOST_RIGHT_5', 'VO_HOST_RIGHT_6', 'VO_HOST_RIGHT_7', 'VO_HOST_RIGHT_8',
    'VO_HOST_RIGHT_9', 'VO_HOST_RIGHT_10', 'VO_HOST_RIGHT_11', 'VO_HOST_RIGHT_12',
    'VO_W5_HOST_MARGIN_WIDE_1', 'VO_W5_HOST_MARGIN_WIDE_2',
  ],
  POOL_HOST_WRONG: [
    'VO_HOST_WRONG_1', 'VO_HOST_WRONG_2', 'VO_HOST_WRONG_3', 'VO_HOST_WRONG_4',
    'VO_HOST_WRONG_5', 'VO_HOST_WRONG_6', 'VO_HOST_WRONG_7', 'VO_HOST_WRONG_8',
    'VO_HOST_WRONG_9', 'VO_HOST_WRONG_10',
    'VO_W5_HOST_NEARMISS_1', 'VO_W5_HOST_NEARMISS_2',
    'VO_W5_HOST_WITTY_WRONG_1', 'VO_W5_HOST_WITTY_WRONG_2', 'VO_W5_HOST_WITTY_WRONG_3',
    'VO_W5_HOST_MARGIN_TRAIL_1',
  ],
  POOL_QUICK_DRAW: ['VO_QUICK_DRAW_1', 'VO_QUICK_DRAW_2'],
  POOL_STREAK_HOT: [
    'VO_STREAK_3_HOT', 'VO_STREAK_5_UNSTOPPABLE', 'VO_STREAK_HOT_ALT_1', 'VO_STREAK_HOT_ALT_2', 'VO_STREAK_HOT_ALT_3',
    'VO_W3_HOST_LEAD_SWING_3', 'VO_W5_HOST_STREAK_HYPE_1', 'VO_W5_HOST_STREAK_HYPE_2', 'VO_W5_HOST_STREAK_HYPE_3',
    'VO_W5_ANN_STREAK_OVATION', 'VO_W5_ROZ_RATINGS_1',
  ],
  POOL_COMEBACK: [
    'VO_COMEBACK_SURGE_1', 'VO_COMEBACK_SURGE_2', 'VO_W3_HOST_LEAD_SWING_1', 'VO_W3_HOST_LEAD_SWING_2',
    'VO_W4_COMEBACK_CLUTCH_1', 'VO_W4_COMEBACK_CLUTCH_2', 'VO_W4_COMEBACK_CLUTCH_3', 'VO_W4_COMEBACK_CLUTCH_4',
  ],
  POOL_LIFELINE_5050: ['VO_LIFELINE_5050_1', 'VO_LIFELINE_5050_2', 'VO_LIFELINE_5050_3'],
  POOL_LIFELINE_POLL: ['VO_LIFELINE_POLL_1', 'VO_LIFELINE_POLL_2', 'VO_LIFELINE_POLL_3'],
  POOL_LIFELINE_SWAP: ['VO_LIFELINE_SWAP_1', 'VO_LIFELINE_SWAP_2', 'VO_LIFELINE_SWAP_3'],
  POOL_SECRET_SQUARE: ['VO_TWIST_SECRET_SQUARE', 'VO_SECRET_SQUARE_ALT_1', 'VO_SECRET_SQUARE_ALT_2'],
  POOL_GOLD_VAULT: ['VO_TWIST_GOLD_VAULT_OPEN', 'VO_GOLD_VAULT_ALT_1', 'VO_GOLD_VAULT_ALT_2', 'VO_W5_HOST_VAULT_DRAMA_1'],
  POOL_BIG_WHEEL: ['VO_TWIST_BIG_WHEEL_SPIN', 'VO_BIG_WHEEL_ALT_1', 'VO_BIG_WHEEL_ALT_2'],
  POOL_LIGHT_BOARD: ['VO_TWIST_LIGHT_BOARD_OPEN', 'VO_TWIST_LIGHT_BOARD_PASS'],
  POOL_MYSTERY_CURTAIN: ['VO_TWIST_MYSTERY_CURTAIN', 'VO_MYSTERY_CURTAIN_ALT_1', 'VO_MYSTERY_CURTAIN_ALT_2'],
  POOL_SHOWCASE_INTRO: ['VO_SHOWCASE_SPOTLIGHT_1', 'VO_SHOWCASE_SPOTLIGHT_2', 'VO_SHOWCASE_SPOTLIGHT_3'],
  POOL_BARGAIN_OPEN: ['VO_BARGAIN_ROLLOUT', 'VO_BARGAIN_ROLLOUT_ALT_1', 'VO_W5_HOST_BARGAIN_TEASE_1', 'VO_W5_ROZ_BARGAIN_1'],
  POOL_BARGAIN_SOLD: ['VO_BARGAIN_SOLD', 'VO_BARGAIN_SOLD_ALT_1'],
  POOL_BARGAIN_NOSALE: ['VO_BARGAIN_NO_SALE'],
  POOL_MYTH_KLAXON: ['VO_MYTH_KLAXON_1', 'VO_MYTH_KLAXON_2', 'VO_MYTH_KLAXON_3'],
  POOL_REBOUND_SCOOP: ['VO_REBOUND_POT_SCOOP', 'VO_REBOUND_SCOOP_ALT_1'],
  POOL_RIVAL_STUMBLED: ['VO_RIVAL_STUMBLED_1', 'VO_RIVAL_STUMBLED_2', 'VO_RIVAL_STUMBLED_3'],
  POOL_BOOTH_BUSTED: ['VO_BOOTH_FEED_INTERCEPTED', 'VO_BOOTH_BUSTED_ALT_1', 'VO_BOOTH_BUSTED_ALT_2'],
  POOL_COUCH_PASS: [
    'VO_COUCH_PASS_TURN_1',
    'VO_COUCH_PASS_TURN_2',
    'VO_W4_COUCH_PASS_1',
    'VO_W4_COUCH_PASS_2',
    'VO_W4_COUCH_PASS_3',
    'VO_W4_COUCH_PASS_4',
    'VO_W4_COUCH_LEAD_1',
    'VO_W4_COUCH_LEAD_2',
  ],
  POOL_CREDITS_SIGNOFF: ['VO_CREDITS_SIGNOFF_1', 'VO_CREDITS_SIGNOFF_2', 'VO_CREDITS_SIGNOFF_3', 'VO_CREDITS_SIGNOFF_4'],
  POOL_GREMLIN_GLEE: ['VO_GREMLIN_TAUNT_1', 'VO_GREMLIN_TAUNT_2', 'VO_GREMLIN_TAUNT_3', 'VO_GREMLIN_TAUNT_4'],
  POOL_HUB_WELCOME: ['VO_W3_ANN_HUB_1', 'VO_W3_ANN_HUB_2'],
  POOL_SHOWROOM_OPEN: ['VO_W3_ANN_SHOWROOM_1', 'VO_W3_ANN_SHOWROOM_2'],
  POOL_SWEEPS_OPEN: ['VO_W3_ANN_SWEEPS_1', 'VO_W3_ANN_SWEEPS_2'],
  POOL_QUICK_OPEN: ['VO_W3_ANN_QUICK_1', 'VO_W3_ANN_QUICK_2'],
  POOL_BLITZ_OPEN: ['VO_W3_ANN_BLITZ_1', 'VO_W3_ANN_BLITZ_2'],
  POOL_ROZ_TRUNK: ['VO_W3_ROZ_TRUNK_1', 'VO_W3_ROZ_TRUNK_2', 'VO_W3_VERA_AUDIT_1', 'VO_W5_ROZ_RATINGS_2'],
  POOL_HOST_CAT_SCI: ['VO_W3_HOST_CAT_SCI_1', 'VO_W3_HOST_CAT_SCI_2', 'VO_W3_HOST_CAT_SCI_3'],
  POOL_HOST_CAT_POP: ['VO_W3_HOST_CAT_POP_1', 'VO_W3_HOST_CAT_POP_2', 'VO_W3_HOST_CAT_POP_3'],
  POOL_HOST_CAT_LIT: ['VO_W3_HOST_CAT_LIT_1', 'VO_W3_HOST_CAT_LIT_2', 'VO_W3_HOST_CAT_LIT_3'],
  POOL_HOST_CAT_HIST: ['VO_W3_HOST_CAT_HIST_1', 'VO_W3_HOST_CAT_HIST_2', 'VO_W3_HOST_CAT_HIST_3'],
  POOL_HOST_CAT_WORLD: ['VO_W3_HOST_CAT_WORLD_1', 'VO_W3_HOST_CAT_WORLD_2', 'VO_W3_HOST_CAT_WORLD_3', 'VO_W5_HOST_CAT_FLAVOR_1'],
  POOL_HOST_CAT_MONEY: ['VO_W3_HOST_CAT_MONEY_1', 'VO_W3_HOST_CAT_MONEY_2', 'VO_W3_HOST_CAT_MONEY_3', 'VO_W5_HOST_CAT_FLAVOR_2'],
  POOL_HOST_TOP_SHELF: ['VO_W3_HOST_TOP_SHELF_1', 'VO_W3_HOST_TOP_SHELF_2', 'VO_W3_HOST_TOP_SHELF_3', 'VO_W3_HOST_TOP_SHELF_4'],
  POOL_HOST_CLOCK_5S: ['VO_W3_HOST_CLOCK_5S_1', 'VO_W3_HOST_CLOCK_5S_2', 'VO_W3_HOST_CLOCK_5S_3'],
  POOL_HOST_LEAD_SWING: ['VO_W3_HOST_LEAD_SWING_1', 'VO_W3_HOST_LEAD_SWING_2', 'VO_W3_HOST_LEAD_SWING_3', 'VO_W3_HOST_LEAD_SWING_4'],
  POOL_HOST_NECK: ['VO_W3_HOST_NECK_1', 'VO_W3_HOST_NECK_2', 'VO_W3_HOST_NECK_3'],
  POOL_CURTAIN_GRAND: ['VO_W4_CURTAIN_GRAND_1', 'VO_W4_CURTAIN_GRAND_2', 'VO_W4_CURTAIN_GRAND_3', 'VO_W4_CURTAIN_MID_1', 'VO_W4_CURTAIN_MID_2'],
  POOL_CURTAIN_ZONK: ['VO_W4_CURTAIN_ZONK_1', 'VO_W4_CURTAIN_ZONK_2', 'VO_W4_CURTAIN_ZONK_3', 'VO_W4_CURTAIN_ZONK_4', 'VO_W4_CURTAIN_ZONK_5'],
  POOL_DAILY_WIN: ['VO_W4_DAILY_WIN_1', 'VO_W4_DAILY_WIN_2', 'VO_W4_DAILY_WIN_3', 'VO_W4_DAILY_STREAK_1', 'VO_W4_DAILY_STREAK_2'],
  POOL_FINAL_TURN: ['VO_W4_FINAL_TURN_1', 'VO_W4_FINAL_TURN_2', 'VO_W4_FINAL_TURN_3'],
  POOL_RIVAL_RESPECT: [
    'VO_W5_RIV_CARMEN_RESPECT', 'VO_W5_RIV_TOBY_RESPECT', 'VO_W5_RIV_INEZ_RESPECT',
    'VO_W5_RIV_KERR_RESPECT', 'VO_W5_RIV_REX_RESPECT', 'VO_W5_RIV_MILES_RESPECT',
  ],
};

export const GREMLIN_SKIT_TO_VOICE_CUE_V8: Readonly<
  Record<GremlinSkitIdV8, StudioVoiceCueIdV8>
> = {
  REEL_MOWER: 'VO_GREMLIN_REEL_MOWER',
  CANISTER_VAC: 'VO_GREMLIN_CANISTER_VAC',
  JACKHAMMER_SANDBAG: 'VO_GREMLIN_JACKHAMMER',
  TNT_PLUNGER: 'VO_GREMLIN_TNT_PLUNGER',
  CABLE_SHEARS: 'VO_GREMLIN_CABLE_SHEARS',
  WATUSI_BROOM: 'VO_GREMLIN_WATUSI_BROOM',
  CATWALK_MAGNET: 'VO_GREMLIN_CATWALK_MAGNET',
  TIN_UFO: 'VO_GREMLIN_TIN_UFO',
};

/** Core showcase cues warmed asynchronously in the background (never blocking boot). */
export const CORE_WARM_PRELOAD_VOICE_CUES_V8: readonly StudioVoiceCueIdV8[] = [
  'VO_COLD_OPEN_WELCOME',
  'VO_SHOW_CURTAIN_RAISER',
  'VO_DAILY_BROADCAST_OPEN',
  'VO_COUCH_2P_OPEN',
  'VO_TWIST_SECRET_SQUARE',
  'VO_TWIST_BIG_WHEEL_SPIN',
  'VO_TWIST_BIG_WHEEL_JACKPOT',
  'VO_TWIST_LIGHT_BOARD_OPEN',
  'VO_TWIST_MYSTERY_CURTAIN',
  'VO_ACT2_DOUBLE_STAKES',
  'VO_ACT3_FINAL_WAGER_INTRO',
  'VO_FINAL_WAGER_LOCKED',
  'VO_FINAL_REVEAL_SHOWDOWN',
];

const HOST_RIGHT_QUIPS_V8: readonly StudioVoiceCueIdV8[] = STUDIO_VOICE_POOLS_V8.POOL_HOST_RIGHT;

const HOST_WRONG_QUIPS_V8: readonly StudioVoiceCueIdV8[] = STUDIO_VOICE_POOLS_V8.POOL_HOST_WRONG;

const MYTH_KLAXON_CALLS_V8: readonly StudioVoiceCueIdV8[] = STUDIO_VOICE_POOLS_V8.POOL_MYTH_KLAXON;

const QUICK_DRAW_CALLS_V8: readonly StudioVoiceCueIdV8[] = [
  'VO_QUICK_DRAW_1',
  'VO_QUICK_DRAW_2',
];

function resolveVoiceAssetUrl(mp3Path: string): string {
  const cleanRel = mp3Path.replace(/^\.\/+/, '').replace(/^\/+/, '');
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

/**
 * Strips tiny LAME MP3 encoder front padding (< ~25ms below -56 dBFS) while
 * keeping 4ms onset pre-roll and 100% of the mastered 145ms trailing consonant pad.
 */
function trimEncoderFrontDelay(ctx: AudioContext, decoded: AudioBuffer): AudioBuffer {
  const numCh = decoded.numberOfChannels;
  const len = decoded.length;
  const sr = decoded.sampleRate;
  if (len <= 128 || numCh <= 0) return decoded;

  const maxScan = Math.min(len, Math.round(sr * 0.045));
  const thresh = Math.pow(10, -56 / 20);
  let onset = 0;
  let found = false;
  for (let i = 0; i < maxScan; i++) {
    for (let c = 0; c < numCh; c++) {
      const v = decoded.getChannelData(c)[i];
      if (v >= thresh || v <= -thresh) {
        onset = i;
        found = true;
        break;
      }
    }
    if (found) break;
  }

  const preRoll = Math.round(sr * 0.004);
  const startIdx = found ? Math.max(0, onset - preRoll) : 0;
  if (startIdx <= 16) return decoded;

  const outLen = Math.max(64, len - startIdx);
  const out = ctx.createBuffer(numCh, outLen, sr);
  for (let c = 0; c < numCh; c++) {
    out.getChannelData(c).set(decoded.getChannelData(c).subarray(startIdx, startIdx + outLen));
  }
  return out;
}

function volumeToLinearGain(vol0to100: number): number {
  const clamped = Math.max(0, Math.min(100, Number.isFinite(vol0to100) ? vol0to100 : 0));
  if (clamped <= 0) return 0;
  return Math.pow(clamped / 100, 1.35);
}

interface ActiveVoicePlayback {
  readonly token: number;
  readonly cueId: StudioVoiceCueIdV8;
  readonly speaker: VoiceSpeakerIdV8;
  readonly priority: VoicePriorityTierV8;
  readonly source: AudioBufferSourceNode;
  readonly gainNode: GainNode;
  readonly startTime: number;
  readonly endTime: number;
  fadeDoneTime: number;
}

interface PendingVoicePlayback {
  readonly token: number;
  readonly cueId: StudioVoiceCueIdV8;
  readonly priority: VoicePriorityTierV8;
}

export interface StudioVoiceBankOptionsV8 {
  readonly ctx?: AudioContext | null;
  readonly destination?: AudioNode | null;
  readonly initialVolume?: number; // 0..100 (default 88)
  readonly duckDb?: number; // default -5.0 dB
  readonly onDuckMusic?: (durationSec: number, duckDb: number) => void;
  readonly onCueStart?: (spec: StudioVoiceCueSpecV8, durationSec: number) => void;
}

export interface PlayVoiceCueOptionsV8 {
  readonly ctx?: AudioContext | null;
  readonly destination?: AudioNode | null;
}

export class StudioVoiceBankV8 {
  private ctx: AudioContext | null = null;
  private destination: AudioNode | null = null;
  private voiceBusGain: GainNode | null = null;

  private voiceVolume: number = DEFAULT_VOICE_VOLUME_V8;
  private chatterFrequency: ChatterFrequencyV11 = 'LIVELY';
  private minUnforcedBanterGapMs = 3200;
  private lastPriority1PlayedAtMs = 0;
  private lastHighPriorityEndedAtMs = 0;
  private duckDb: number = DEFAULT_VOICE_DUCK_DB_V8;

  public onDuckMusic?: (durationSec: number, duckDb: number) => void;
  public onCueStart?: (spec: StudioVoiceCueSpecV8, durationSec: number) => void;

  private readonly bufferCache = new Map<StudioVoiceCueIdV8, AudioBuffer>();
  private readonly inflightDecodes = new Map<StudioVoiceCueIdV8, Promise<AudioBuffer | null>>();

  private activeVoice: ActiveVoicePlayback | null = null;
  private pendingVoice: PendingVoicePlayback | null = null;
  private arbiterSeq = 0;

  private warmPreloadStarted = false;
  private hostRightCursor = 0;
  private hostWrongCursor = 0;
  private mythKlaxonCursor = 0;
  private quickDrawCursor = 0;

  constructor();
  constructor(options: StudioVoiceBankOptionsV8);
  constructor(
    ctx: AudioContext | null,
    destination?: AudioNode | null,
    options?: Omit<StudioVoiceBankOptionsV8, 'ctx' | 'destination'>,
  );
  constructor(
    arg0?: AudioContext | StudioVoiceBankOptionsV8 | null,
    arg1?: AudioNode | null,
    arg2?: Omit<StudioVoiceBankOptionsV8, 'ctx' | 'destination'>,
  ) {
    if (arg0 && typeof (arg0 as AudioContext).createGain === 'function') {
      const opts = arg2 ?? {};
      if (typeof opts.initialVolume === 'number') {
        this.voiceVolume = Math.max(0, Math.min(100, opts.initialVolume));
      }
      if (typeof opts.duckDb === 'number') {
        this.duckDb = opts.duckDb;
      }
      this.onDuckMusic = opts.onDuckMusic;
      this.onCueStart = opts.onCueStart;
      this.attachAudioGraph(arg0 as AudioContext, arg1 ?? null);
    } else if (arg0 && typeof arg0 === 'object') {
      const opts = arg0 as StudioVoiceBankOptionsV8;
      if (typeof opts.initialVolume === 'number') {
        this.voiceVolume = Math.max(0, Math.min(100, opts.initialVolume));
      }
      if (typeof opts.duckDb === 'number') {
        this.duckDb = opts.duckDb;
      }
      this.onDuckMusic = opts.onDuckMusic;
      this.onCueStart = opts.onCueStart;
      if (opts.ctx) {
        this.attachAudioGraph(opts.ctx, opts.destination ?? null);
      }
    }
  }

  /**
   * Connects (or re-connects) the dedicated Studio Voice Bus into an `AudioContext`
   * and target `AudioNode` (e.g. `masterBus` or `sfxBus`).
   */
  public attachAudioGraph(ctx: AudioContext, destination?: AudioNode | null): void {
    const dest = destination ?? ctx.destination;
    if (this.ctx === ctx && this.destination === dest && this.voiceBusGain) {
      return;
    }

    if (this.voiceBusGain) {
      try {
        this.voiceBusGain.disconnect();
      } catch {
        // Ignore stale graph disconnect errors
      }
      this.voiceBusGain = null;
    }

    this.ctx = ctx;
    this.destination = dest;

    const bus = ctx.createGain();
    bus.gain.setValueAtTime(volumeToLinearGain(this.voiceVolume), ctx.currentTime);
    bus.connect(dest);
    this.voiceBusGain = bus;
  }

  /**
   * Sets voice bus volume on `[0..100]` (default `88`).
   * Setting `0` mutes immediately and skips future voice playback cleanly.
   */
  public setVoiceVolume(vol0to100: number): void {
    const clamped = Math.max(0, Math.min(100, Number.isFinite(vol0to100) ? vol0to100 : 0));
    this.voiceVolume = clamped;

    if (clamped <= 0) {
      this.stopCurrentVoice(0.03);
    }

    if (this.ctx && this.voiceBusGain) {
      const now = this.ctx.currentTime;
      const target = volumeToLinearGain(clamped);
      this.voiceBusGain.gain.cancelScheduledValues(now);
      this.voiceBusGain.gain.setTargetAtTime(target, now, 0.012);
    }
  }

  public getVoiceVolume(): number {
    return this.voiceVolume;
  }

  public setChatterFrequency(freq: ChatterFrequencyV11): void {
    const normalized: ChatterFrequencyV11 =
      freq === 'KEY_MOMENTS' || freq === 'OFF' ? freq : 'LIVELY';
    this.chatterFrequency = normalized;
    if (normalized === 'OFF') {
      this.stopCurrentVoice(0.03);
    }
  }

  public getChatterFrequency(): ChatterFrequencyV11 {
    return this.chatterFrequency;
  }

  public setMinUnforcedBanterGapMs(gapMs: number): void {
    this.minUnforcedBanterGapMs = Math.max(800, Math.min(12000, Math.round(gapMs)));
  }

  public getMinUnforcedBanterGapMs(): number {
    return this.minUnforcedBanterGapMs;
  }

  public getTotalCatalogCueCount(): number {
    return Object.keys(STUDIO_VOICE_CUE_CATALOG_V8).length;
  }

  public isMuted(): boolean {
    return this.voiceVolume <= 0 || this.chatterFrequency === 'OFF';
  }

  public getCueSpec(cueId: StudioVoiceCueIdV8): StudioVoiceCueSpecV8 {
    return STUDIO_VOICE_CUE_CATALOG_V8[cueId];
  }

  public getCachedCueCount(): number {
    return this.bufferCache.size;
  }

  public isSpeaking(): boolean {
    if (!this.ctx || !this.activeVoice) return false;
    return this.ctx.currentTime < this.activeVoice.endTime - 0.01;
  }

  public getActiveCueId(): StudioVoiceCueIdV8 | null {
    if (!this.isSpeaking() || !this.activeVoice) return null;
    return this.activeVoice.cueId;
  }

  /**
   * Optional non-blocking background preload of signature Cold Open, Twist & Finale cues.
   * Never blocks app boot or throws on offline/headless environments.
   */
  public warmPreloadCoreCues(
    ctx?: AudioContext | null,
    cues: readonly StudioVoiceCueIdV8[] = CORE_WARM_PRELOAD_VOICE_CUES_V8,
  ): Promise<void> {
    const targetCtx = ctx ?? this.ctx;
    if (!targetCtx) return Promise.resolve();
    if (!this.ctx) {
      this.attachAudioGraph(targetCtx, this.destination);
    }
    if (this.warmPreloadStarted && cues === CORE_WARM_PRELOAD_VOICE_CUES_V8) {
      return Promise.resolve();
    }
    if (cues === CORE_WARM_PRELOAD_VOICE_CUES_V8) {
      this.warmPreloadStarted = true;
    }

    let cursor = 0;
    const concurrency = 1;
    const workers: Promise<void>[] = [];
    for (let w = 0; w < Math.min(concurrency, cues.length); w++) {
      workers.push(
        (async () => {
          while (cursor < cues.length) {
            const cueId = cues[cursor++];
            await this.loadCueBuffer(targetCtx, cueId);
            await new Promise<void>((r) => setTimeout(r, 24));
          }
        })(),
      );
    }
    return Promise.all(workers).then(() => undefined);
  }

  /**
   * Smoothly hushes any currently playing or in-flight voice cue over `fadeSec` (default `45ms`).
   */
  public stopCurrentVoice(fadeSec: number = DEFAULT_CROSS_HUSH_SEC): void {
    this.arbiterSeq += 1;
    this.pendingVoice = null;
    this.fadeOutActiveSource(fadeSec);
  }

  /**
   * Plays a Studio 6A voice cue through the Single-Channel Priority Arbiter (`3 > 2 > 1`):
   *  - Higher or equal priority (`newPriority >= activePriority`) smoothly ramps out the
   *    current cue in `45ms` (`linearRampToValueAtTime(0.0001, now + 0.045)`) before speaking.
   *  - Strictly lower priority (`newPriority < activePriority`) while a higher-tier cue is
   *    speaking or loading is cleanly dropped (never queued).
   */
  public async playCue(
    cueId: StudioVoiceCueIdV8,
    opts?: PlayVoiceCueOptionsV8 & { readonly bypassChatterGate?: boolean },
  ): Promise<boolean> {
    const spec = STUDIO_VOICE_CUE_CATALOG_V8[cueId];
    if (!spec || this.voiceVolume <= 0) {
      return false;
    }
    if (!opts?.bypassChatterGate) {
      if (this.chatterFrequency === 'OFF') {
        return false;
      }
      if (this.chatterFrequency === 'KEY_MOMENTS' && spec.priority < 2) {
        return false;
      }
      if (spec.priority === 1) {
        const nowPerfMs = typeof performance !== 'undefined' ? performance.now() : Date.now();
        if (
          this.lastPriority1PlayedAtMs > 0 &&
          nowPerfMs - this.lastPriority1PlayedAtMs < this.minUnforcedBanterGapMs
        ) {
          return false;
        }
        if (
          this.lastHighPriorityEndedAtMs > 0 &&
          nowPerfMs - this.lastHighPriorityEndedAtMs < 950
        ) {
          return false;
        }
        this.lastPriority1PlayedAtMs = nowPerfMs;
      }
    }

    const ctx = opts?.ctx ?? this.ctx;
    if (!ctx) {
      return false;
    }
    if (this.ctx !== ctx || (opts?.destination && this.destination !== opts.destination)) {
      this.attachAudioGraph(ctx, opts?.destination ?? this.destination);
    }

    if (ctx.state === 'suspended') {
      ctx.resume().catch(() => {
        // Non-blocking unlock attempt
      });
    }

    // Reap naturally finished voice state
    if (this.activeVoice && ctx.currentTime >= this.activeVoice.endTime - 0.008) {
      this.activeVoice = null;
    }

    const activePriority = this.activeVoice?.priority ?? 0;
    const pendingPriority = this.pendingVoice?.priority ?? 0;
    const blockingPriority = Math.max(activePriority, pendingPriority);

    // Strictly lower-priority quip arriving during higher-priority bumper/twist/gremlin -> skip cleanly!
    if (blockingPriority > 0 && spec.priority < blockingPriority) {
      return false;
    }

    const token = ++this.arbiterSeq;
    this.pendingVoice = { token, cueId, priority: spec.priority };

    // Smooth 45ms hush of any active line when superseded by equal-or-higher priority
    if (this.activeVoice) {
      this.fadeOutActiveSource(DEFAULT_CROSS_HUSH_SEC);
    }

    let buffer = this.bufferCache.get(cueId) ?? null;
    if (!buffer) {
      buffer = await this.loadCueBuffer(ctx, cueId);
    }

    // Abort if superseded or stopped while awaiting lazy MP3 decode
    if (!buffer || this.pendingVoice?.token !== token || this.voiceVolume <= 0) {
      return false;
    }
    this.pendingVoice = null;

    const now = ctx.currentTime;
    const earliestCleanStart =
      this.activeVoice && now < this.activeVoice.fadeDoneTime
        ? this.activeVoice.fadeDoneTime
        : now;
    const startAt = Math.max(now, earliestCleanStart);
    const endTime = startAt + buffer.duration;
    if (spec.priority >= 2) {
      const nowPerfMs = typeof performance !== 'undefined' ? performance.now() : Date.now();
      this.lastHighPriorityEndedAtMs =
        nowPerfMs + Math.max(0, (endTime - now) * 1000);
    }

    const source = ctx.createBufferSource();
    source.buffer = buffer;

    const cueGain = ctx.createGain();
    cueGain.gain.setValueAtTime(0.0001, startAt);
    cueGain.gain.linearRampToValueAtTime(1.0, startAt + 0.008);

    source.connect(cueGain);
    cueGain.connect(this.voiceBusGain ?? ctx.destination);

    const record: ActiveVoicePlayback = {
      token,
      cueId,
      speaker: spec.speaker,
      priority: spec.priority,
      source,
      gainNode: cueGain,
      startTime: startAt,
      endTime,
      fadeDoneTime: endTime,
    };
    this.activeVoice = record;

    source.onended = () => {
      if (this.activeVoice?.token === token) {
        this.activeVoice = null;
      }
      try {
        source.disconnect();
        cueGain.disconnect();
      } catch {
        // Ignore post-playback disconnect
      }
    };

    source.start(startAt);

    const totalDuckSec = Math.max(0.25, endTime - now + 0.08);
    this.onDuckMusic?.(totalDuckSec, this.duckDb);
    this.onCueStart?.(spec, buffer.duration);
    return true;
  }

  /** Plays the matching raspy Hanna-Barbera Studio Gremlin gag line for any of the 8 skits. */
  public playGremlinSkitVoice(
    skitId: GremlinSkitIdV8,
    opts?: PlayVoiceCueOptionsV8,
  ): Promise<boolean> {
    const cueId = GREMLIN_SKIT_TO_VOICE_CUE_V8[skitId];
    return this.playCue(cueId, opts);
  }

  /** Non-repeating cycle across Grant Bellamy's 4 upbeat correct-answer quips (Tier 1). */
  
  private readonly poolDecks = new Map<StudioVoicePoolIdV8, StudioVoiceCueIdV8[]>();
  private recentCueRing: StudioVoiceCueIdV8[] = [];
  private lastPoolPlayedAtMs = 0;

  private loadRecentRingOnce(): void {
    if (this.recentCueRing.length > 0 || typeof localStorage === 'undefined') return;
    try {
      const raw = localStorage.getItem('ws8_voice_recency_ring_v1');
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          this.recentCueRing = parsed
            .filter((x): x is StudioVoiceCueIdV8 => typeof x === 'string' && x in STUDIO_VOICE_CUE_CATALOG_V8)
            .slice(-30);
        }
      }
    } catch {
      // Ignore storage errors
    }
  }

  private pushRecentCue(cueId: StudioVoiceCueIdV8): void {
    this.recentCueRing = [...this.recentCueRing.filter((c) => c !== cueId), cueId].slice(-30);
    if (typeof localStorage !== 'undefined') {
      try {
        localStorage.setItem('ws8_voice_recency_ring_v1', JSON.stringify(this.recentCueRing));
      } catch {
        // Ignore quota errors
      }
    }
  }

  /**
   * Draws the next non-repeating take from any of the 28 `STUDIO_VOICE_POOLS_V8`
   * using a Fisher-Yates shuffled deck + 30-cue global recency guard!
   */
  public pickNextCueFromPool(poolId: StudioVoicePoolIdV8): StudioVoiceCueIdV8 {
    this.loadRecentRingOnce();
    const pool = STUDIO_VOICE_POOLS_V8[poolId];
    if (!pool || pool.length === 0) return 'VO_HOST_RIGHT_1';
    if (pool.length === 1) return pool[0];

    let deck = this.poolDecks.get(poolId);
    if (!deck || deck.length === 0) {
      deck = [...pool];
      for (let i = deck.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        const t = deck[i];
        deck[i] = deck[j];
        deck[j] = t;
      }
      const lastGlobal = this.recentCueRing[this.recentCueRing.length - 1];
      const recentSet = new Set(this.recentCueRing.slice(-Math.min(18, pool.length - 1)));
      const nonRecentIdx = deck.findIndex((c) => !recentSet.has(c) && c !== lastGlobal);
      if (nonRecentIdx > 0) {
        const [picked] = deck.splice(nonRecentIdx, 1);
        deck.unshift(picked);
      } else if (deck[0] === lastGlobal && deck.length > 1) {
        const swap = deck.pop()!;
        deck.unshift(swap);
      }
      this.poolDecks.set(poolId, deck);
    }

    const nextCue = deck.shift()!;
    this.pushRecentCue(nextCue);
    return nextCue;
  }

  /**
   * Plays a varied take from a multi-take pool with optional cadence cooldown
   * so voices feel lively, fresh, and never repetitive!
   */
  public playPoolVoice(
    poolId: StudioVoicePoolIdV8,
    opts?: PlayVoiceCueOptionsV8 & { readonly minCooldownMs?: number },
  ): Promise<boolean> {
    const nowMs = typeof performance !== 'undefined' ? performance.now() : Date.now();
    if (opts?.minCooldownMs && nowMs - this.lastPoolPlayedAtMs < opts.minCooldownMs) {
      return Promise.resolve(false);
    }
    const cueId = this.pickNextCueFromPool(poolId);
    this.lastPoolPlayedAtMs = nowMs;
    return this.playCue(cueId, opts);
  }

  /** Non-repeating Fisher-Yates shuffle across all 12 Grant Bellamy correct-answer praises! */
  public playHostRightQuip(opts?: PlayVoiceCueOptionsV8): Promise<boolean> {
    return this.playPoolVoice('POOL_HOST_RIGHT', opts);
  }

  /** Non-repeating cycle across Grant Bellamy's 4 sympathetic wrong-answer quips (Tier 1). */
  public playHostWrongQuip(opts?: PlayVoiceCueOptionsV8): Promise<boolean> {
    return this.playPoolVoice('POOL_HOST_WRONG', opts);
  }

  /** Alternates between Grant Bellamy's Popular-Myth Klaxon callouts (Tier 2). */
  public playMythKlaxonCall(opts?: PlayVoiceCueOptionsV8): Promise<boolean> {
    return this.playPoolVoice('POOL_MYTH_KLAXON', opts);
  }

  /** Alternates between Grant Bellamy's Quick-Draw buzzer callouts (Tier 2). */
  public playQuickDrawCall(opts?: PlayVoiceCueOptionsV8): Promise<boolean> {
    const cueId = QUICK_DRAW_CALLS_V8[this.quickDrawCursor % QUICK_DRAW_CALLS_V8.length];
    this.quickDrawCursor = (this.quickDrawCursor + 1) % QUICK_DRAW_CALLS_V8.length;
    return this.playCue(cueId, opts);
  }

  private hubWelcomePlayed = false;
  private rivalClaimCursor = 0;

  /** Plays Roz Korman (Beat 0), Vera Karp (Beat 1), and Grant Bellamy (Beat 2) during the 3-beat Story Cold Open! */
  public playColdOpenBeatVoice(beatIndex: number, opts?: PlayVoiceCueOptionsV8): Promise<boolean> {
    const cues: readonly StudioVoiceCueIdV8[] = [
      'VO_W3_ROZ_COLD_BEAT1',
      'VO_W3_VERA_COLD_BEAT2',
      'VO_W3_GRANT_COLD_BEAT3',
    ];
    const idx = Math.max(0, Math.min(cues.length - 1, Math.floor(beatIndex)));
    if (this.chatterFrequency === 'OFF') return Promise.resolve(false);
    return this.playCue(cues[idx], { ...opts, bypassChatterGate: true });
  }

  /** Plays a warm Don Pardo-style Studio 6A Hub greeting once per session when audio unlocks on Title Hub. */
  public playHubWelcomeOnce(opts?: PlayVoiceCueOptionsV8): Promise<boolean> {
    if (this.hubWelcomePlayed) return Promise.resolve(false);
    this.hubWelcomePlayed = true;
    return this.playPoolVoice('POOL_HUB_WELCOME', opts);
  }

  /** Plays Booth Announcer / Roz Korman entrance commentary when opening Showroom, Sweeps, Quick Show, Blitz, or Prop Trunk. */
  public playModeEntranceVoice(
    mode: 'SHOWROOM' | 'SWEEPS' | 'QUICK' | 'BLITZ' | 'TRUNK',
    opts?: PlayVoiceCueOptionsV8,
  ): Promise<boolean> {
    const map: Record<'SHOWROOM' | 'SWEEPS' | 'QUICK' | 'BLITZ' | 'TRUNK', StudioVoicePoolIdV8> = {
      SHOWROOM: 'POOL_SHOWROOM_OPEN',
      SWEEPS: 'POOL_SWEEPS_OPEN',
      QUICK: 'POOL_QUICK_OPEN',
      BLITZ: 'POOL_BLITZ_OPEN',
      TRUNK: 'POOL_ROZ_TRUNK',
    };
    return this.playPoolVoice(map[mode], { ...opts, minCooldownMs: 2200 });
  }

  /** Plays Host Grant Bellamy's lively category or top-shelf stakes callout when opening a standard board tile. */
  public playHostTilePickCallout(
    category: CategoryIdV7,
    baseChips: number,
    opts?: PlayVoiceCueOptionsV8,
  ): Promise<boolean> {
    if (baseChips >= 400 && Math.random() < 0.58) {
      return this.playPoolVoice('POOL_HOST_TOP_SHELF', { ...opts, minCooldownMs: 3000 });
    }
    let pool: StudioVoicePoolIdV8 = 'POOL_HOST_CAT_WORLD';
    switch (category) {
      case 'MEDICINE':
      case 'CHEMISTRY':
      case 'PHYSICS':
      case 'GADGETS':
      case 'ENGINES':
        pool = 'POOL_HOST_CAT_SCI';
        break;
      case 'FINE ARTS':
      case 'SCREEN':
      case 'JUKEBOX':
        pool = 'POOL_HOST_CAT_POP';
        break;
      case 'LITERATURE':
      case 'LEXICON':
      case 'FALLACIES':
        pool = 'POOL_HOST_CAT_LIT';
        break;
      case 'DYNASTIES':
      case 'HEADLINES':
      case 'FOLKLORE':
        pool = 'POOL_HOST_CAT_HIST';
        break;
      case 'FINANCE':
      case 'PRICING':
      case 'ODDS':
        pool = 'POOL_HOST_CAT_MONEY';
        break;
      default:
        pool = 'POOL_HOST_CAT_WORLD';
        break;
    }
    return this.playPoolVoice(pool, { ...opts, minCooldownMs: 3200 });
  }

  /** Plays Grant Bellamy's urgent 5-seconds-remaining studio clock callout. */
  public playClockFiveSecWarning(opts?: PlayVoiceCueOptionsV8): Promise<boolean> {
    return this.playPoolVoice('POOL_HOST_CLOCK_5S', { ...opts, minCooldownMs: 8500 });
  }

  /** Plays Grant Bellamy's scoreboard lead-change or neck-and-neck match callout. */
  public playHostLeadOrTightCall(
    isLeadChange: boolean,
    opts?: PlayVoiceCueOptionsV8,
  ): Promise<boolean> {
    return this.playPoolVoice(
      isLeadChange ? 'POOL_HOST_LEAD_SWING' : 'POOL_HOST_NECK',
      { ...opts, minCooldownMs: 4500 },
    );
  }

  /**
   * Plays spoken character banter from the opposing Champion (`RivalIdV7`) using
   * 11 distinct character/gender-matched studio voice kits across all 24 Champions!
   */
  public playRivalChampionVoice(
    rivalId: RivalIdV7,
    kind: 'INTRO' | 'CLAIM' | 'TRAILED' | 'RESPECT',
    opts?: PlayVoiceCueOptionsV8 & { readonly minCooldownMs?: number },
  ): Promise<boolean> {
    const nowMs = typeof performance !== 'undefined' ? performance.now() : Date.now();
    if (opts?.minCooldownMs && nowMs - this.lastPoolPlayedAtMs < opts.minCooldownMs) {
      return Promise.resolve(false);
    }

    if (kind === 'RESPECT') {
      const directRespectMap: Partial<Record<RivalIdV7, StudioVoiceCueIdV8>> = {
        CARMEN_DELGADO: 'VO_W5_RIV_CARMEN_RESPECT',
        TOBY_OKAFOR: 'VO_W5_RIV_TOBY_RESPECT',
        INEZ_CALLAHAN: 'VO_W5_RIV_INEZ_RESPECT',
        ALASTAIR_KERR: 'VO_W5_RIV_KERR_RESPECT',
        REX_CALLOWAY: 'VO_W5_RIV_REX_RESPECT',
        MILES_ELLINGTON: 'VO_W5_RIV_MILES_RESPECT',
      };
      const directCue = directRespectMap[rivalId];
      if (directCue) {
        this.lastPoolPlayedAtMs = nowMs;
        return this.playCue(directCue, opts);
      }
      const femaleRivals = new Set<RivalIdV7>([
        'DOTTY_VANCE',
        'PEGGY_SUE_CONNORS',
        'GIGI_ST_CLAIR',
        'BETTY_LOU_HARPER',
        'SYLVIE_BEAUMONT',
        'MARGO_STERLING',
        'LANA_STARLING',
        'NORMA_JEAN_BAKER',
        'SEO_YUN_KANG',
        'CLARA_VON_BERG',
      ]);
      const pool: readonly StudioVoiceCueIdV8[] = femaleRivals.has(rivalId)
        ? ['VO_W5_RIV_CARMEN_RESPECT', 'VO_W5_RIV_INEZ_RESPECT']
        : [
            'VO_W5_RIV_TOBY_RESPECT',
            'VO_W5_RIV_KERR_RESPECT',
            'VO_W5_RIV_REX_RESPECT',
            'VO_W5_RIV_MILES_RESPECT',
          ];
      const cue = pool[this.rivalClaimCursor % pool.length];
      this.rivalClaimCursor += 1;
      this.lastPoolPlayedAtMs = nowMs;
      return this.playCue(cue, opts);
    }

    type KitPrefix =
      | 'DOTTY'
      | 'CARMEN'
      | 'CHET'
      | 'PEGGY'
      | 'TOBY'
      | 'INEZ'
      | 'KERR'
      | 'REX'
      | 'MILES'
      | 'MALE'
      | 'FEM';

    const kitMap: Record<RivalIdV7, KitPrefix> = {
      DOTTY_VANCE: 'DOTTY',
      CARMEN_DELGADO: 'CARMEN',
      CHET_KOWALSKI: 'CHET',
      PEGGY_SUE_CONNORS: 'PEGGY',
      TOBY_OKAFOR: 'TOBY',
      INEZ_CALLAHAN: 'INEZ',
      ALASTAIR_KERR: 'KERR',
      REX_CALLOWAY: 'REX',
      MILES_ELLINGTON: 'MILES',
      BUZZ_HALVORSEN: 'MALE',
      WALTER_PRINGLE: 'MALE',
      HANK_MCCOY: 'MALE',
      VINCE_CASTELLANO: 'MALE',
      ARTHUR_PENDLETON: 'MALE',
      STERLING_VANCE: 'MALE',
      VICTOR_LAZAR: 'MALE',
      GIGI_ST_CLAIR: 'FEM',
      BETTY_LOU_HARPER: 'FEM',
      SYLVIE_BEAUMONT: 'FEM',
      MARGO_STERLING: 'FEM',
      LANA_STARLING: 'FEM',
      NORMA_JEAN_BAKER: 'FEM',
      SEO_YUN_KANG: 'FEM',
      CLARA_VON_BERG: 'FEM',
    };

    const prefix = kitMap[rivalId] ?? 'FEM';
    let suffix: 'INTRO' | 'CLAIM_1' | 'CLAIM_2' | 'TRAILED';
    if (kind === 'INTRO') {
      suffix = 'INTRO';
    } else if (kind === 'TRAILED') {
      suffix = 'TRAILED';
    } else {
      suffix = this.rivalClaimCursor % 2 === 0 ? 'CLAIM_1' : 'CLAIM_2';
      this.rivalClaimCursor += 1;
    }

    const cueId = `VO_W3_RIV_${prefix}_${suffix}` as StudioVoiceCueIdV8;
    this.lastPoolPlayedAtMs = nowMs;
    return this.playCue(cueId, opts);
  }

  private fadeOutActiveSource(fadeSec: number): void {
    const active = this.activeVoice;
    const ctx = this.ctx;
    if (!active || !ctx) {
      this.activeVoice = null;
      return;
    }

    const now = ctx.currentTime;
    if (now >= active.endTime - 0.005) {
      this.activeVoice = null;
      return;
    }

    const safeFade = Math.max(0.012, Math.min(0.25, fadeSec));
    const stopAt = Math.min(active.endTime, now + safeFade);
    active.fadeDoneTime = stopAt;

    try {
      const g = active.gainNode.gain;
      const currentVal = Math.max(0.0001, g.value);
      g.cancelScheduledValues(now);
      g.setValueAtTime(currentVal, now);
      g.linearRampToValueAtTime(0.0001, stopAt);
      active.source.stop(stopAt + 0.003);
    } catch {
      // Source may have already stopped
    }
  }

  private loadCueBuffer(
    ctx: AudioContext,
    cueId: StudioVoiceCueIdV8,
  ): Promise<AudioBuffer | null> {
    const cached = this.bufferCache.get(cueId);
    if (cached) return Promise.resolve(cached);

    const existing = this.inflightDecodes.get(cueId);
    if (existing) return existing;

    const spec = STUDIO_VOICE_CUE_CATALOG_V8[cueId];
    if (!spec || typeof fetch !== 'function') {
      return Promise.resolve(null);
    }

    const job = (async (): Promise<AudioBuffer | null> => {
      try {
        const res = await fetch(resolveVoiceAssetUrl(spec.mp3Path));
        if (!res.ok) return null;
        const rawBytes = await res.arrayBuffer();
        const decoded = await ctx.decodeAudioData(rawBytes);
        const trimmed = trimEncoderFrontDelay(ctx, decoded);
        this.bufferCache.set(cueId, trimmed);
        return trimmed;
      } catch {
        return null;
      } finally {
        this.inflightDecodes.delete(cueId);
      }
    })();

    this.inflightDecodes.set(cueId, job);
    return job;
  }
}
