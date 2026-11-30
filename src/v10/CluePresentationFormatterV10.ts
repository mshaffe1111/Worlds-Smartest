// ============================================================================
// WORLD'S SMARTEST v11 — Two-Tone Broadcast Monitor Clue Splitter
// `src/v10/CluePresentationFormatterV10.ts`
//
// Deterministically splits any clue stem across all 10 QuestionCardStyleV7
// formats + 14 Showcase Contraptions into:
//   - `contextLeadIn`: crisp setup context on warm cream (or `null` when short)
//   - `coreQuestion`:  THE ACTUAL QUESTION inside the Peacock/Cobalt dark ribbon
// ============================================================================

import type { QuestionCardStyleV7 } from '../v7/contracts_v7';

export interface TwoToneClueSplitV10 {
  readonly contextLeadIn: string | null;
  readonly coreQuestion: string;
}

const ABBREV_PROTECT_RE =
  /\b(U\.S\.A|U\.S|U\.K|U\.N|D\.C|B\.C|A\.D|Dr|Mr|Mrs|Ms|Prof|St|Mt|Ft|Jr|Sr|vs|v|No|Inc|Co|Corp|Ltd|Gov|Gen|Sen|Rep|Rev|Sgt|Capt|Col|Lt|Cmdr|Adm|Bros|Dept|Est|Fig|Vol|Ch|Pt|Op|ca|c|approx|e\.g|i\.e|etc|al|oz|lb|lbs|hr|hrs|min|sec|mi|km|cm|mm|mph|kph)\./gi;

const DOT_TOKEN = '\uE000';

function protectDots(text: string): string {
  return text
    .replace(ABBREV_PROTECT_RE, (m) => m.slice(0, -1) + DOT_TOKEN)
    .replace(/(\d)\.(\d)/g, `$1${DOT_TOKEN}$2`)
    .replace(/\b([A-Z])\.(?=\s*[A-Z]\b)/g, `$1${DOT_TOKEN}`);
}

function restoreDots(text: string): string {
  return text.replace(/\uE000/g, '.');
}

function countBlanks(text: string): number {
  const m = text.match(/\[\s*_+\s*\]/g);
  return m ? m.length : 0;
}

function capitalizeStart(text: string): string {
  const trimmed = text.trim();
  if (!trimmed) return trimmed;
  return trimmed.replace(
    /^([“"‘'([]*)([a-z])/,
    (_, lead: string, ch: string) => `${lead}${ch.toUpperCase()}`,
  );
}

function hasUnbalancedQuotes(text: string): boolean {
  const straightDouble = (text.match(/"/g) || []).length;
  if (straightDouble % 2 !== 0) return true;
  const openCurly = (text.match(/“/g) || []).length;
  const closeCurly = (text.match(/”/g) || []).length;
  if (openCurly !== closeCurly) return true;
  return false;
}

function cleanContextLeadIn(raw: string): string {
  let s = raw
    .trim()
    .replace(/\s*—\s*/g, ' — ')
    .replace(/[,;—–-]+\s*$/, '')
    .trim();
  if (!s) return '';
  if (!/[.!?:"”']$/.test(s)) {
    s += '.';
  }
  return s;
}

function finalizeSplit(
  originalStem: string,
  rawLeadIn: string | null,
  rawCore: string,
): TwoToneClueSplitV10 {
  const origBlanks = countBlanks(originalStem);
  const core = capitalizeStart(rawCore.replace(/\s+/g, ' ').trim());
  const lead = rawLeadIn ? rawLeadIn.replace(/\s+/g, ' ').trim() : null;

  // Hard invariants:
  // 1. `coreQuestion.length >= 10`
  // 2. Zero orphan `< 4`-char `contextLeadIn` fragments
  // 3. 100% preservation of `[ _____ ]` blanks inside `coreQuestion`
  // 4. Never split inside a numeric/year range (e.g. `2017–2018`)
  if (!lead || lead.replace(/[^A-Za-z0-9]/g, '').length < 4 || core.length < 10) {
    return { contextLeadIn: null, coreQuestion: originalStem.trim() };
  }
  if (/\d[.!?]?$/.test(lead) && /^\d/.test(core)) {
    return { contextLeadIn: null, coreQuestion: originalStem.trim() };
  }

  const totalBlanksAfter = countBlanks(lead) + countBlanks(core);
  if (totalBlanksAfter !== origBlanks) {
    return { contextLeadIn: null, coreQuestion: originalStem.trim() };
  }

  if (origBlanks > 0 && countBlanks(core) !== origBlanks) {
    return { contextLeadIn: null, coreQuestion: originalStem.trim() };
  }

  return {
    contextLeadIn: lead,
    coreQuestion: core,
  };
}

const KNOWN_OPENER_RE =
  /^(Who or What Am I|Before or After|Higher or Lower|Odd One Out|Spot the Myth|Finish the Line)\s*([!?:—–-]+)\s*(.+)$/i;

// Strictly case-sensitive ALL-CAPS slug header (e.g. `KLAXON CHECK! ...` or `ARCHITECTURAL HEIGHT CLASH: ...`)
const ALL_CAPS_OPENER_RE =
  /^([A-Z0-9][A-Z0-9\s'’&./()-]{3,48})([!:])\s+(.+)$/;

/**
 * Splits a clue stem into `{ contextLeadIn, coreQuestion }` for the v11 Two-Tone
 * Split Broadcast Monitor (`BroadcastChromeUIV7` + 14 Showcase Contraptions).
 */
export function splitClueForTwoToneMonitorV10(
  rawStemInput: string,
  cardStyle?: QuestionCardStyleV7,
): TwoToneClueSplitV10 {
  const stem = String(rawStemInput ?? '')
    .replace(/\s+/g, ' ')
    .trim();
  if (!stem) {
    return { contextLeadIn: null, coreQuestion: '' };
  }

  const hasBlank = /\[\s*_+\s*\]/.test(stem);

  // --------------------------------------------------------------------------
  // 1. Showcase Contraption Dash Headers (`"Studio Mailroom Sort — Route..."`)
  // --------------------------------------------------------------------------
  const showcaseDashMatch =
    /^(Studio Mailroom Sort|Time-Line Showcase|Progressive Shutter Wall|Studio Control Patchbay|Studio Twin-Pan Balance|Studio Corkboard)\s*[—–:]\s*(.+)$/i.exec(
      stem,
    );
  if (showcaseDashMatch && showcaseDashMatch[2].trim().length >= 12) {
    return finalizeSplit(stem, `${showcaseDashMatch[1].trim()}:`, showcaseDashMatch[2]);
  }

  // --------------------------------------------------------------------------
  // 2. `HEADLINE_BLANK` & `FINISH_THE_LINE` (Preserve 100% of `[ _____ ]` in core!)
  // --------------------------------------------------------------------------
  if (cardStyle === 'HEADLINE_BLANK' || (hasBlank && ALL_CAPS_OPENER_RE.test(stem))) {
    const slugMatch = ALL_CAPS_OPENER_RE.exec(stem);
    if (slugMatch && slugMatch[2] === ':' && slugMatch[3].trim().length >= 14) {
      const headerSlug = slugMatch[1].trim();
      const headlineBody = slugMatch[3].trim();
      if (!/\[\s*_+\s*\]/.test(headerSlug)) {
        const suffix = hasBlank ? 'Complete the headline:' : 'Front-page clue:';
        return finalizeSplit(stem, `${headerSlug} — ${suffix}`, headlineBody);
      }
    }
  }

  if (cardStyle === 'FINISH_THE_LINE' || (hasBlank && /^(?:Finish|Complete)\b[^:]{4,95}:\s+/i.test(stem))) {
    const finishColon = /^([^:]{6,115}):\s+(.+)$/.exec(stem);
    if (
      finishColon &&
      !hasUnbalancedQuotes(finishColon[1]) &&
      !/\[\s*_+\s*\]/.test(finishColon[1]) &&
      finishColon[2].trim().length >= 10
    ) {
      return finalizeSplit(stem, `${finishColon[1].trim()}:`, finishColon[2].trim());
    }
  }

  // --------------------------------------------------------------------------
  // 3. Signature Format Openers (`Who or What Am I?`, `Before or After?`,
  //    `Higher or Lower?`, `Odd One Out!`, `Spot the Myth!`, `KLAXON CHECK!`)
  // --------------------------------------------------------------------------
  const knownOpener = KNOWN_OPENER_RE.exec(stem);
  const capsOpener = !knownOpener ? ALL_CAPS_OPENER_RE.exec(stem) : null;
  if (knownOpener || capsOpener) {
    const rawOpener = (knownOpener ? knownOpener[1] : capsOpener![1]).trim();
    const punct = (knownOpener ? knownOpener[2] : capsOpener![2]).trim();
    const rest = (knownOpener ? knownOpener[3] : capsOpener![3]).trim();

    if (/^Who or What Am I$/i.test(rawOpener) && rest.length >= 16) {
      const innerDash = /^(.{16,}?)\s*[—–]\s*((?:with|which|what|who|where|how|name)\b.{10,})$/i.exec(
        rest,
      );
      if (innerDash && !/\[\s*_+\s*\]/.test(innerDash[1])) {
        return finalizeSplit(
          stem,
          `Who or What Am I? ${cleanContextLeadIn(innerDash[1])}`,
          innerDash[2],
        );
      }
      const prot = protectDots(rest);
      const twoSent = /^(.+?[.!])\s+(.{14,})$/.exec(prot);
      if (twoSent && !/\[\s*_+\s*\]/.test(twoSent[1])) {
        return finalizeSplit(
          stem,
          `Who or What Am I? ${restoreDots(twoSent[1]).trim()}`,
          restoreDots(twoSent[2]).trim(),
        );
      }
      return finalizeSplit(stem, 'Who or What Am I — Mystery Clue:', rest);
    }

    if (rest.length >= 14 && !/\[\s*_+\s*\]/.test(rawOpener)) {
      const innerSplit = splitSetupFromCoreQuestion(rest);
      if (innerSplit.contextLeadIn) {
        return finalizeSplit(stem, `${rawOpener} — ${innerSplit.contextLeadIn}`, innerSplit.coreQuestion);
      }
      const cleanOpener = /\?/.test(punct) ? `${rawOpener}?` : `${rawOpener}:`;
      return finalizeSplit(stem, cleanOpener, rest);
    }
  }

  // --------------------------------------------------------------------------
  // 4. Short Single-Clause Stems (`<= 95` chars with no setup separator) -> 100% Core!
  // --------------------------------------------------------------------------
  const hasExplicitSetupSeparator = /[—–;]/.test(stem) || /[.!]\s+[A-Z“"']/.test(protectDots(stem));
  if (stem.length <= 95 && !hasExplicitSetupSeparator) {
    return { contextLeadIn: null, coreQuestion: stem };
  }

  // --------------------------------------------------------------------------
  // 5. General Multi-Sentence, Em-Dash / Semicolon & Participial Setup Splitter
  // --------------------------------------------------------------------------
  const general = splitSetupFromCoreQuestion(stem);
  if (general.contextLeadIn) {
    return finalizeSplit(stem, general.contextLeadIn, general.coreQuestion);
  }

  return { contextLeadIn: null, coreQuestion: stem };
}

function splitSetupFromCoreQuestion(text: string): TwoToneClueSplitV10 {
  const trimmed = text.trim();

  // A. Multi-sentence split: sentences before the final sentence -> contextLeadIn,
  //    final interrogative / imperative sentence -> coreQuestion!
  const prot = protectDots(trimmed);
  const sentenceParts = prot
    .split(/(?<=[.!?])\s+(?=[“"‘'([A-Z0-9])/)
    .map((p) => restoreDots(p).trim())
    .filter(Boolean);

  if (sentenceParts.length >= 2) {
    const lastSent = sentenceParts[sentenceParts.length - 1];
    const priorText = sentenceParts.slice(0, -1).join(' ');
    if (
      lastSent.length >= 12 &&
      priorText.length >= 8 &&
      !hasUnbalancedQuotes(priorText) &&
      !/\[\s*_+\s*\]/.test(priorText)
    ) {
      return {
        contextLeadIn: priorText,
        coreQuestion: capitalizeStart(lastSent),
      };
    }
  }

  // B. Conjunction after comma/dash/semicolon introducing the interrogative clause:
  const conjInterrogativeRe =
    /^(.{18,}?)(?:,\s+(?:so|yet|but|and)\s+|\s*[;]\s*(?:so\s+)?|\s*[—–]\s*(?:so\s+)?)((?:which|what|who|whom|whose|where|when|why|how|name|identify|pick|spot|catch|choose|complete|finish|does|do|did|is|are|was|were|can|could|has|have|had)\b.{10,})$/i;
  const conjMatch = conjInterrogativeRe.exec(trimmed);
  if (
    conjMatch &&
    !hasUnbalancedQuotes(conjMatch[1]) &&
    !/\[\s*_+\s*\]/.test(conjMatch[1])
  ) {
    const qPart = conjMatch[2].trim();
    if (/[?:!]$/.test(qPart) && qPart.split(/\s+/).length >= 3) {
      return {
        contextLeadIn: cleanContextLeadIn(conjMatch[1]),
        coreQuestion: capitalizeStart(qPart),
      };
    }
  }

  // C. Em-dash, spaced en-dash, or semicolon before a clear question/command (never inside `2017–2018` ranges!):
  const dashIdxList: Array<{ idx: number; sepLen: number }> = [];
  const dashScanRe = /(?:\s*—\s*|\s+–\s+|\s*;\s*)/g;
  let dm: RegExpExecArray | null;
  while ((dm = dashScanRe.exec(trimmed)) !== null) {
    const prevCh = dm.index > 0 ? trimmed[dm.index - 1] : '';
    const nextCh = trimmed[dm.index + dm[0].length] ?? '';
    if (/\d/.test(prevCh) && /\d/.test(nextCh)) continue;
    dashIdxList.push({ idx: dm.index, sepLen: dm[0].length });
  }
  for (let i = dashIdxList.length - 1; i >= 0; i--) {
    const { idx, sepLen } = dashIdxList[i];
    const left = trimmed.slice(0, idx).trim();
    const right = trimmed.slice(idx + sepLen).trim();
    if (
      left.length >= 16 &&
      right.length >= 16 &&
      !hasUnbalancedQuotes(left) &&
      !/\[\s*_+\s*\]/.test(left) &&
      !/\b(?:which|what|who|where|when|how)\b/i.test(left) &&
      (/\?$/.test(right) || /^(?:name|identify|spot|pick|choose|which|what|who|where|when|how)\b/i.test(right))
    ) {
      return {
        contextLeadIn: cleanContextLeadIn(left),
        coreQuestion: capitalizeStart(right),
      };
    }
  }

  // D1. Leading setup clause + comma + interrogative (`"Fresh off directing '2001: A Space Odyssey' in 1968, which famously..."`)
  const commaInterrogativeRe =
    /^(.{20,125}?),\s+((?:which|what|who|whom|whose|where|when|how\s+(?:many|much|long|far|old|often|fast|high|deep|tall))\b.{14,}\?)$/i;
  const commaMatch = commaInterrogativeRe.exec(trimmed);
  if (
    commaMatch &&
    !hasUnbalancedQuotes(commaMatch[1]) &&
    !/\[\s*_+\s*\]/.test(commaMatch[1]) &&
    !/\b(?:which|what|who|where|when|how)\b/i.test(commaMatch[1])
  ) {
    return {
      contextLeadIn: cleanContextLeadIn(commaMatch[1]),
      coreQuestion: capitalizeStart(commaMatch[2]),
    };
  }

  // D2. Participial/prepositional setup + comma + Jeopardy-style main clause ending in `?`:
  const participialSetupRe =
    /^((?:[A-Z][a-z]+(?:ing|ed)|Born|Built|Hand-[a-z]+|Self-[a-z]+|First|Fresh|Once|After|Before|During|Despite|Unlike|While|When|In|On|At|Under|Inside|Behind|Aboard|From|With|Without)\b[^?]{18,118}?),\s+([^?]{20,}\?)$/;
  const partMatch = participialSetupRe.exec(trimmed);
  if (
    partMatch &&
    !hasUnbalancedQuotes(partMatch[1]) &&
    !/\[\s*_+\s*\]/.test(partMatch[1]) &&
    !/\b(?:which|what|who|where|when|how)\b/i.test(partMatch[1]) &&
    /\b(?:which|what|who|whom|whose|where|when|how)\b/i.test(partMatch[2])
  ) {
    return {
      contextLeadIn: cleanContextLeadIn(partMatch[1]),
      coreQuestion: capitalizeStart(partMatch[2]),
    };
  }

  // E. Colon setup (`"Complete the famous proverb: ..."`)
  const colonMatch = /^([^:]{10,110}):\s+(.{14,})$/.exec(trimmed);
  if (
    colonMatch &&
    !hasUnbalancedQuotes(colonMatch[1]) &&
    !/\[\s*_+\s*\]/.test(colonMatch[1]) &&
    !/["“']/.test(colonMatch[1])
  ) {
    return {
      contextLeadIn: `${colonMatch[1].trim()}:`,
      coreQuestion: capitalizeStart(colonMatch[2]),
    };
  }

  return { contextLeadIn: null, coreQuestion: trimmed };
}
