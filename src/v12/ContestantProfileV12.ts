// ============================================================================
// WORLD'S SMARTEST: FIFTY MILLION WATCHING (v12.0 — 1966 CONTESTANT CASTING DESK)
// `src/v12/ContestantProfileV12.ts`
//
// Persistent Female/Male Contestant Character Picker + Custom Split-Flap Nameplate:
//   - LocalStorage key: `ws_v12_contestant_profile_1`
//   - 4 Hand-Painted 1966 Gouache Playable Contestants (2x2 RGBA Standee Sheets
//     + Individual Medallion Portraits — referenced lazily via runtime URL strings
//     only, ZERO static asset imports!)
//   - Cold-boot default `displayName === 'YOU'` until customized so all existing
//     E2E assertions expecting `'YOU'` remain 100% compatible.
//   - Embeddable Beat-0 Green Room Registration Desk + Standalone Studio Pass Modal.
// ============================================================================

export const CONTESTANT_PROFILE_STORAGE_KEY_V12 = 'ws_v12_contestant_profile_1';
export const CONTESTANT_NAME_MAX_LEN_V12 = 12;

export type ContestantCharacterIdV12 = 'female_a' | 'female_b' | 'male_a' | 'male_b';
export type ContestantGenderV12 = 'FEMALE' | 'MALE';
export type ContestantGenderFilterV12 = 'ALL' | 'FEMALE' | 'MALE';

export interface ContestantCharacterSpecV12 {
  readonly characterId: ContestantCharacterIdV12;
  readonly gender: ContestantGenderV12;
  readonly genderLabel: string;
  readonly givenName: string;
  readonly styleTitle: string;
  readonly standeeSheetUrl: string;
  readonly portraitUrl: string;
  readonly accentHex: string;
}

export const CONTESTANT_CHARACTER_SPECS_V12: Readonly<
  Record<ContestantCharacterIdV12, ContestantCharacterSpecV12>
> = {
  female_a: {
    characterId: 'female_a',
    gender: 'FEMALE',
    genderLabel: '♀ FEMALE',
    givenName: 'Evelyn',
    styleTitle: 'Peacock-Teal Mod Suit',
    standeeSheetUrl: './assets/v12/standees/standee_you_female_a_4pose.webp',
    portraitUrl: './assets/v12/portraits/portrait_female_a.webp',
    accentHex: '#008B94',
  },
  female_b: {
    characterId: 'female_b',
    gender: 'FEMALE',
    genderLabel: '♀ FEMALE',
    givenName: 'Clara',
    styleTitle: 'Harvest-Gold & Cat-Eye',
    standeeSheetUrl: './assets/v12/standees/standee_you_female_b_4pose.webp',
    portraitUrl: './assets/v12/portraits/portrait_female_b.webp',
    accentHex: '#F2A922',
  },
  male_a: {
    characterId: 'male_a',
    gender: 'MALE',
    genderLabel: '♂ MALE',
    givenName: 'Arthur',
    styleTitle: 'Camel Sportcoat & Club Tie',
    standeeSheetUrl: './assets/v10/standees/standee_you_4pose.webp',
    portraitUrl: './assets/v12/portraits/portrait_male_a.webp',
    accentHex: '#D9820B',
  },
  male_b: {
    characterId: 'male_b',
    gender: 'MALE',
    genderLabel: '♂ MALE',
    givenName: 'Marcus',
    styleTitle: 'Cobalt Blazer & Browlines',
    standeeSheetUrl: './assets/v12/standees/standee_you_male_b_4pose.webp',
    portraitUrl: './assets/v12/portraits/portrait_male_b.webp',
    accentHex: '#1746A2',
  },
};

export const ALL_CONTESTANT_CHARACTER_IDS_V12: readonly ContestantCharacterIdV12[] = [
  'female_a',
  'female_b',
  'male_a',
  'male_b',
] as const;

export interface ContestantProfileV12 {
  readonly characterId: ContestantCharacterIdV12;
  readonly gender: ContestantGenderV12;
  readonly customName: string;
  readonly hasCustomized: boolean;
}

export interface ResolvedContestantProfileV12 extends ContestantProfileV12 {
  readonly displayName: string;
  readonly isCustomNamed: boolean;
  readonly standeeSheetUrl: string;
  readonly portraitUrl: string;
  readonly genderLabel: string;
  readonly givenName: string;
  readonly styleTitle: string;
  readonly accentHex: string;
}

export interface ContestantProfilePatchV12 {
  readonly characterId?: ContestantCharacterIdV12;
  readonly gender?: ContestantGenderV12;
  readonly customName?: string;
  readonly hasCustomized?: boolean;
}

type ContestantProfileListenerV12 = (profile: ResolvedContestantProfileV12) => void;

const listenersV12 = new Set<ContestantProfileListenerV12>();
let cachedProfileV12: ContestantProfileV12 | null = null;

export function isValidContestantCharacterIdV12(val: unknown): val is ContestantCharacterIdV12 {
  return val === 'female_a' || val === 'female_b' || val === 'male_a' || val === 'male_b';
}

/**
 * Sanitizes custom player nameplate text:
 * - Strips control characters & collapses whitespace
 * - Caps strictly at 12 characters (`maxLength = 12`)
 * - Treats untyped `'YOU'` placeholder as empty custom string unless explicitly typed
 */
export function sanitizeContestantNameV12(raw: unknown, preserveLiveTrailingSpace = false): string {
  if (typeof raw !== 'string') return '';
  const cleaned = raw
    .replace(/[\u0000-\u001F\u007F<>]/g, '')
    .replace(/\s+/g, ' ');
  const trimmed = preserveLiveTrailingSpace ? cleaned.replace(/^\s+/, '') : cleaned.trim();
  return trimmed.slice(0, CONTESTANT_NAME_MAX_LEN_V12);
}

export function createDefaultContestantProfileV12(): ContestantProfileV12 {
  return {
    characterId: 'male_a',
    gender: 'MALE',
    customName: '',
    hasCustomized: false,
  };
}

export function loadContestantProfileV12(): ContestantProfileV12 {
  if (cachedProfileV12) {
    // Re-check localStorage in case an E2E harness mutated or cleared storage directly
    try {
      const raw = window.localStorage.getItem(CONTESTANT_PROFILE_STORAGE_KEY_V12);
      if (!raw) {
        cachedProfileV12 = createDefaultContestantProfileV12();
        return cachedProfileV12;
      }
    } catch {
      return cachedProfileV12;
    }
  }
  try {
    const raw = window.localStorage.getItem(CONTESTANT_PROFILE_STORAGE_KEY_V12);
    if (!raw) {
      cachedProfileV12 = createDefaultContestantProfileV12();
      return cachedProfileV12;
    }
    const parsed = JSON.parse(raw) as Partial<ContestantProfileV12> | null;
    const characterId: ContestantCharacterIdV12 = isValidContestantCharacterIdV12(
      parsed?.characterId,
    )
      ? parsed.characterId
      : parsed?.gender === 'FEMALE'
        ? 'female_a'
        : 'male_a';
    const spec = CONTESTANT_CHARACTER_SPECS_V12[characterId];
    const sanitizedName = sanitizeContestantNameV12(parsed?.customName ?? '');
    const normalizedCustomName =
      sanitizedName.toUpperCase() === 'YOU' && !parsed?.hasCustomized ? '' : sanitizedName;
    cachedProfileV12 = {
      characterId,
      gender: spec.gender,
      customName: normalizedCustomName,
      hasCustomized: Boolean(
        parsed?.hasCustomized || characterId !== 'male_a' || normalizedCustomName.length > 0,
      ),
    };
    return cachedProfileV12;
  } catch {
    cachedProfileV12 = createDefaultContestantProfileV12();
    return cachedProfileV12;
  }
}

export function resolveContestantProfileV12(
  profile: ContestantProfileV12 = loadContestantProfileV12(),
): ResolvedContestantProfileV12 {
  const spec =
    CONTESTANT_CHARACTER_SPECS_V12[profile.characterId] ?? CONTESTANT_CHARACTER_SPECS_V12.male_a;
  const cleanName = sanitizeContestantNameV12(profile.customName).toUpperCase();
  const displayName = cleanName.length > 0 ? cleanName : 'YOU';
  return {
    characterId: spec.characterId,
    gender: spec.gender,
    customName: cleanName,
    hasCustomized: profile.hasCustomized,
    displayName,
    isCustomNamed: cleanName.length > 0 && cleanName !== 'YOU',
    standeeSheetUrl: spec.standeeSheetUrl,
    portraitUrl: spec.portraitUrl,
    genderLabel: spec.genderLabel,
    givenName: spec.givenName,
    styleTitle: spec.styleTitle,
    accentHex: spec.accentHex,
  };
}

export function getStandeeSheetUrlV12(profile?: ContestantProfileV12): string {
  return resolveContestantProfileV12(profile).standeeSheetUrl;
}

export function getContestantPortraitUrlV12(profile?: ContestantProfileV12): string {
  return resolveContestantProfileV12(profile).portraitUrl;
}

export function getContestantDisplayNameV12(profile?: ContestantProfileV12): string {
  return resolveContestantProfileV12(profile).displayName;
}

export function getContestantGenderLabelV12(profile?: ContestantProfileV12): string {
  return resolveContestantProfileV12(profile).genderLabel;
}

export function getContestantStyleTitleV12(profile?: ContestantProfileV12): string {
  return resolveContestantProfileV12(profile).styleTitle;
}

/**
 * Resolves a lazy runtime asset URL (`assets/v12/...`) against `document.baseURI`
 * so CSS custom properties (`--ws12-*`) evaluated inside `dist/assets/*.css` never
 * double-prepend `assets/assets/...`.
 */
export function resolveV12CssUrl(relPath: string): string {
  const clean = relPath.replace(/^\.?\//, '');
  if (typeof document !== 'undefined' && document.baseURI) {
    try {
      return `url("${new URL(clean, document.baseURI).toString()}")`;
    } catch {
      // Fallback below
    }
  }
  return `url("./${clean}")`;
}

function notifyContestantListenersV12(resolved: ResolvedContestantProfileV12): void {
  listenersV12.forEach((fn) => {
    try {
      fn(resolved);
    } catch {
      // Isolate listener errors
    }
  });
}

export function saveContestantProfileV12(
  patch: ContestantProfilePatchV12,
): ResolvedContestantProfileV12 {
  const prev = loadContestantProfileV12();
  let nextCharId: ContestantCharacterIdV12 = prev.characterId;

  if (patch.characterId && isValidContestantCharacterIdV12(patch.characterId)) {
    nextCharId = patch.characterId;
  } else if (patch.gender && patch.gender !== CONTESTANT_CHARACTER_SPECS_V12[nextCharId].gender) {
    nextCharId = patch.gender === 'FEMALE' ? 'female_a' : 'male_a';
  }

  const spec = CONTESTANT_CHARACTER_SPECS_V12[nextCharId];
  const nextName =
    patch.customName !== undefined
      ? sanitizeContestantNameV12(patch.customName).toUpperCase()
      : prev.customName;

  const nextState: ContestantProfileV12 = {
    characterId: nextCharId,
    gender: spec.gender,
    customName: nextName,
    hasCustomized:
      patch.hasCustomized !== undefined
        ? patch.hasCustomized
        : Boolean(prev.hasCustomized || nextCharId !== 'male_a' || nextName.length > 0),
  };

  cachedProfileV12 = nextState;
  try {
    window.localStorage.setItem(CONTESTANT_PROFILE_STORAGE_KEY_V12, JSON.stringify(nextState));
  } catch {
    // Ignore quota/sandbox errors
  }

  const resolved = resolveContestantProfileV12(nextState);
  notifyContestantListenersV12(resolved);
  return resolved;
}

export function resetContestantProfileV12(): ResolvedContestantProfileV12 {
  const def = createDefaultContestantProfileV12();
  cachedProfileV12 = def;
  try {
    window.localStorage.removeItem(CONTESTANT_PROFILE_STORAGE_KEY_V12);
  } catch {
    // Ignore storage errors
  }
  const resolved = resolveContestantProfileV12(def);
  notifyContestantListenersV12(resolved);
  return resolved;
}

export function subscribeContestantProfileV12(
  listener: ContestantProfileListenerV12,
): () => void {
  listenersV12.add(listener);
  return () => {
    listenersV12.delete(listener);
  };
}

// ============================================================================
// REUSABLE 1966 STUDIO 6A CONTESTANT REGISTRATION DESK & CASTING MODAL
// ============================================================================

export interface MountContestantDeskOptionsV12 {
  /** Compact mode for Cold Open Beat 0 (`useDivButtons: true` avoids hijacking `.ws66-theater-stage button` E2E queries). */
  readonly compactBeat0?: boolean;
  readonly onTapSfx?: () => void;
  readonly onProfileChanged?: (profile: ResolvedContestantProfileV12) => void;
}

export interface MountedContestantDeskHandleV12 {
  readonly rootEl: HTMLElement;
  readonly inputEl: HTMLInputElement;
  dispose(): void;
}

const POSE_QUADRANTS_V12: readonly { label: string; pos: string }[] = [
  { label: 'POISED', pos: '0% 0%' },
  { label: 'CONFIDENT', pos: '100% 0%' },
  { label: 'VICTORY!', pos: '0% 100%' },
  { label: 'SURPRISED', pos: '100% 100%' },
];

/**
 * Mounts the interactive 1966 Studio 6A Contestant Registration Desk:
 * - Gender Filter / Quick Toggle (`♀ FEMALE` | `♂ MALE` | `ALL 4`)
 * - 4 Interactive Gouache Character Portrait Cards (`data-contestant-id="female_a|female_b|male_a|male_b"`, `>= 48x48px`)
 * - Live Animated 4-Pose Standee Reaction Preview
 * - `"HELLO, I'M ON THE AIR"` Split-Flap Nameplate Input (`data-role="contestant-name-input"`, `maxlength="12"`)
 */
export function mountContestantRegistrationDeskV12(
  host: HTMLElement,
  opts: MountContestantDeskOptionsV12 = {},
): MountedContestantDeskHandleV12 {
  const compact = Boolean(opts.compactBeat0);
  let activeFilter: ContestantGenderFilterV12 = 'ALL';
  let poseIdx = 0;

  const desk = document.createElement('div');
  desk.className = `ws12-casting-desk ${compact ? 'is-compact-beat0' : 'is-modal-full'}`;
  desk.setAttribute('data-role', 'contestant-registration-desk');

  // Top Header + Gender Quick Toggle Row
  const topRow = document.createElement('div');
  topRow.className = 'ws12-casting-top-row';

  const badgeTitle = document.createElement('div');
  badgeTitle.className = 'ws12-casting-desk-kicker';
  badgeTitle.textContent = compact
    ? '🪪 CONTESTANT SIGN-IN · PICK LOOK & NAME'
    : '🪪 STUDIO 6A CONTESTANT CREDENTIAL & NAMEPLATE';

  const filterBar = document.createElement('div');
  filterBar.className = 'ws12-gender-filter-bar';
  filterBar.setAttribute('role', 'group');
  filterBar.setAttribute('aria-label', 'Filter contestants by gender');

  const filterSpecs: readonly { id: ContestantGenderFilterV12; label: string }[] = [
    { id: 'FEMALE', label: '♀ FEMALE' },
    { id: 'MALE', label: '♂ MALE' },
    { id: 'ALL', label: 'ALL 4' },
  ];

  const filterEls = new Map<ContestantGenderFilterV12, HTMLElement>();
  const makeInteractivePill = (tag: 'button' | 'div'): HTMLElement => {
    if (tag === 'button') {
      const b = document.createElement('button');
      b.type = 'button';
      return b;
    }
    const d = document.createElement('div');
    d.setAttribute('role', 'button');
    d.tabIndex = 0;
    d.addEventListener('keydown', (ev) => {
      if (ev.key === 'Enter' || ev.key === ' ') {
        ev.preventDefault();
        ev.stopPropagation();
        d.click();
      }
    });
    return d;
  };

  const interactiveTag: 'button' | 'div' = compact ? 'div' : 'button';

  for (const f of filterSpecs) {
    const pill = makeInteractivePill(interactiveTag);
    pill.className = 'ws12-gender-pill';
    pill.setAttribute('data-gender-filter', f.id);
    pill.textContent = f.label;
    pill.addEventListener('click', (ev) => {
      ev.stopPropagation();
      opts.onTapSfx?.();
      activeFilter = f.id;
      const cur = resolveContestantProfileV12();
      if (f.id === 'FEMALE' && cur.gender !== 'FEMALE') {
        const next = saveContestantProfileV12({ characterId: 'female_a' });
        opts.onProfileChanged?.(next);
      } else if (f.id === 'MALE' && cur.gender !== 'MALE') {
        const next = saveContestantProfileV12({ characterId: 'male_a' });
        opts.onProfileChanged?.(next);
      }
      poseIdx = 1; // Confident reaction flash!
      syncDeskUi();
    });
    filterEls.set(f.id, pill);
    filterBar.appendChild(pill);
  }

  topRow.append(badgeTitle, filterBar);

  // Middle Grid: Live Animated Reaction Monitor + 4 Gouache Character Cards
  const middleRow = document.createElement('div');
  middleRow.className = 'ws12-casting-middle-row';

  const previewBox = document.createElement('div');
  previewBox.className = 'ws12-casting-live-preview';
  previewBox.setAttribute('data-role', 'contestant-reaction-preview');

  const previewSprite = document.createElement('div');
  previewSprite.className = 'ws12-casting-preview-sprite';

  const previewTag = document.createElement('div');
  previewTag.className = 'ws12-casting-preview-pose-tag';
  previewBox.append(previewSprite, previewTag);

  previewBox.addEventListener('click', (ev) => {
    ev.stopPropagation();
    opts.onTapSfx?.();
    poseIdx = (poseIdx + 1) % POSE_QUADRANTS_V12.length;
    syncPreviewPose();
  });

  const cardsGrid = document.createElement('div');
  cardsGrid.className = 'ws12-casting-cards-grid';

  const cardEls = new Map<ContestantCharacterIdV12, HTMLElement>();
  for (const id of ALL_CONTESTANT_CHARACTER_IDS_V12) {
    const spec = CONTESTANT_CHARACTER_SPECS_V12[id];
    const card = makeInteractivePill(interactiveTag);
    card.className = 'ws12-char-card';
    card.setAttribute('data-contestant-id', id);
    card.setAttribute('data-gender', spec.gender);
    card.setAttribute('aria-label', `${spec.givenName} (${spec.genderLabel}) — ${spec.styleTitle}`);

    const avatar = document.createElement('div');
    avatar.className = 'ws12-char-card-portrait';
    avatar.style.backgroundImage = `url("${spec.portraitUrl}")`;

    const metaWrap = document.createElement('div');
    metaWrap.className = 'ws12-char-card-meta';

    const nameSpan = document.createElement('span');
    nameSpan.className = 'ws12-char-card-name';
    nameSpan.textContent = `${spec.gender === 'FEMALE' ? '♀' : '♂'} ${spec.givenName.toUpperCase()}`;

    const styleSpan = document.createElement('span');
    styleSpan.className = 'ws12-char-card-style';
    styleSpan.textContent = spec.styleTitle;

    metaWrap.append(nameSpan, styleSpan);
    card.append(avatar, metaWrap);

    card.addEventListener('click', (ev) => {
      ev.stopPropagation();
      opts.onTapSfx?.();
      poseIdx = 2; // Celebrate pose (0% 100% VICTORY!) when picked!
      const updated = saveContestantProfileV12({ characterId: id });
      opts.onProfileChanged?.(updated);
      syncDeskUi();
    });

    cardEls.set(id, card);
    cardsGrid.appendChild(card);
  }

  middleRow.append(previewBox, cardsGrid);

  // Bottom Row: "HELLO, I'M ON THE AIR" Split-Flap Nameplate Input
  const nameplateRow = document.createElement('label');
  nameplateRow.className = 'ws12-nameplate-bar';

  const nameplatePrefix = document.createElement('span');
  nameplatePrefix.className = 'ws12-nameplate-kicker';
  nameplatePrefix.textContent = "HELLO, I'M ON THE AIR:";

  const inputWrap = document.createElement('div');
  inputWrap.className = 'ws12-nameplate-input-wrap';

  const nameInput = document.createElement('input');
  nameInput.type = 'text';
  nameInput.className = 'ws12-nameplate-input';
  nameInput.setAttribute('data-role', 'contestant-name-input');
  nameInput.maxLength = CONTESTANT_NAME_MAX_LEN_V12;
  nameInput.placeholder = 'TYPE YOUR NAME...';
  nameInput.autocomplete = 'off';
  nameInput.spellcheck = false;
  nameInput.setAttribute('aria-label', 'Contestant podium nameplate (up to 12 characters)');

  const initialResolved = resolveContestantProfileV12();
  nameInput.value = initialResolved.customName;

  const countBadge = document.createElement('span');
  countBadge.className = 'ws12-nameplate-count';

  const updateCountBadge = (val: string): void => {
    const clean = val.trim();
    countBadge.textContent = clean.length > 0 ? `${clean.length}/12` : 'PODIUM: YOU';
  };
  updateCountBadge(nameInput.value);

  const stopKeyHotkeys = (ev: KeyboardEvent): void => {
    ev.stopPropagation();
  };
  nameInput.addEventListener('keydown', stopKeyHotkeys);
  nameInput.addEventListener('keyup', stopKeyHotkeys);
  nameInput.addEventListener('keypress', stopKeyHotkeys);

  const handleNameEdit = (preserveTrailingSpace: boolean): void => {
    const sanitized = sanitizeContestantNameV12(nameInput.value, preserveTrailingSpace).toUpperCase();
    if (nameInput.value !== sanitized) {
      const pos = nameInput.selectionStart ?? sanitized.length;
      nameInput.value = sanitized;
      try {
        nameInput.setSelectionRange(pos, pos);
      } catch {
        // Ignore selection errors
      }
    }
    updateCountBadge(sanitized);
    const updated = saveContestantProfileV12({ customName: sanitized.trim() });
    opts.onProfileChanged?.(updated);
    syncPreviewPose();
  };

  nameInput.addEventListener('input', () => handleNameEdit(true));
  nameInput.addEventListener('change', () => handleNameEdit(false));

  inputWrap.append(nameInput, countBadge);
  nameplateRow.append(nameplatePrefix, inputWrap);

  desk.append(topRow, middleRow, nameplateRow);
  host.appendChild(desk);

  const syncPreviewPose = (): void => {
    const cur = resolveContestantProfileV12();
    const q = POSE_QUADRANTS_V12[poseIdx % POSE_QUADRANTS_V12.length];
    previewSprite.style.backgroundImage = `url("${cur.standeeSheetUrl}")`;
    previewSprite.style.backgroundPosition = q.pos;
    previewTag.textContent = `${cur.displayName} · ${q.label}`;
  };

  const syncDeskUi = (): void => {
    const cur = resolveContestantProfileV12();
    filterEls.forEach((el, fId) => {
      const active = fId === activeFilter;
      el.classList.toggle('is-active', active);
      el.setAttribute('aria-pressed', active ? 'true' : 'false');
    });
    cardEls.forEach((card, id) => {
      const spec = CONTESTANT_CHARACTER_SPECS_V12[id];
      const selected = cur.characterId === id;
      const dimmed = activeFilter !== 'ALL' && spec.gender !== activeFilter;
      card.classList.toggle('is-selected', selected);
      card.classList.toggle('is-filter-dimmed', dimmed);
      card.setAttribute('aria-pressed', selected ? 'true' : 'false');
    });
    if (document.activeElement !== nameInput && nameInput.value !== cur.customName) {
      nameInput.value = cur.customName;
      updateCountBadge(cur.customName);
    }
    syncPreviewPose();
  };

  syncDeskUi();

  const poseTimer = window.setInterval(() => {
    if (!desk.isConnected) return;
    poseIdx = (poseIdx + 1) % POSE_QUADRANTS_V12.length;
    syncPreviewPose();
  }, 1900);

  const unsub = subscribeContestantProfileV12(() => {
    syncDeskUi();
  });

  return {
    rootEl: desk,
    inputEl: nameInput,
    dispose(): void {
      window.clearInterval(poseTimer);
      unsub();
      desk.remove();
    },
  };
}

export interface OpenContestantCastingModalOptionsV12 {
  readonly root?: HTMLElement;
  readonly onTapSfx?: () => void;
  readonly onConfirmSfx?: () => void;
  readonly onClose?: (profile: ResolvedContestantProfileV12) => void;
}

/**
 * Opens the dedicated 1966 Studio 6A Contestant Casting & Nameplate Modal
 * (accessible anytime in 1 tap from the Start Screen Hub Studio Pass or Options).
 */
export function openContestantCastingModalV12(
  opts: OpenContestantCastingModalOptionsV12 = {},
): Promise<ResolvedContestantProfileV12> {
  const mountRoot = opts.root ?? document.getElementById('ui-root') ?? document.body;
  const existing = mountRoot.querySelector('.ws12-casting-modal-backdrop');
  if (existing) existing.remove();

  return new Promise<ResolvedContestantProfileV12>((resolve) => {
    let closed = false;

    const backdrop = document.createElement('div');
    backdrop.className = 'ws12-casting-modal-backdrop';
    backdrop.setAttribute('role', 'dialog');
    backdrop.setAttribute('aria-modal', 'true');
    backdrop.setAttribute('aria-label', '1966 Studio 6A Contestant Casting Desk');

    const dialog = document.createElement('div');
    dialog.className = 'ws12-casting-modal-card';
    dialog.style.setProperty('--ws12-set-bg', resolveV12CssUrl('assets/v12/sweeps_championship_set.webp'));

    const header = document.createElement('div');
    header.className = 'ws12-casting-modal-header';
    header.innerHTML = `
      <div class="ws12-casting-modal-title-group">
        <span class="ws12-casting-modal-eyebrow">NBC / IBC STUDIO 6A · BURBANK &amp; 30 ROCK</span>
        <h2 class="ws12-casting-modal-title">CONTESTANT STUDIO PASS</h2>
      </div>
    `;

    const closeX = document.createElement('button');
    closeX.type = 'button';
    closeX.className = 'ws12-casting-close-x';
    closeX.setAttribute('data-action', 'close-contestant-desk-x');
    closeX.setAttribute('aria-label', 'Close Contestant Desk');
    closeX.textContent = '✕';
    header.appendChild(closeX);

    const body = document.createElement('div');
    body.className = 'ws12-casting-modal-body';

    const deskHandle = mountContestantRegistrationDeskV12(body, {
      compactBeat0: false,
      onTapSfx: opts.onTapSfx,
    });

    const footer = document.createElement('div');
    footer.className = 'ws12-casting-modal-footer';

    const resetBtn = document.createElement('button');
    resetBtn.type = 'button';
    resetBtn.className = 'ws12-casting-reset-btn';
    resetBtn.setAttribute('data-action', 'reset-contestant-profile');
    resetBtn.textContent = "↺ DEFAULT ('YOU')";
    resetBtn.addEventListener('click', () => {
      opts.onTapSfx?.();
      resetContestantProfileV12();
      deskHandle.inputEl.value = '';
    });

    const stampBtn = document.createElement('button');
    stampBtn.type = 'button';
    stampBtn.className = 'ws12-casting-stamp-btn';
    stampBtn.setAttribute('data-action', 'close-contestant-desk');
    stampBtn.textContent = '🪪 STAMP STUDIO PASS ✓';

    footer.append(resetBtn, stampBtn);
    dialog.append(header, body, footer);
    backdrop.appendChild(dialog);
    mountRoot.appendChild(backdrop);

    const finish = (): void => {
      if (closed) return;
      closed = true;
      window.removeEventListener('keydown', onEscKey);
      deskHandle.dispose();
      backdrop.remove();
      const finalResolved = resolveContestantProfileV12();
      opts.onClose?.(finalResolved);
      resolve(finalResolved);
    };

    const onEscKey = (ev: KeyboardEvent): void => {
      if (ev.key === 'Escape' && document.activeElement !== deskHandle.inputEl) {
        ev.preventDefault();
        opts.onTapSfx?.();
        finish();
      }
    };
    window.addEventListener('keydown', onEscKey);

    closeX.addEventListener('click', () => {
      opts.onTapSfx?.();
      finish();
    });
    stampBtn.addEventListener('click', () => {
      opts.onConfirmSfx?.();
      saveContestantProfileV12({ hasCustomized: true });
      finish();
    });
    backdrop.addEventListener('click', (ev) => {
      if (ev.target === backdrop) {
        opts.onTapSfx?.();
        finish();
      }
    });
  });
}
