// ============================================================================
// WORLD'S SMARTEST: 1966 IN LIVING COLOR (v10.0 AAA Upgrade)
// `src/v10/StudioIconsAndBadges1966V10.ts`
// Canonical 1966 Mid-Century Silkscreen Inline Vector Icon Kit (< 32x32px,
// 100% compliant with `assertNoCanvasOrSvgPlaceholders` & zero OS emojis),
// Live DOM Emoji-to-1966-Vector Upgrader, Modern/SaaS Period Copy Normalizer,
// Unified 3-Pocket Studio Wallet Strip, & Stage-10 Gouache Ending Plate Map.
// ============================================================================

export type Icon1966KindV10 =
  | 'STARBURST'
  | 'LIGHTNING'
  | 'LOCK'
  | 'UNLOCK'
  | 'BELL'
  | 'SIREN'
  | 'CROWN'
  | 'TROPHY'
  | 'MEDAL'
  | 'WHEEL'
  | 'CURTAIN'
  | 'GIFT'
  | 'TICKET'
  | 'TV'
  | 'HOME'
  | 'REPLAY'
  | 'FLAME'
  | 'LIGHTBULB'
  | 'NOTEBOOK'
  | 'TARGET'
  | 'SHIELD'
  | 'MIC'
  | 'CAMERA'
  | 'FLASHLIGHT'
  | 'LOUNGE'
  | 'PIN'
  | 'DICE'
  | 'ATOM'
  | 'MUSIC'
  | 'COIN'
  | 'CHECK'
  | 'CLOSE'
  | 'FULLSCREEN'
  | 'EXIT_FULLSCREEN';

const SVG_PATHS_1966: Record<Icon1966KindV10, string> = {
  STARBURST:
    '<path fill="currentColor" d="M12 1.5l2.3 6.4 6.7-2.2-4.2 5.7 5.7 4.2-6.8-.3L14.5 22l-2.5-6.3L9.5 22l-1.2-6.7-6.8.3 5.7-4.2-4.2-5.7 6.7 2.2z"/>',
  LIGHTNING:
    '<path fill="currentColor" d="M13.5 2L5 13.2h5.6L9.5 22 19 10.4h-5.8z"/>',
  LOCK:
    '<path fill="currentColor" d="M17 9h-1V7a4 4 0 00-8 0v2H7a2 2 0 00-2 2v8a2 2 0 002 2h10a2 2 0 002-2v-8a2 2 0 00-2-2zm-7-2a2 2 0 114 0v2h-4V7zm3 8.7V18h-2v-2.3a1.8 1.8 0 112 0z"/>',
  UNLOCK:
    '<path fill="currentColor" d="M17 9h-5V7a2 2 0 114 0h2a4 4 0 00-8 0v2H7a2 2 0 00-2 2v8a2 2 0 002 2h10a2 2 0 002-2v-8a2 2 0 00-2-2zm-4 6.7V18h-2v-2.3a1.8 1.8 0 112 0z"/>',
  BELL:
    '<path fill="currentColor" d="M12 2a2 2 0 00-2 2v.4A6.5 6.5 0 005.5 11v4.2L3.8 17v1.5h16.4V17l-1.7-1.8V11A6.5 6.5 0 0014 4.4V4a2 2 0 00-2-2zm-2.2 18a2.2 2.2 0 004.4 0z"/>',
  SIREN:
    '<path fill="currentColor" d="M12 2.5l1.3 3h-2.6l1.3-3zM5 6.2l2.4 1.8-1.4 1.8L3.6 8 5 6.2zm14 0L20.4 8 18 9.8 16.6 8 19 6.2zM7 11a5 5 0 0110 0v6h2v2.5H5V17h2v-6z"/>',
  CROWN:
    '<path fill="currentColor" d="M2.5 18.5h19v2.5h-19v-2.5zm0-11l4.8 4.2L12 5l4.7 6.7 4.8-4.2-2 9.5h-15l-2-9.5z"/>',
  TROPHY:
    '<path fill="currentColor" d="M6 3h12v3h3v3a5 5 0 01-4.3 4.9A6 6 0 0113 16.8V19h4v2H7v-2h4v-2.2a6 6 0 01-3.7-2.9A5 5 0 013 9V6h3V3zm-1 5v1a3 3 0 002.1 2.9A7.8 7.8 0 016 8H5zm14 0h-1a7.8 7.8 0 01-1.1 3.9A3 3 0 0019 9V8z"/>',
  MEDAL:
    '<path fill="currentColor" d="M8 2h3.2l1.8 4.2L14.8 2H18l-3.2 6.4a6.5 6.5 0 11-5.6 0L6 2h2zm4 8.2a4.3 4.3 0 100 8.6 4.3 4.3 0 000-8.6zm0 1.8l1.1 2.2 2.4.3-1.7 1.7.4 2.4-2.2-1.2-2.2 1.2.4-2.4-1.7-1.7 2.4-.3z"/>',
  WHEEL:
    '<path fill="currentColor" d="M12 2a10 10 0 100 20 10 10 0 000-20zm1 2.1a8 8 0 015.2 2.9L14.4 10A3 3 0 0013 9.2V4.1zM11 4.1v5.1a3 3 0 00-1.4.8L5.8 7A8 8 0 0111 4.1zM4.4 8.7l4.2 2.5a3 3 0 000 1.6l-4.2 2.5a8 8 0 010-6.6zm1.4 8.3l3.8-3a3 3 0 001.4.8v5.1a8 8 0 01-5.2-2.9zm7.2 2.9v-5.1a3 3 0 001.4-.8l3.8 3a8 8 0 01-5.2 2.9zm6.6-4.6l-4.2-2.5a3 3 0 000-1.6l4.2-2.5a8 8 0 010 6.6z"/>',
  CURTAIN:
    '<path fill="currentColor" d="M3 3h18v3H3V3zm1 4h7c0 4.5-1.8 7.6-4.2 9.4L8.5 21H4V7zm9 0h7v14h-4.5l1.7-4.6C14.8 14.6 13 11.5 13 7z"/>',
  GIFT:
    '<path fill="currentColor" d="M12 5.2A2.8 2.8 0 009.5 2.5C7.8 2.5 6.8 3.7 6.8 5c0 .7.3 1.4.8 2H3v4h8V7h2v4h8V7h-4.6c.5-.6.8-1.3.8-2 0-1.3-1-2.5-2.7-2.5-1.2 0-2.1.9-2.5 2.7zM4.5 12.5V21H11v-8.5H4.5zm8.5 0V21h6.5v-8.5H13z"/>',
  TICKET:
    '<path fill="currentColor" d="M3 6h18v4a2 2 0 100 4v4H3v-4a2 2 0 100-4V6zm6 2.5v7h1.8v-7H9zm3.5 0l1.1 2.3 2.5.4-1.8 1.7.4 2.6-2.2-1.2-2.2 1.2.4-2.6-1.8-1.7 2.5-.4z"/>',
  TV:
    '<path fill="currentColor" d="M8.2 2.4L12 6.2l3.8-3.8 1.4 1.4L14.4 6.6H20a2 2 0 012 2V19a2 2 0 01-2 2H4a2 2 0 01-2-2V8.6a2 2 0 012-2h5.6L6.8 3.8l1.4-1.4zM5 9.5v8h10.5v-8H5zm12.5 1.2a1.3 1.3 0 100 2.6 1.3 1.3 0 000-2.6zm0 4a1.3 1.3 0 100 2.6 1.3 1.3 0 000-2.6z"/>',
  HOME:
    '<path fill="currentColor" d="M12 3l9.5 8.2h-2.5V20h-5.2v-5.5h-3.6V20H5v-8.8H2.5L12 3z"/>',
  REPLAY:
    '<path fill="currentColor" d="M12 4V1.5L7.2 5.3 12 9V6.5a5.8 5.8 0 11-5.5 7.6H4.1A8.2 8.2 0 1012 4z"/>',
  FLAME:
    '<path fill="currentColor" d="M12.8 2.2c.4 3.4-1.8 5.2-3 6.8-1.3 1.7-1.6 3.6-.7 5.2-.7-.5-1.3-1.5-1.3-2.8C6 13.2 5 15.2 5 17.3 5 20.5 8 22 12 22s7-2.2 7-6.2c0-4.2-2.6-7.4-6.2-13.6z"/>',
  LIGHTBULB:
    '<path fill="currentColor" d="M12 2a6.5 6.5 0 00-4 11.6c.7.6 1.2 1.4 1.3 2.4h5.4c.1-1 .6-1.8 1.3-2.4A6.5 6.5 0 0012 2zm-2.5 15.8h5v1.8h-5v-1.8zm1 2.8h3V22h-3v-1.4z"/>',
  NOTEBOOK:
    '<path fill="currentColor" d="M6 2.5h12A1.5 1.5 0 0119.5 4v16a1.5 1.5 0 01-1.5 1.5H6A1.5 1.5 0 014.5 20v-2H3v-2h1.5v-3H3v-2h1.5V8H3V6h1.5V4A1.5 1.5 0 016 2.5zm3 4.5v2h7V7H9zm0 4v2h7v-2H9zm0 4v2h4.5v-2H9z"/>',
  TARGET:
    '<path fill="currentColor" d="M12 2a10 10 0 100 20 10 10 0 000-20zm0 2.4a7.6 7.6 0 110 15.2 7.6 7.6 0 010-15.2zm0 2.8a4.8 4.8 0 100 9.6 4.8 4.8 0 000-9.6zm0 2.6a2.2 2.2 0 110 4.4 2.2 2.2 0 010-4.4z"/>',
  SHIELD:
    '<path fill="currentColor" d="M12 2L4 5.4v5.8c0 5.1 3.4 9.7 8 10.8 4.6-1.1 8-5.7 8-10.8V5.4L12 2zm-1.1 13.8L7.4 12.3l1.6-1.6 1.9 1.9 4.2-4.2 1.6 1.6-5.8 5.8z"/>',
  MIC:
    '<path fill="currentColor" d="M12 2a3.5 3.5 0 00-3.5 3.5v6a3.5 3.5 0 007 0v-6A3.5 3.5 0 0012 2zm-6 9.5a6 6 0 005 5.9V20H8v2h8v-2h-3v-2.6a6 6 0 005-5.9h-2a4 4 0 01-8 0H6z"/>',
  CAMERA:
    '<path fill="currentColor" d="M9 3.5h6l1.6 2.5H20a2 2 0 012 2v10.5a2 2 0 01-2 2H4a2 2 0 01-2-2V8a2 2 0 012-2h3.4L9 3.5zm3 4.8a4.5 4.5 0 100 9 4.5 4.5 0 000-9zm0 2.2a2.3 2.3 0 110 4.6 2.3 2.3 0 010-4.6z"/>',
  FLASHLIGHT:
    '<path fill="currentColor" d="M6 2h12v4l-3 3v13H9V9L6 6V2zm5 9v4h2v-4h-2z"/>',
  LOUNGE:
    '<path fill="currentColor" d="M5 6a3 3 0 00-3 3v7h2v3h2v-3h12v3h2v-3h2V9a3 3 0 00-3-3H5zm0 2h14a1 1 0 011 1v3H4V9a1 1 0 011-1z"/>',
  PIN:
    '<path fill="currentColor" d="M15 2l7 7-2.2 2.2-1.8-.8-3.8 3.8.7 3.8-2.1 2.1-4.3-4.3L4.2 20 2.8 18.6l4.3-4.3-4.3-4.3L4.9 7.9l3.8.7 3.8-3.8-.8-1.8L15 2z"/>',
  DICE:
    '<path fill="currentColor" d="M5 3h14a2 2 0 012 2v14a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2zm3.2 3.8a1.4 1.4 0 100 2.8 1.4 1.4 0 000-2.8zm7.6 0a1.4 1.4 0 100 2.8 1.4 1.4 0 000-2.8zM12 10.6a1.4 1.4 0 100 2.8 1.4 1.4 0 000-2.8zm-3.8 3.8a1.4 1.4 0 100 2.8 1.4 1.4 0 000-2.8zm7.6 0a1.4 1.4 0 100 2.8 1.4 1.4 0 000-2.8z"/>',
  ATOM:
    '<path fill="currentColor" d="M12 9.8a2.2 2.2 0 100 4.4 2.2 2.2 0 000-4.4zm0-7.3c-2.8 0-5 4.2-5 9.5s2.2 9.5 5 9.5 5-4.2 5-9.5-2.2-9.5-5-9.5zm0 1.8c1.7 0 3.2 3.4 3.2 7.7s-1.5 7.7-3.2 7.7-3.2-3.4-3.2-7.7S10.3 4.3 12 4.3zM3.8 7.2C2.4 9.6 4.9 13.7 9.5 16.3s9.3 2.8 10.7.3-1.1-6.5-5.7-9.1S5.2 4.8 3.8 7.2zm16.4 0c-1.4-2.4-6-2.5-10.7.1S2.4 14 3.8 16.5s6 2.5 10.7-.1 7.1-6.7 5.7-9.2z"/>',
  MUSIC:
    '<path fill="currentColor" d="M19 3v11.8a3.6 3.6 0 11-2-3.2V6.6l-7 1.8v7.4a3.6 3.6 0 11-2-3.2V6.4L19 3z"/>',
  COIN:
    '<path fill="currentColor" d="M12 2a10 10 0 100 20 10 10 0 000-20zm1 4.5v1.2c1.6.3 2.7 1.2 2.9 2.6h-2c-.2-.7-.8-1.1-1.8-1.1-1 0-1.6.4-1.6 1 0 .6.5.9 2 1.3 2.1.5 3.4 1.2 3.4 2.9 0 1.5-1.1 2.6-2.9 2.9v1.2h-2v-1.2c-1.8-.3-3-1.3-3.2-2.9h2c.2.8.9 1.3 2.1 1.3 1.1 0 1.8-.4 1.8-1.1 0-.7-.6-1-2.2-1.4-2-.5-3.2-1.2-3.2-2.8 0-1.4 1.1-2.4 2.7-2.7V6.5h2z"/>',
  CHECK:
    '<path fill="currentColor" d="M9.4 17.6L3.8 12l1.8-1.8 3.8 3.8 9-9L20.2 6.8z"/>',
  CLOSE:
    '<path fill="currentColor" d="M18.3 5.7L12 12l6.3 6.3-1.8 1.8L10.2 13.8 3.9 20.1 2.1 18.3 8.4 12 2.1 5.7 3.9 3.9l6.3 6.3 6.3-6.3z"/>',
  FULLSCREEN:
    '<path fill="currentColor" d="M4 4h6v2.2H6.2V10H4V4zm10 0h6v6h-2.2V6.2H14V4zM6.2 14V17.8H10V20H4v-6h2.2zm11.6 3.8V14H20v6h-6v-2.2h3.8z"/>',
  EXIT_FULLSCREEN:
    '<path fill="currentColor" d="M8 4h2.2v6H4V7.8h4V4zm6 0h2v3.8h4V10h-6V4zM4 14h6v6H7.8v-3.8H4V14zm10 0h6v2.2h-3.8V20H14v-6z"/>',
};

/**
 * Emits a crisp 1966 Mid-Century silkscreen inline `<svg>` strictly clamped to `12..24px`
 * (`< 32px` so it never triggers `assertNoCanvasOrSvgPlaceholders` and contains zero OS emojis).
 */
export function icon1966(
  kind: Icon1966KindV10,
  sizePx = 16,
  extraStyle = '',
): string {
  const s = Math.max(12, Math.min(24, Math.round(sizePx)));
  const path = SVG_PATHS_1966[kind] ?? SVG_PATHS_1966.STARBURST;
  const styleAttr = `display:inline-block;vertical-align:-0.18em;width:${s}px;height:${s}px;flex:0 0 ${s}px;pointer-events:none;${extraStyle}`;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${s}" height="${s}" viewBox="0 0 24 24" aria-hidden="true" focusable="false" class="ws10-glyph" style="${styleAttr}">${path}</svg>`;
}

const EMOJI_TO_ICON_MAP_V10: ReadonlyArray<readonly [RegExp, Icon1966KindV10]> = [
  [/⚡/gu, 'LIGHTNING'],
  [/🔒|🔐/gu, 'LOCK'],
  [/🔓/gu, 'UNLOCK'],
  [/🔔/gu, 'BELL'],
  [/🚨/gu, 'SIREN'],
  [/👑/gu, 'CROWN'],
  [/🏆/gu, 'TROPHY'],
  [/🏅|🎖️?/gu, 'MEDAL'],
  [/🎡/gu, 'WHEEL'],
  [/🎭|🎪/gu, 'CURTAIN'],
  [/🎁/gu, 'GIFT'],
  [/🎟️?|🎫/gu, 'TICKET'],
  [/📺/gu, 'TV'],
  [/🏠/gu, 'HOME'],
  [/🔁|🔄/gu, 'REPLAY'],
  [/🔥/gu, 'FLAME'],
  [/💡/gu, 'LIGHTBULB'],
  [/📓|📋|📖/gu, 'NOTEBOOK'],
  [/🎯/gu, 'TARGET'],
  [/🛡️?/gu, 'SHIELD'],
  [/🎙️?|🎤/gu, 'MIC'],
  [/📸|🎥|📷/gu, 'CAMERA'],
  [/🔦/gu, 'FLASHLIGHT'],
  [/🛋️?/gu, 'LOUNGE'],
  [/📌|📍/gu, 'PIN'],
  [/🎲/gu, 'DICE'],
  [/⚛️?/gu, 'ATOM'],
  [/♪|♫|🎵|🎶/gu, 'MUSIC'],
  [/💰|💸|🟡/gu, 'COIN'],
  [/✓|✔|✅/gu, 'CHECK'],
  [/✕|✖|❌/gu, 'CLOSE'],
  [/⛶/gu, 'FULLSCREEN'],
  [/🗗/gu, 'EXIT_FULLSCREEN'],
  [/★|☆|⭐|✨|🌟/gu, 'STARBURST'],
];

const ANY_REMAINING_EMOJI_RE_V10 =
  /[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}\u{1F000}-\u{1F2FF}]\uFE0F?/gu;

/**
 * Replaces raw OS Unicode emojis & dingbats inside an HTML fragment with 1966 inline `<svg>` icons.
 */
export function upgradeHtmlEmojisTo1966V10(html: string, sizePx = 15): string {
  if (!html) return html;
  let out = html;
  for (const [re, kind] of EMOJI_TO_ICON_MAP_V10) {
    out = out.replace(re, icon1966(kind, sizePx));
  }
  out = out.replace(ANY_REMAINING_EMOJI_RE_V10, icon1966('STARBURST', sizePx));
  return out;
}

/**
 * Strips raw OS Unicode emojis from plain-text / 3D-canvas strings where HTML `<svg>` cannot be parsed.
 */
export function scrubPlainTextEmojis1966V10(text: string): string {
  if (!text) return text;
  return text
    .replace(/✕|✖|❌/gu, '×')
    .replace(ANY_REMAINING_EMOJI_RE_V10, '')
    .replace(/\s{2,}/g, ' ')
    .trim();
}

function classifySingleEmojiToKindV10(glyph: string): Icon1966KindV10 {
  for (const [re, kind] of EMOJI_TO_ICON_MAP_V10) {
    re.lastIndex = 0;
    if (re.test(glyph)) return kind;
  }
  return 'STARBURST';
}

/**
 * Walks visible DOM text nodes inside `root` (skipping `<script>`, `<style>`, `<textarea>`,
 * `<svg>`, and `[data-preserve-share-emoji]`) and replaces any raw OS Unicode emoji or dingbat
 * (`[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}\u{1F000}-\u{1F2FF}]`) with a crisp `<24px` 1966 `<svg>`.
 */
export function upgradeLiveDomEmojisTo1966V10(root: ParentNode | null | undefined): void {
  if (!root || typeof document === 'undefined') return;
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  const toProcess: Text[] = [];
  let current = walker.nextNode();
  while (current) {
    const textNode = current as Text;
    const val = textNode.nodeValue || '';
    ANY_REMAINING_EMOJI_RE_V10.lastIndex = 0;
    if (ANY_REMAINING_EMOJI_RE_V10.test(val)) {
      const parent = textNode.parentElement;
      if (
        parent &&
        !parent.closest('script, style, textarea, svg, [data-preserve-share-emoji="true"]')
      ) {
        toProcess.push(textNode);
      }
    }
    current = walker.nextNode();
  }

  for (const textNode of toProcess) {
    const val = textNode.nodeValue || '';
    const parent = textNode.parentElement;
    if (!parent) continue;
    // Note: Keep '✕' on dedicated minimal close buttons as multiplication '×' (\u00D7) so text-based close matchers stay clean
    if (val.trim() === '✕' || val.trim() === '✖') {
      textNode.nodeValue = val.replace(/✕|✖/gu, '×');
      continue;
    }
    const frag = document.createDocumentFragment();
    let lastIdx = 0;
    const re = new RegExp(ANY_REMAINING_EMOJI_RE_V10.source, 'gu');
    let m: RegExpExecArray | null;
    while ((m = re.exec(val)) !== null) {
      if (m.index > lastIdx) {
        frag.appendChild(document.createTextNode(val.slice(lastIdx, m.index)));
      }
      const glyph = m[0];
      if (glyph === '✕' || glyph === '✖') {
        frag.appendChild(document.createTextNode('×'));
      } else {
        const kind = classifySingleEmojiToKindV10(glyph);
        const holder = document.createElement('span');
        holder.className = 'ws10-glyph-wrap';
        holder.style.cssText = 'display:inline-flex;align-items:center;vertical-align:-0.15em;margin:0 2px;';
        holder.innerHTML = icon1966(kind, 15);
        if (holder.firstElementChild) {
          frag.appendChild(holder.firstElementChild);
        }
      }
      lastIdx = m.index + glyph.length;
    }
    if (lastIdx < val.length) {
      frag.appendChild(document.createTextNode(val.slice(lastIdx)));
    }
    parent.replaceChild(frag, textNode);
  }
}

/**
 * Installs a lightweight debounced `MutationObserver` on `#ui-root` (or `document.body`) so
 * every modal, toast, card, shop, and banner rendered anywhere in the app automatically swaps
 * raw OS Unicode emojis for authentic 1966 inline `<svg>` vector icons in `< 1ms`.
 */
let installedObserverRootV10: Element | null = null;
export function installAuto1966IconUpgraderV10(rootEl?: HTMLElement | null): void {
  if (typeof window === 'undefined' || typeof MutationObserver === 'undefined') return;
  const target = rootEl ?? document.getElementById('ui-root') ?? document.body;
  if (!target || installedObserverRootV10 === target) return;
  installedObserverRootV10 = target;
  upgradeLiveDomEmojisTo1966V10(target);
  let queued = false;
  const obs = new MutationObserver(() => {
    if (queued) return;
    queued = true;
    queueMicrotask(() => {
      queued = false;
      upgradeLiveDomEmojisTo1966V10(target);
    });
  });
  obs.observe(target, { childList: true, subtree: true, characterData: true });
}

/**
 * Canonical 5 Stage-10 Penthouse Finale Gouache Illustration Plates (`public/assets/v10/*.webp`).
 */
export interface Stage10EndingArtSpecV10 {
  readonly endingKey: string;
  readonly assetRelPath: string;
  readonly caption1966: string;
}

export function resolveStage10EndingArtUrlV10(endingIdOrTitle: string): string {
  const base =
    (typeof import.meta !== 'undefined' &&
      (import.meta as unknown as { env?: { BASE_URL?: string } }).env?.BASE_URL) ||
    './';
  const norm = base.endsWith('/') ? base : `${base}/`;
  const key = (endingIdOrTitle || '').toUpperCase();
  if (
    key.includes('ENDING_03') ||
    key.includes('CONTRABAND') ||
    key.includes('SYNDICATE') ||
    key.includes('KINGPIN') ||
    key.includes('ROZ') ||
    key.includes('BACK-ROOM') ||
    key.includes('ENDING_2')
  ) {
    return `${norm}assets/v10/ending_2_kingpin.webp`;
  }
  if (
    key.includes('ENDING_04') ||
    key.includes('WALKAWAY') ||
    key.includes('QUARTER') ||
    key.includes('CLEAN') ||
    key.includes('ENDING_3')
  ) {
    return `${norm}assets/v10/ending_3_walkaway.webp`;
  }
  if (
    key.includes('ENDING_05') ||
    key.includes('PIRATE') ||
    key.includes('83') ||
    key.includes('UHF') ||
    key.includes('ENDING_4')
  ) {
    return `${norm}assets/v10/ending_4_pirate_uhf.webp`;
  }
  if (
    key.includes('ENDING_02') ||
    key.includes('VELVET') ||
    key.includes('EIGHT') ||
    key.includes('VOICE') ||
    key.includes('HOST') ||
    key.includes('BELLAMY') ||
    key.includes('ENDING_5')
  ) {
    return `${norm}assets/v10/ending_5_new_host.webp`;
  }
  return `${norm}assets/v10/ending_1_whistleblower.webp`;
}

/**
 * Formats Showroom Dollars in plain 1966 network television English (banning raw `$X SC` shorthand).
 */
export function formatShowroomDollarsV10(amount: number, compact = false): string {
  const safe = Math.max(0, Math.floor(Number.isFinite(amount) ? amount : 0));
  return compact
    ? `$${safe.toLocaleString()} Prize Cash`
    : `$${safe.toLocaleString()} Showroom Cash`;
}
