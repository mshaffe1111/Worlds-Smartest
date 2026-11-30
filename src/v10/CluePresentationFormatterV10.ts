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

  // Strip word-internal apostrophes (`Lincoln's`, `don't`, `rock 'n' roll`, `1960s'`)
  // before checking single-quote balance (`'2001: A Space Odyssey'`, `‘Hamlet’`).
  const withoutApostrophes = text
    .replace(/(?<=[A-Za-z0-9])['’](?=[A-Za-z0-9])/g, '')
    .replace(/(?<=\b(?:[A-Za-z]{2,}s|\d{2,4}s))['’](?![A-Za-z0-9])/g, '');
  const openSingleCurly = (withoutApostrophes.match(/‘/g) || []).length;
  const closeSingleCurly = (withoutApostrophes.match(/’/g) || []).length;
  if (openSingleCurly !== closeSingleCurly) return true;
  const straightSingle = (withoutApostrophes.match(/'/g) || []).length;
  if (straightSingle % 2 !== 0) return true;

  return false;
}

type LeadInSeparatorKind = 'SENTENCE' | 'COMMA' | 'DASH';

function cleanContextLeadIn(
  raw: string,
  separator: LeadInSeparatorKind = 'SENTENCE',
): string {
  let s = raw
    .trim()
    .replace(/\s*—\s*/g, ' — ')
    .replace(/[,;—–-]+\s*$/, '')
    .trim();
  if (!s) return '';
  if (/[.!?:"”'’]$/.test(s)) {
    return s;
  }
  if (separator === 'COMMA') {
    return `${s},`;
  }
  if (separator === 'DASH') {
    return `${s} —`;
  }
  return `${s}.`;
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
    const colonPositions: number[] = [];
    for (let i = 6; i < Math.min(stem.length - 10, 125); i++) {
      if (stem[i] === ':' && stem[i + 1] === ' ') colonPositions.push(i);
    }
    for (const cIdx of colonPositions) {
      const left = stem.slice(0, cIdx).trim();
      const right = stem.slice(cIdx + 1).trim();
      if (!hasUnbalancedQuotes(left) && !/\[\s*_+\s*\]/.test(left) && right.length >= 10) {
        return finalizeSplit(stem, `${left}:`, right);
      }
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
  // 4. Short Single-Clause Stems (`<= 86` chars with no setup separator) -> 100% Core!
  // --------------------------------------------------------------------------
  const hasExplicitSetupSeparator =
    /[—–;:]/.test(stem) ||
    /,['"’”]?\s+(?:which|what|who|whom|whose|where|when|why|how)\b/i.test(stem) ||
    /[.!]\s+[A-Z“"'‘]/.test(protectDots(stem));
  if (stem.length <= 86 && !hasExplicitSetupSeparator) {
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

function hasInterrogativeQuestionWordInSetup(setup: string): boolean {
  if (/\?/.test(setup)) return true;
  return /\b(?:which|what|who|whom|whose|why|how)\b/i.test(setup);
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
    for (let splitAt = sentenceParts.length - 1; splitAt >= 1; splitAt--) {
      const priorText = sentenceParts.slice(0, splitAt).join(' ');
      const lastSent = sentenceParts.slice(splitAt).join(' ');
      if (
        lastSent.length >= 10 &&
        priorText.length >= 8 &&
        !hasUnbalancedQuotes(priorText) &&
        !hasUnbalancedQuotes(lastSent) &&
        !/\[\s*_+\s*\]/.test(priorText)
      ) {
        return {
          contextLeadIn: priorText,
          coreQuestion: capitalizeStart(lastSent),
        };
      }
    }
  }

  // B. Conjunction after comma/dash/semicolon introducing the interrogative clause:
  const conjInterrogativeRe =
    /^(.{16,}?)(?:,['"’”]?\s+(?:so|yet|but|and|or|then)\s+|\s*[;]\s*(?:so\s+)?|\s*[—–]\s*(?:so\s+)?)((?:which|what|who|whom|whose|where|when|why|how|name|identify|pick|spot|catch|choose|complete|finish|does|do|did|is|are|was|were|can|could|has|have|had)\b.{9,})$/i;
  const conjMatch = conjInterrogativeRe.exec(trimmed);
  if (
    conjMatch &&
    !hasUnbalancedQuotes(conjMatch[1]) &&
    !/\[\s*_+\s*\]/.test(conjMatch[1])
  ) {
    const qPart = conjMatch[2].trim();
    if (/[?:!]$/.test(qPart) && qPart.length >= 10) {
      return {
        contextLeadIn: cleanContextLeadIn(conjMatch[1], 'COMMA'),
        coreQuestion: capitalizeStart(qPart),
      };
    }
  }

  // C. Em-dash, spaced en-dash, or semicolon before a clear question/command
  //    (never inside `2017–2018` numeric ranges OR balanced parenthetical `— aside —` pairs!):
  const dashIdxList: Array<{ idx: number; sepLen: number; isSemicolon: boolean }> = [];
  const dashScanRe = /(?:\s*—\s*|\s+–\s+|\s*;\s*)/g;
  let dm: RegExpExecArray | null;
  while ((dm = dashScanRe.exec(trimmed)) !== null) {
    const prevCh = dm.index > 0 ? trimmed[dm.index - 1] : '';
    const nextCh = trimmed[dm.index + dm[0].length] ?? '';
    if (/\d/.test(prevCh) && /\d/.test(nextCh)) continue;
    dashIdxList.push({
      idx: dm.index,
      sepLen: dm[0].length,
      isSemicolon: dm[0].includes(';'),
    });
  }
  const nonSemiDashes = dashIdxList.filter((d) => !d.isSemicolon);
  const parentheticalDashIndices = new Set<number>();
  if (nonSemiDashes.length === 2) {
    const d0 = nonSemiDashes[0];
    const d1 = nonSemiDashes[1];
    const aside = trimmed.slice(d0.idx + d0.sepLen, d1.idx).trim();
    const afterSecond = trimmed.slice(d1.idx + d1.sepLen).trim();
    const startsLikeStandaloneQuestion =
      /^(?:which|what|who|whom|whose|where|when|why|how|name|identify|spot|pick|choose)\b/i.test(
        afterSecond,
      );
    if (aside.length <= 96 && !/\?/.test(aside) && !startsLikeStandaloneQuestion) {
      parentheticalDashIndices.add(d0.idx);
      parentheticalDashIndices.add(d1.idx);
    }
  }
  for (let i = dashIdxList.length - 1; i >= 0; i--) {
    const { idx, sepLen } = dashIdxList[i];
    if (parentheticalDashIndices.has(idx)) continue;
    const left = trimmed.slice(0, idx).trim();
    const right = trimmed.slice(idx + sepLen).trim();
    if (
      left.length >= 14 &&
      right.length >= 10 &&
      !hasUnbalancedQuotes(left) &&
      !hasUnbalancedQuotes(right) &&
      !/\[\s*_+\s*\]/.test(left) &&
      !hasInterrogativeQuestionWordInSetup(left) &&
      (/[?:]$/.test(right) ||
        /^(?:name|identify|spot|pick|choose|which|what|who|whom|whose|where|when|why|how)\b/i.test(
          right,
        ))
    ) {
      return {
        contextLeadIn: cleanContextLeadIn(left, 'DASH'),
        coreQuestion: capitalizeStart(right),
      };
    }
  }

  // D1. Leading setup clause + comma (including American-style `,' ` / `," ` inside quotes) + interrogative:
  const commaBreaks: Array<{ leftEnd: number; rightStart: number }> = [];
  const commaScanRe = /,(['"’”])?\s+/g;
  let cm: RegExpExecArray | null;
  while ((cm = commaScanRe.exec(trimmed)) !== null) {
    const leftEnd = cm.index + 1 + (cm[1] ? cm[1].length : 0);
    const rightStart = cm.index + cm[0].length;
    if (cm.index >= 16 && cm.index < Math.min(trimmed.length - 10, 148)) {
      commaBreaks.push({ leftEnd, rightStart });
    }
  }
  for (let k = commaBreaks.length - 1; k >= 0; k--) {
    const { leftEnd, rightStart } = commaBreaks[k];
    const left = trimmed.slice(0, leftEnd).trim();
    const right = trimmed.slice(rightStart).trim();
    if (
      right.length >= 10 &&
      /[?:]$/.test(right) &&
      !hasUnbalancedQuotes(left) &&
      !hasUnbalancedQuotes(right) &&
      !/\[\s*_+\s*\]/.test(left) &&
      !hasInterrogativeQuestionWordInSetup(left) &&
      /^(?:which|what|who|whom|whose|where|when|why|how)\b/i.test(right)
    ) {
      return {
        contextLeadIn: cleanContextLeadIn(left, 'COMMA'),
        coreQuestion: capitalizeStart(right),
      };
    }
  }

  // D2. Participial/adverbial/temporal/appositive setup + comma + main clause ending in `?` or `:`:
  for (let k = commaBreaks.length - 1; k >= 0; k--) {
    const { leftEnd, rightStart } = commaBreaks[k];
    const left = trimmed.slice(0, leftEnd).trim();
    const right = trimmed.slice(rightStart).trim();
    const isSerialListContinuation = /^[^,]{2,42},\s+(?:and|or)\b/i.test(right);
    if (
      !isSerialListContinuation &&
      left.length >= 18 &&
      left.length <= 140 &&
      right.length >= 14 &&
      (/[?]$/.test(right) || (trimmed.length >= 90 && /:$/.test(right))) &&
      !hasUnbalancedQuotes(left) &&
      !hasUnbalancedQuotes(right) &&
      !/\[\s*_+\s*\]/.test(left) &&
      !hasInterrogativeQuestionWordInSetup(left) &&
      /^(?:[A-Z][a-z]+(?:ing|ed)|Born|Built|Known|Named|Dubbed|Hand-[a-z]+|Self-[a-z]+|First|Fresh|Once|Long|Right|Just|Even|Only|Nearly|Almost|Home|Hours|Days|Weeks|Months|Years|Decades|Centuries|Moments|Every|All|Both|One|Two|Three|Four|Five|Six|Seven|Eight|Nine|Ten|The|A|An|As|After|Before|During|Despite|Unlike|Although|Though|Because|Since|While|When|Whenever|Where|Wherever|If|In|On|At|By|For|To|Under|Inside|Behind|Aboard|From|With|Without|Across|Through|Among|Between)\b/.test(
        left,
      ) &&
      (/\b(?:which|what|who|whom|whose|where|when|why|how)\b/i.test(right) || /:$/.test(right))
    ) {
      return {
        contextLeadIn: cleanContextLeadIn(left, 'COMMA'),
        coreQuestion: capitalizeStart(right),
      };
    }
  }

  // E. Colon setup outside quotes (`"Complete the famous proverb: ..."`, skipping colons inside `'2001: A Space Odyssey'`)
  for (let i = 8; i < Math.min(trimmed.length - 12, 120); i++) {
    if (trimmed[i] === ':' && trimmed[i + 1] === ' ') {
      const left = trimmed.slice(0, i).trim();
      const right = trimmed.slice(i + 1).trim();
      if (
        right.length >= 12 &&
        !hasUnbalancedQuotes(left) &&
        !hasUnbalancedQuotes(right) &&
        !/\[\s*_+\s*\]/.test(left) &&
        !hasInterrogativeQuestionWordInSetup(left)
      ) {
        return {
          contextLeadIn: `${left}:`,
          coreQuestion: capitalizeStart(right),
        };
      }
    }
  }

  // F. Preposition / Participial + Interrogative Tail Split on long single-sentence clues
  //    (`"... in what year?"`, `"... by what name?"`, `"... for which team?"`, `"... called what?"`)
  if (trimmed.length >= 88 && /\?$/.test(trimmed)) {
    const prepTailRe =
      /\s+((?:(?:in|on|at|by|for|from|into|onto|under|over|with|without|of|to|as|aboard|inside|behind|through|across|during|after|before)\s+(?:what|which|who|whom|whose)|(?:called|named|dubbed|nicknamed|known\s+as|termed)\s+what)\b[^?]{0,75}\?)$/i;
    const pm = prepTailRe.exec(trimmed);
    if (pm && pm.index >= 32) {
      const left = trimmed.slice(0, pm.index).replace(/[,;:\s—–-]+$/, '').trim();
      const right = pm[1].trim();
      const splitsTightPossessiveHead =
        /\b(?:the|a|an|his|her|its|their)\s+[a-z-]+\s*$/i.test(left) &&
        /^(?:of|to)\b/i.test(right);
      if (
        !splitsTightPossessiveHead &&
        left.length >= 30 &&
        right.length >= 10 &&
        !hasUnbalancedQuotes(left) &&
        !hasUnbalancedQuotes(right) &&
        !/\[\s*_+\s*\]/.test(left) &&
        !hasInterrogativeQuestionWordInSetup(left)
      ) {
        return {
          contextLeadIn: cleanContextLeadIn(left, 'DASH'),
          coreQuestion: capitalizeStart(right),
        };
      }
    }
  }

  return { contextLeadIn: null, coreQuestion: trimmed };
}
