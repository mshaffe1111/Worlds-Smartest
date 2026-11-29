// ============================================================================
// WORLD'S SMARTEST: 1966 IN LIVING COLOR (v10.1 Picture Monitor Plates)
// `src/v10/PictureMonitorPlatesV10.ts`
//
// Clue-bound bespoke 1966 Mid-Century visual spotlight plates for explicit
// visual-inspection `PICTURE_MONITOR` clues, plus honest `CATEGORY DESK MONITOR`
// framing for general knowledge clues.
//
// QA & Security Invariants:
//   - Renders via `<img src="data:image/svg+xml;...">` or `./assets/v7/plates/*.jpg`
//     inside `.ws10-picture-plate-frame` (zero raw `<svg>`/`<canvas>` >= 32px
//     in DOM -> 100% compliant with `T1-R1-03` & synchronous image loading).
//   - ZERO banned S3 dark-navy hex tokens.
//   - ZERO answer-text leaks inside bespoke visual plates or captions.
// ============================================================================

export interface PictureMonitorRenderInputV10 {
  qid?: number;
  category: string;
  stem: string;
  cardStyle?: string;
  choices?: string[];
  answer?: string;
}

export interface PictureMonitorRenderResultV10 {
  html: string;
  isBespokeVisualPlate: boolean;
  deskLabel: string;
  deskSubtitle?: string;
}

const CATEGORY_PLATE_SLUG_V10: Record<string, string> = {
  MEDICINE: 'medicine',
  CHEMISTRY: 'chemistry',
  PHYSICS: 'physics',
  GADGETS: 'gadgets',
  ENGINES: 'engines',
  LITERATURE: 'literature',
  LEXICON: 'lexicon',
  'FINE ARTS': 'fine_arts',
  SCREEN: 'screen',
  JUKEBOX: 'jukebox',
  FINANCE: 'finance',
  PRICING: 'pricing',
  ODDS: 'odds',
  ATLAS: 'atlas',
  SPORTS: 'sports',
  DYNASTIES: 'dynasties',
  HEADLINES: 'headlines',
  FOLKLORE: 'folklore',
  FALLACIES: 'fallacies',
  CUISINE: 'cuisine',
};

const CATEGORY_DESK_SUBTITLES_V10: Record<string, string> = {
  MEDICINE: 'CLINICAL SPECIMEN ARCHIVE',
  CHEMISTRY: 'STUDIO LAB SPECIMEN DESK',
  PHYSICS: 'OPTICS & MECHANICS DESK',
  GADGETS: 'PATENT OFFICE SPECIMEN DESK',
  ENGINES: 'CUTAWAY ENGINEERING DESK',
  LITERATURE: 'FOLIO & PRESS DESK',
  LEXICON: 'EDITORIAL TYPESETTING DESK',
  'FINE ARTS': 'GALLERY CURATOR DESK',
  SCREEN: '35MM TELECINE ARCHIVE',
  JUKEBOX: 'STUDIO MASTERING DESK',
  FINANCE: 'EXCHANGE TICKER DESK',
  PRICING: 'SHOWROOM APPRAISAL DESK',
  ODDS: 'PROBABILITY & FELT DESK',
  ATLAS: 'WORLD CARTOGRAPHY DESK',
  SPORTS: 'BROADCAST REPLAY DESK',
  DYNASTIES: 'HERALDRY & ARCHIVE DESK',
  HEADLINES: 'AP WIREPHOTO DESK',
  FOLKLORE: 'MYTH & FOLIO DESK',
  FALLACIES: 'PERCEPTION LAB DESK',
  CUISINE: 'TEST KITCHEN DESK',
};

function escHtmlV10(raw: string): string {
  return String(raw || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function wrap1966MonitorSvg(bodySvg: string, bgFill = '#FAF2DF', borderTone = '#D9A441'): string {
  const fullSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" width="320" height="180">
  <defs>
    <pattern id="crtScan" width="4" height="4" patternUnits="userSpaceOnUse">
      <line x1="0" y1="2" x2="320" y2="2" stroke="#1A120B" stroke-opacity="0.06" stroke-width="1"/>
    </pattern>
    <radialGradient id="crtBloom" cx="50%" cy="46%" r="60%">
      <stop offset="0%" stop-color="#FFFDF5" stop-opacity="0.16"/>
      <stop offset="100%" stop-color="#1A120B" stop-opacity="0.10"/>
    </radialGradient>
    <clipPath id="crtMask">
      <rect x="6" y="6" width="308" height="168" rx="18"/>
    </clipPath>
  </defs>
  <rect width="320" height="180" rx="20" fill="#5C301B"/>
  <g clip-path="url(#crtMask)">
    <rect x="6" y="6" width="308" height="168" fill="${bgFill}"/>
    ${bodySvg}
    <rect x="6" y="6" width="308" height="168" fill="url(#crtBloom)"/>
    <rect x="6" y="6" width="308" height="168" fill="url(#crtScan)"/>
    <path d="M24,14 Q160,8 296,14" fill="none" stroke="#FFFDF5" stroke-opacity="0.42" stroke-width="3" stroke-linecap="round"/>
  </g>
  <rect x="6" y="6" width="308" height="168" rx="18" fill="none" stroke="${borderTone}" stroke-width="3"/>
</svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(fullSvg)}`;
}

interface BespokePlateSpec {
  caption: string;
  svg: string;
  bg?: string;
}

function buildBespokeSpec(input: PictureMonitorRenderInputV10): BespokePlateSpec | null {
  const qid = input.qid;
  const s = String(input.stem || '');

  // Exact QID & motif plates for signature visual-inspection clues (ZERO answer spoilers!)
  if (qid === 2066 || /Nighthawks/i.test(s)) {
    return {
      caption: 'EXHIBIT · 1942 CORNER DINER STUDY',
      bg: '#16202A',
      svg: `
        <rect x="6" y="6" width="308" height="168" fill="#182628"/>
        <rect x="26" y="34" width="268" height="118" fill="#1D2B2C" stroke="#5C301B" stroke-width="4"/>
        <polygon points="44,44 268,44 282,138 36,138" fill="#F2D06B" fill-opacity="0.92" stroke="#008B94" stroke-width="4"/>
        <rect x="40" y="96" width="236" height="42" fill="#9E4A24"/>
        <path d="M56,96 L256,96" stroke="#D9A441" stroke-width="3"/>
        <circle cx="96" cy="74" r="9" fill="#1F2421"/>
        <path d="M82,96 C82,84 110,84 110,96" fill="#1746A2"/>
        <circle cx="132" cy="72" r="9" fill="#1F2421"/>
        <path d="M118,96 C118,83 146,83 146,96" fill="#E6397A"/>
        <circle cx="194" cy="73" r="9" fill="#1F2421"/>
        <path d="M180,96 C180,84 208,84 208,96" fill="#F7EEDB"/>
        <circle cx="234" cy="76" r="8" fill="#1F2421"/>
        <path d="M222,96 C222,85 246,85 246,96" fill="#3B3E42"/>
        <line x1="36" y1="44" x2="36" y2="138" stroke="#008B94" stroke-width="5"/>
        <line x1="274" y1="44" x2="274" y2="138" stroke="#008B94" stroke-width="5"/>
        <rect x="18" y="138" width="284" height="18" fill="#3D4347"/>
      `,
    };
  }

  if (qid === 3338 || /Dick Fosbury|blue right shoe|white left shoe/i.test(s)) {
    return {
      caption: 'EXHIBIT · 1968 MEXICO CITY TRACK REPLAY',
      bg: '#FAF2DF',
      svg: `
        <rect x="6" y="128" width="308" height="46" fill="#C94A38"/>
        <line x1="20" y1="142" x2="300" y2="142" stroke="#FFFDF5" stroke-width="2" stroke-dasharray="10,6"/>
        <line x1="70" y1="32" x2="70" y2="132" stroke="#8C96A0" stroke-width="4"/>
        <line x1="250" y1="32" x2="250" y2="132" stroke="#8C96A0" stroke-width="4"/>
        <line x1="66" y1="54" x2="254" y2="54" stroke="#F2A922" stroke-width="4"/>
        <g transform="translate(88,82) rotate(-14)">
          <path d="M0,26 L44,26 L56,16 L46,10 L26,12 L18,2 L0,8 Z" fill="#1746A2" stroke="#141B29" stroke-width="2"/>
          <rect x="0" y="26" width="56" height="6" rx="2" fill="#FAF2DF" stroke="#141B29" stroke-width="1.5"/>
          <line x1="22" y1="12" x2="32" y2="16" stroke="#FFFDF5" stroke-width="2"/>
        </g>
        <g transform="translate(174,80) rotate(10)">
          <path d="M0,26 L44,26 L56,16 L46,10 L26,12 L18,2 L0,8 Z" fill="#FFFDF5" stroke="#141B29" stroke-width="2"/>
          <rect x="0" y="26" width="56" height="6" rx="2" fill="#1746A2" stroke="#141B29" stroke-width="1.5"/>
          <line x1="22" y1="12" x2="32" y2="16" stroke="#1746A2" stroke-width="2"/>
        </g>
        <text x="115" y="162" font-family="sans-serif" font-size="11" font-weight="bold" fill="#FFFDF5" text-anchor="middle">R · BLUE</text>
        <text x="205" y="162" font-family="sans-serif" font-size="11" font-weight="bold" fill="#FFFDF5" text-anchor="middle">L · WHITE</text>
      `,
    };
  }

  if (qid === 5758 || /photo-finish/i.test(s)) {
    return {
      caption: 'EXHIBIT · SLIT-SCAN PHOTO-FINISH STRIP',
      bg: '#FAF2DF',
      svg: `
        <rect x="6" y="20" width="308" height="24" fill="#008B94" fill-opacity="0.24"/>
        <rect x="6" y="44" width="308" height="16" fill="#F2A922" fill-opacity="0.28"/>
        <rect x="6" y="60" width="308" height="18" fill="#E6397A" fill-opacity="0.18"/>
        <rect x="6" y="78" width="308" height="22" fill="#008B94" fill-opacity="0.16"/>
        <rect x="6" y="100" width="308" height="58" fill="#C94A38" fill-opacity="0.24"/>
        <line x1="168" y1="12" x2="168" y2="168" stroke="#D92B3A" stroke-width="3" stroke-dasharray="6,4"/>
        <g fill="#141B29">
          <ellipse cx="152" cy="86" rx="14" ry="26" transform="rotate(18 152 86)"/>
          <circle cx="164" cy="54" r="9"/>
          <path d="M148,104 L126,138 L138,142 L156,110 Z"/>
          <path d="M160,104 L182,134 L172,140 L152,110 Z"/>
        </g>
        <g fill="#6E3B23" opacity="0.85">
          <ellipse cx="104" cy="92" rx="12" ry="24" transform="rotate(14 104 92)"/>
          <circle cx="114" cy="62" r="8"/>
        </g>
      `,
    };
  }

  if (qid === 9815 || /Queensland glass funnel|oozes one blob/i.test(s)) {
    return {
      caption: 'EXHIBIT · EST. 1927 LABORATORY FUNNEL',
      bg: '#FAF2DF',
      svg: `
        <rect x="58" y="24" width="12" height="132" fill="#6E3B23"/>
        <rect x="44" y="148" width="232" height="12" rx="3" fill="#6E3B23"/>
        <rect x="58" y="54" width="76" height="8" fill="#D9A441"/>
        <polygon points="118,28 202,28 170,86 150,86" fill="#E3F2F3" fill-opacity="0.7" stroke="#008B94" stroke-width="2.5"/>
        <polygon points="124,34 196,34 168,84 152,84" fill="#1C1917"/>
        <rect x="153" y="84" width="14" height="28" fill="#E3F2F3" fill-opacity="0.7" stroke="#008B94" stroke-width="2"/>
        <path d="M156,84 L164,84 L164,108 Q168,122 160,126 Q152,122 156,108 Z" fill="#1C1917"/>
        <rect x="134" y="114" width="52" height="34" rx="4" fill="#E3F2F3" fill-opacity="0.55" stroke="#008B94" stroke-width="2"/>
        <ellipse cx="160" cy="142" rx="18" ry="4" fill="#1C1917"/>
      `,
    };
  }

  if (qid === 6759 || /crumpled aluminum foil.*pitch-black/i.test(s)) {
    return {
      caption: 'EXHIBIT · OPTICAL ABSORPTION COATING',
      bg: '#E8ECEF',
      svg: `
        <polygon points="48,30 272,26 286,146 38,152" fill="#CBD5E1" stroke="#64748B" stroke-width="2"/>
        <polyline points="48,30 96,74 140,34 190,82 272,26" fill="none" stroke="#94A3B8" stroke-width="2"/>
        <polyline points="38,152 108,108 166,144 224,96 286,146" fill="none" stroke="#F8FAFC" stroke-width="2.5"/>
        <circle cx="160" cy="90" r="46" fill="#050505"/>
        <path d="M114,90 Q160,88 206,90" stroke="#111111" stroke-width="1"/>
      `,
    };
  }

  if (qid === 6967 || /Walkman TPS-L2|TWO headphone sockets/i.test(s)) {
    return {
      caption: 'EXHIBIT · 1979 PORTABLE CASSETTE BEZEL',
      bg: '#FAF2DF',
      svg: `
        <rect x="56" y="42" width="208" height="114" rx="10" fill="#1746A2" stroke="#141B29" stroke-width="3"/>
        <rect x="56" y="42" width="208" height="28" rx="6" fill="#D5DCE4" stroke="#141B29" stroke-width="2.5"/>
        <circle cx="104" cy="56" r="10" fill="#141B29" stroke="#F2A922" stroke-width="2.5"/>
        <circle cx="104" cy="56" r="4" fill="#F2A922"/>
        <circle cx="144" cy="56" r="10" fill="#141B29" stroke="#F2A922" stroke-width="2.5"/>
        <circle cx="144" cy="56" r="4" fill="#F2A922"/>
        <rect x="192" y="49" width="46" height="14" rx="4" fill="#FF6B35" stroke="#141B29" stroke-width="1.5"/>
        <rect x="86" y="88" width="148" height="52" rx="6" fill="#2A3441" stroke="#D5DCE4" stroke-width="2"/>
        <circle cx="126" cy="114" r="13" fill="#FAF2DF"/>
        <circle cx="194" cy="114" r="13" fill="#FAF2DF"/>
      `,
    };
  }

  if (qid === 8685 || /Trompe|painted doorway/i.test(s)) {
    return {
      caption: 'EXHIBIT · ILLUSIONIST ARCHWAY FRESCO',
      bg: '#F7EEDB',
      svg: `
        <rect x="92" y="22" width="136" height="140" fill="#6E3B23" stroke="#D9A441" stroke-width="4"/>
        <path d="M108,154 L108,68 A52,44 0 0,1 212,68 L212,154 Z" fill="#1746A2" fill-opacity="0.25" stroke="#D9A441" stroke-width="3"/>
        <polygon points="122,154 148,118 172,118 198,154" fill="#F2A922" fill-opacity="0.6"/>
        <polygon points="108,154 148,118 148,54 108,42" fill="#008B94" fill-opacity="0.35"/>
        <circle cx="198" cy="108" r="5" fill="#FFD166" stroke="#141B29" stroke-width="1.5"/>
      `,
    };
  }

  if (qid === 9637 || /1918 Allied warship|zebra zigzags/i.test(s)) {
    return {
      caption: 'EXHIBIT · 1918 NAVAL HULL PATTERN',
      bg: '#B8DCE0',
      svg: `
        <rect x="6" y="118" width="308" height="56" fill="#008B94"/>
        <g>
          <polygon points="36,118 76,84 268,84 290,104 252,126 48,126" fill="#FAF2DF" stroke="#141B29" stroke-width="2.5"/>
          <polygon points="56,126 92,84 124,84 86,126" fill="#141B29"/>
          <polygon points="130,126 164,84 198,84 162,126" fill="#1746A2"/>
          <polygon points="196,126 228,84 258,84 226,126" fill="#141B29"/>
          <rect x="112" y="54" width="24" height="30" fill="#141B29"/>
          <rect x="148" y="48" width="22" height="36" fill="#008B94"/>
          <rect x="180" y="58" width="34" height="26" fill="#FAF2DF" stroke="#141B29" stroke-width="2"/>
        </g>
      `,
    };
  }

  if (qid === 10019 || /100-quintillion peng|1946 Hungarian/i.test(s)) {
    return {
      caption: 'EXHIBIT · 1946 CENTRAL BANKNOTE',
      bg: '#E8DFCA',
      svg: `
        <rect x="34" y="34" width="252" height="112" rx="6" fill="#FAF2DF" stroke="#6E3B23" stroke-width="3"/>
        <rect x="44" y="44" width="232" height="92" fill="none" stroke="#008B94" stroke-width="2" stroke-dasharray="4,2"/>
        <circle cx="88" cy="90" r="26" fill="#F2A922" fill-opacity="0.35" stroke="#6E3B23" stroke-width="2"/>
        <text x="188" y="78" font-family="serif" font-size="18" font-weight="bold" fill="#141B29" text-anchor="middle">100,000,000</text>
        <text x="188" y="100" font-family="serif" font-size="14" font-weight="bold" fill="#D92B3A" text-anchor="middle">BILLION × BILLION</text>
        <text x="188" y="122" font-family="sans-serif" font-size="11" fill="#6E3B23" text-anchor="middle">BUDAPEST · 1946</text>
      `,
    };
  }

  if (qid === 10127 || /4×4 sliding wood-tile|tiles 14 and 15/i.test(s)) {
    const tiles = [
      '1', '2', '3', '4',
      '5', '6', '7', '8',
      '9', '10', '11', '12',
      '13', '15', '14', '',
    ];
    let grid = `<rect x="88" y="18" width="144" height="144" rx="8" fill="#6E3B23" stroke="#D9A441" stroke-width="3"/>`;
    tiles.forEach((t, idx) => {
      const r = Math.floor(idx / 4);
      const c = idx % 4;
      const x = 96 + c * 32;
      const y = 26 + r * 32;
      if (!t) return;
      const hl = t === '14' || t === '15';
      grid += `<rect x="${x}" y="${y}" width="30" height="30" rx="4" fill="${hl ? '#FF6B35' : '#FAF2DF'}" stroke="#141B29" stroke-width="1.5"/>`;
      grid += `<text x="${x + 15}" y="${y + 20}" font-family="sans-serif" font-size="13" font-weight="bold" fill="${hl ? '#FFFDF5' : '#141B29'}" text-anchor="middle">${t}</text>`;
    });
    return { caption: 'EXHIBIT · 1880s WOOD SLIDING TRAY', bg: '#F7EEDB', svg: grid };
  }

  if (qid === 10290 || /LISTEN.*SILENT|Scramble the glowing marquee/i.test(s)) {
    const letters = ['L', 'I', 'S', 'T', 'E', 'N'];
    let tiles = '';
    letters.forEach((ch, idx) => {
      const x = 44 + idx * 40;
      tiles += `<rect x="${x}" y="58" width="34" height="44" rx="6" fill="#FFD166" stroke="#6E3B23" stroke-width="2.5"/>`;
      tiles += `<text x="${x + 17}" y="88" font-family="sans-serif" font-size="24" font-weight="bold" fill="#141B29" text-anchor="middle">${ch}</text>`;
    });
    return {
      caption: 'EXHIBIT · MARQUEE LETTER TILES',
      bg: '#16202A',
      svg: `${tiles}<text x="160" y="132" font-family="sans-serif" font-size="13" font-weight="bold" fill="#00C4D4" text-anchor="middle">REARRANGE ALL SIX TILES</text>`,
    };
  }

  if (qid === 11048 || /Mouse's Tale|curves into the physical shape/i.test(s)) {
    return {
      caption: 'EXHIBIT · SHAPED VERSE SPECIMEN',
      bg: '#FAF2DF',
      svg: `
        <rect x="64" y="18" width="192" height="144" rx="4" fill="#FFFDF5" stroke="#6E3B23" stroke-width="2"/>
        <path d="M120,36 Q190,48 130,72 Q86,90 156,112 Q204,126 142,148" fill="none" stroke="#141B29" stroke-width="6" stroke-dasharray="14,5,9,4" stroke-linecap="round"/>
      `,
    };
  }

  if (qid === 11059 || /sunny prism splitting|SECOND prism upside down/i.test(s)) {
    return {
      caption: 'EXHIBIT · TWIN PRISM OPTICS BENCH',
      bg: '#16202A',
      svg: `
        <line x1="20" y1="88" x2="96" y2="88" stroke="#FFFDF5" stroke-width="4"/>
        <polygon points="90,118 122,56 154,118" fill="#00C4D4" fill-opacity="0.35" stroke="#FAF2DF" stroke-width="2.5"/>
        <line x1="128" y1="74" x2="188" y2="62" stroke="#E6397A" stroke-width="3"/>
        <line x1="130" y1="84" x2="190" y2="84" stroke="#F2A922" stroke-width="3"/>
        <line x1="132" y1="94" x2="192" y2="106" stroke="#00C4D4" stroke-width="3"/>
        <polygon points="168,56 200,118 232,56" fill="#00C4D4" fill-opacity="0.35" stroke="#FAF2DF" stroke-width="2.5"/>
        <line x1="210" y1="88" x2="296" y2="88" stroke="#FFFDF5" stroke-width="4" stroke-dasharray="6,4"/>
        <text x="262" y="76" font-family="sans-serif" font-size="12" font-weight="bold" fill="#FFD166" text-anchor="middle">?</text>
      `,
    };
  }

  if (qid === 11079 || /pH test strip|sour pickle|milky antacid/i.test(s)) {
    return {
      caption: 'EXHIBIT · LITMUS TEST STRIPS',
      bg: '#FAF2DF',
      svg: `
        <rect x="78" y="92" width="54" height="58" rx="6" fill="#D4F0C8" stroke="#008B94" stroke-width="2.5"/>
        <rect x="96" y="34" width="18" height="74" rx="2" fill="#1746A2" stroke="#141B29" stroke-width="1.5"/>
        <rect x="96" y="84" width="18" height="24" fill="#D92B3A"/>
        <rect x="188" y="92" width="54" height="58" rx="6" fill="#E8EEF5" stroke="#008B94" stroke-width="2.5"/>
        <rect x="206" y="34" width="18" height="74" rx="2" fill="#D92B3A" stroke="#141B29" stroke-width="1.5"/>
        <rect x="206" y="84" width="18" height="24" fill="#1746A2"/>
        <text x="105" y="164" font-family="sans-serif" font-size="11" font-weight="bold" fill="#141B29" text-anchor="middle">BRINE</text>
        <text x="215" y="164" font-family="sans-serif" font-size="11" font-weight="bold" fill="#141B29" text-anchor="middle">ANTACID</text>
      `,
    };
  }

  if (qid === 11098 || /rotary telephone.*finger stop/i.test(s)) {
    let holes = '';
    for (let i = 0; i < 10; i++) {
      const ang = (-120 + i * 26) * (Math.PI / 180);
      const cx = 160 + Math.cos(ang) * 40;
      const cy = 92 + Math.sin(ang) * 40;
      holes += `<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="8" fill="#141B29"/>`;
    }
    return {
      caption: 'EXHIBIT · ROTARY DIAL ASSEMBLY',
      bg: '#FAF2DF',
      svg: `
        <circle cx="160" cy="92" r="56" fill="#F2A922" stroke="#141B29" stroke-width="3"/>
        <circle cx="160" cy="92" r="22" fill="#FFFDF5" stroke="#141B29" stroke-width="2"/>
        ${holes}
        <path d="M196,120 L216,136 L208,144 L188,128 Z" fill="#00C4D4" stroke="#141B29" stroke-width="2"/>
      `,
    };
  }

  if (qid === 11110 || /bowling ball resting on a stretched trampoline/i.test(s)) {
    return {
      caption: 'EXHIBIT · CURVED GRID DEMONSTRATION',
      bg: '#16202A',
      svg: `
        <path d="M36,70 Q160,145 284,70" fill="none" stroke="#00C4D4" stroke-width="2"/>
        <path d="M50,90 Q160,165 270,90" fill="none" stroke="#00C4D4" stroke-width="2"/>
        <path d="M64,50 Q160,120 256,50" fill="none" stroke="#00C4D4" stroke-width="2"/>
        <line x1="90" y1="42" x2="120" y2="126" stroke="#00C4D4" stroke-width="1.5"/>
        <line x1="230" y1="42" x2="200" y2="126" stroke="#00C4D4" stroke-width="1.5"/>
        <circle cx="160" cy="96" r="22" fill="#FF6B35" stroke="#FFD166" stroke-width="2.5"/>
        <circle cx="212" cy="74" r="6" fill="#FFFDF5"/>
      `,
    };
  }

  if (qid === 11126 || /green medical cross glowing above a European/i.test(s)) {
    return {
      caption: 'EXHIBIT · EUROPEAN STREET SIGN',
      bg: '#16202A',
      svg: `
        <rect x="136" y="34" width="48" height="112" rx="6" fill="#16A34A" stroke="#FAF2DF" stroke-width="3"/>
        <rect x="104" y="66" width="112" height="48" rx="6" fill="#16A34A" stroke="#FAF2DF" stroke-width="3"/>
        <rect x="140" y="38" width="40" height="104" rx="4" fill="#22C55E"/>
        <rect x="108" y="70" width="104" height="40" rx="4" fill="#22C55E"/>
      `,
    };
  }

  if (qid === 11139 || /striped red-and-white pole twirling/i.test(s)) {
    return {
      caption: 'EXHIBIT · STRIPED STREET POLE',
      bg: '#FAF2DF',
      svg: `
        <circle cx="160" cy="30" r="12" fill="#D9A441" stroke="#141B29" stroke-width="2"/>
        <rect x="140" y="42" width="40" height="100" rx="6" fill="#FFFDF5" stroke="#141B29" stroke-width="2.5"/>
        <polygon points="140,56 180,44 180,62 140,74" fill="#D92B3A"/>
        <polygon points="140,86 180,74 180,92 140,104" fill="#1746A2"/>
        <polygon points="140,116 180,104 180,122 140,134" fill="#D92B3A"/>
        <circle cx="160" cy="150" r="10" fill="#D9A441" stroke="#141B29" stroke-width="2"/>
      `,
    };
  }

  if (qid === 11246 || qid === 14581 || /eye doctor chart|giant.*letter "E"/i.test(s)) {
    return {
      caption: 'EXHIBIT · 1862 CLINICAL WALL CHART',
      bg: '#FAF2DF',
      svg: `
        <rect x="92" y="18" width="136" height="144" rx="4" fill="#FFFDF5" stroke="#141B29" stroke-width="2.5"/>
        <text x="160" y="64" font-family="serif" font-size="44" font-weight="bold" fill="#141B29" text-anchor="middle">E</text>
        <text x="160" y="92" font-family="serif" font-size="22" font-weight="bold" fill="#141B29" text-anchor="middle">F  P</text>
        <text x="160" y="114" font-family="serif" font-size="15" font-weight="bold" fill="#141B29" text-anchor="middle">T  O  Z</text>
        <line x1="112" y1="126" x2="208" y2="126" stroke="#16A34A" stroke-width="2.5"/>
        <text x="160" y="142" font-family="serif" font-size="11" font-weight="bold" fill="#141B29" text-anchor="middle">L P E D</text>
      `,
    };
  }

  if (qid === 11268 || /seesaw balanced flat|100-pound parent/i.test(s)) {
    return {
      caption: 'EXHIBIT · BALANCED FULCRUM BEAM',
      bg: '#FAF2DF',
      svg: `
        <polygon points="142,144 160,102 178,144" fill="#6E3B23" stroke="#141B29" stroke-width="2"/>
        <rect x="44" y="92" width="232" height="10" rx="3" fill="#F2A922" stroke="#141B29" stroke-width="2"/>
        <circle cx="106" cy="70" r="18" fill="#1746A2" stroke="#141B29" stroke-width="2"/>
        <text x="106" y="74" font-family="sans-serif" font-size="11" font-weight="bold" fill="#FFFDF5" text-anchor="middle">100 lb</text>
        <circle cx="256" cy="78" r="12" fill="#FF6B35" stroke="#141B29" stroke-width="2"/>
        <text x="256" y="82" font-family="sans-serif" font-size="10" font-weight="bold" fill="#FFFDF5" text-anchor="middle">50</text>
      `,
    };
  }

  if (qid === 11324 || qid === 14532 || /little square "Save" button|Save Document/i.test(s)) {
    return {
      caption: 'EXHIBIT · TOOLBAR ICON SPECIMEN',
      bg: '#FAF2DF',
      svg: `
        <polygon points="104,28 202,28 216,42 216,152 104,152" fill="#1746A2" stroke="#141B29" stroke-width="3"/>
        <rect x="128" y="28" width="60" height="40" fill="#D5DCE4" stroke="#141B29" stroke-width="2"/>
        <rect x="166" y="34" width="14" height="28" fill="#1746A2"/>
        <rect x="122" y="90" width="76" height="54" rx="4" fill="#FFFDF5" stroke="#141B29" stroke-width="2"/>
        <line x1="132" y1="108" x2="188" y2="108" stroke="#008B94" stroke-width="2"/>
        <line x1="132" y1="124" x2="188" y2="124" stroke="#008B94" stroke-width="2"/>
      `,
    };
  }

  if (qid === 11419 || qid === 14468 || /winged rod.*TWO snakes/i.test(s)) {
    return {
      caption: 'EXHIBIT · WINGED STAFF EMBLEM',
      bg: '#FAF2DF',
      svg: `
        <rect x="156" y="36" width="8" height="114" rx="4" fill="#D9A441" stroke="#141B29" stroke-width="1.5"/>
        <circle cx="160" cy="34" r="9" fill="#D9A441" stroke="#141B29" stroke-width="1.5"/>
        <path d="M156,48 C118,26 88,36 86,58 C108,58 134,58 156,62" fill="#008B94" stroke="#141B29" stroke-width="2"/>
        <path d="M164,48 C202,26 232,36 234,58 C212,58 186,58 164,62" fill="#008B94" stroke="#141B29" stroke-width="2"/>
        <path d="M142,140 Q186,118 142,96 Q186,74 148,58" fill="none" stroke="#D92B3A" stroke-width="5" stroke-linecap="round"/>
        <path d="M178,140 Q134,118 178,96 Q134,74 172,58" fill="none" stroke="#1746A2" stroke-width="5" stroke-linecap="round"/>
      `,
    };
  }

  if (qid === 11473 || /red, green, and blue phosphor stripes/i.test(s)) {
    let stripes = '';
    for (let i = 0; i < 6; i++) {
      const x = 44 + i * 39;
      stripes += `<rect x="${x}" y="30" width="11" height="120" rx="4" fill="#EF4444"/>`;
      stripes += `<rect x="${x + 13}" y="30" width="11" height="120" rx="4" fill="#22C55E"/>`;
      stripes += `<rect x="${x + 26}" y="30" width="11" height="120" rx="4" fill="#3B82F6"/>`;
    }
    return { caption: 'EXHIBIT · CRT PHOSPHOR MACRO VIEW', bg: '#111315', svg: stripes };
  }

  if (qid === 11488 || /AMBULANCE printed backward/i.test(s)) {
    return {
      caption: 'EXHIBIT · EMERGENCY VEHICLE HOOD',
      bg: '#FAF2DF',
      svg: `
        <rect x="44" y="42" width="232" height="96" rx="12" fill="#FFFDF5" stroke="#D92B3A" stroke-width="4"/>
        <g transform="translate(320,0) scale(-1,1)">
          <text x="160" y="102" font-family="sans-serif" font-size="28" font-weight="bold" fill="#D92B3A" text-anchor="middle">AMBULANCE</text>
        </g>
      `,
    };
  }

  if (qid === 11565 || /TWO razor-thin parallel slits/i.test(s)) {
    return {
      caption: 'EXHIBIT · DOUBLE-SLIT INTERFERENCE PATTERN',
      bg: '#16202A',
      svg: `
        <rect x="94" y="24" width="10" height="50" fill="#94A3B8"/>
        <rect x="94" y="84" width="10" height="14" fill="#94A3B8"/>
        <rect x="94" y="108" width="10" height="50" fill="#94A3B8"/>
        <line x1="26" y1="90" x2="94" y2="90" stroke="#FF6B35" stroke-width="4"/>
        <rect x="234" y="24" width="14" height="134" fill="#1F2937" stroke="#FAF2DF" stroke-width="1.5"/>
        <rect x="234" y="34" width="14" height="12" fill="#FF6B35" opacity="0.5"/>
        <rect x="234" y="58" width="14" height="14" fill="#FF6B35" opacity="0.8"/>
        <rect x="234" y="82" width="14" height="16" fill="#FF6B35"/>
        <rect x="234" y="108" width="14" height="14" fill="#FF6B35" opacity="0.8"/>
        <rect x="234" y="134" width="14" height="12" fill="#FF6B35" opacity="0.5"/>
      `,
    };
  }

  if (qid === 11603 || /Indian-head silhouette and bullseye rings/i.test(s)) {
    return {
      caption: 'EXHIBIT · 1960s MONOSCOPE TEST CARD',
      bg: '#16202A',
      svg: `
        <circle cx="160" cy="90" r="68" fill="#FAF2DF" stroke="#141B29" stroke-width="3"/>
        <circle cx="160" cy="90" r="52" fill="none" stroke="#141B29" stroke-width="2"/>
        <circle cx="160" cy="90" r="32" fill="none" stroke="#141B29" stroke-width="2"/>
        <circle cx="160" cy="90" r="10" fill="#141B29"/>
        <line x1="80" y1="90" x2="240" y2="90" stroke="#141B29" stroke-width="2"/>
        <line x1="160" y1="16" x2="160" y2="164" stroke="#141B29" stroke-width="2"/>
        <rect x="34" y="42" width="38" height="96" fill="#008B94"/>
        <rect x="248" y="42" width="38" height="96" fill="#F2A922"/>
      `,
    };
  }

  if (qid === 11681 || /green radar sweep rotating/i.test(s)) {
    return {
      caption: 'EXHIBIT · CRT PHOSPHOR RADAR SCOPE',
      bg: '#0E2417',
      svg: `
        <circle cx="160" cy="90" r="68" fill="#102D1B" stroke="#D9A441" stroke-width="3"/>
        <circle cx="160" cy="90" r="46" fill="none" stroke="#22C55E" stroke-opacity="0.4" stroke-width="1.5"/>
        <circle cx="160" cy="90" r="24" fill="none" stroke="#22C55E" stroke-opacity="0.4" stroke-width="1.5"/>
        <path d="M160,90 L214,48 A68,68 0 0,1 226,98 Z" fill="#4ADE80" fill-opacity="0.35"/>
        <line x1="160" y1="90" x2="226" y2="98" stroke="#86EFAC" stroke-width="2.5"/>
        <circle cx="196" cy="68" r="5" fill="#86EFAC"/>
      `,
    };
  }

  if (qid === 12345 || /red-hooded boy pedals a flying BMX/i.test(s)) {
    return {
      caption: 'EXHIBIT · 1982 NIGHT SKY SILHOUETTE',
      bg: '#16202A',
      svg: `
        <circle cx="160" cy="86" r="60" fill="#FFF6E3"/>
        <circle cx="136" cy="118" r="14" fill="none" stroke="#141B29" stroke-width="4"/>
        <circle cx="188" cy="118" r="14" fill="none" stroke="#141B29" stroke-width="4"/>
        <path d="M136,118 L156,96 L184,96 L188,118 M156,96 L150,76 L168,76" fill="none" stroke="#141B29" stroke-width="4"/>
        <circle cx="152" cy="64" r="9" fill="#D92B3A"/>
        <rect x="180" y="84" width="16" height="14" fill="#141B29"/>
      `,
    };
  }

  if (qid === 13030 || /red-white-and-blue MLB batter silhouette/i.test(s)) {
    return {
      caption: 'EXHIBIT · 1968 BASEBALL LEAGUE EMBLEM',
      bg: '#FAF2DF',
      svg: `
        <rect x="64" y="42" width="192" height="96" rx="16" fill="#FAF2DF" stroke="#141B29" stroke-width="3"/>
        <path d="M70,48 L156,48 L156,132 L70,132 Z" fill="#1746A2"/>
        <path d="M164,48 L250,48 L250,132 L164,132 Z" fill="#D92B3A"/>
        <circle cx="158" cy="70" r="10" fill="#FFFDF5"/>
        <path d="M148,80 L172,82 L166,128 L142,128 Z" fill="#FFFDF5"/>
        <line x1="170" y1="78" x2="188" y2="54" stroke="#FFFDF5" stroke-width="5" stroke-linecap="round"/>
        <circle cx="110" cy="90" r="6" fill="#FFFDF5"/>
      `,
    };
  }

  if (qid === 13541 || /copper-colored island silhouette.*olive branches/i.test(s)) {
    return {
      caption: 'EXHIBIT · MEDITERRANEAN ISLAND BANNER',
      bg: '#FAF2DF',
      svg: `
        <rect x="60" y="34" width="200" height="112" fill="#FFFDF5" stroke="#141B29" stroke-width="2.5"/>
        <path d="M120,86 Q142,68 176,74 L208,60 L194,82 Q166,98 130,96 Z" fill="#D97724" stroke="#6E3B23" stroke-width="1.5"/>
        <path d="M114,110 Q138,128 160,124" fill="none" stroke="#4D7C0F" stroke-width="4" stroke-linecap="round"/>
        <path d="M206,110 Q182,128 160,124" fill="none" stroke="#4D7C0F" stroke-width="4" stroke-linecap="round"/>
      `,
    };
  }

  if (qid === 13730 || /line-drawn cube stares off the screen/i.test(s)) {
    return {
      caption: 'EXHIBIT · AMBIGUOUS WIREFRAME CUBE',
      bg: '#FAF2DF',
      svg: `
        <rect x="102" y="36" width="76" height="76" fill="none" stroke="#141B29" stroke-width="3"/>
        <rect x="142" y="68" width="76" height="76" fill="none" stroke="#1746A2" stroke-width="3"/>
        <line x1="102" y1="36" x2="142" y2="68" stroke="#141B29" stroke-width="2.5"/>
        <line x1="178" y1="36" x2="218" y2="68" stroke="#141B29" stroke-width="2.5"/>
        <line x1="102" y1="112" x2="142" y2="144" stroke="#141B29" stroke-width="2.5"/>
        <line x1="178" y1="112" x2="218" y2="144" stroke="#141B29" stroke-width="2.5"/>
      `,
    };
  }

  if (qid === 13806 || /ceremonial vase.*two noses nearly touch/i.test(s)) {
    return {
      caption: 'EXHIBIT · FIGURE-GROUND SILHOUETTE',
      bg: '#FAF2DF',
      svg: `
        <rect x="78" y="24" width="164" height="132" fill="#141B29" rx="6"/>
        <path d="M128,28 L192,28 C178,44 176,56 184,72 C170,84 168,94 182,110 C170,124 174,136 196,152 L124,152 C146,136 150,124 138,110 C152,94 150,84 136,72 C144,56 142,44 128,28 Z" fill="#FAF2DF"/>
      `,
    };
  }

  if (qid === 14290 || /white three-dot curved fan icon/i.test(s)) {
    return {
      caption: 'EXHIBIT · WIRELESS ICON PLATE',
      bg: '#1746A2',
      svg: `
        <path d="M84,74 A106,106 0 0,1 236,74" fill="none" stroke="#FFFDF5" stroke-width="11" stroke-linecap="round"/>
        <path d="M108,98 A72,72 0 0,1 212,98" fill="none" stroke="#FFFDF5" stroke-width="11" stroke-linecap="round"/>
        <path d="M132,120 A40,40 0 0,1 188,120" fill="none" stroke="#FFFDF5" stroke-width="11" stroke-linecap="round"/>
        <circle cx="160" cy="142" r="10" fill="#FFD166"/>
      `,
    };
  }

  if (qid === 14323 || /diamond hazard placard divided into blue, red, yellow/i.test(s)) {
    return {
      caption: 'EXHIBIT · 4-QUADRANT LAB PLACARD',
      bg: '#FAF2DF',
      svg: `
        <g transform="translate(160,90) rotate(45)">
          <rect x="-46" y="-46" width="46" height="46" fill="#1746A2" stroke="#141B29" stroke-width="2"/>
          <rect x="0" y="-46" width="46" height="46" fill="#D92B3A" stroke="#141B29" stroke-width="2"/>
          <rect x="-46" y="0" width="46" height="46" fill="#FFFDF5" stroke="#141B29" stroke-width="2"/>
          <rect x="0" y="0" width="46" height="46" fill="#FFD166" stroke="#141B29" stroke-width="2"/>
        </g>
        <text x="160" y="60" font-family="sans-serif" font-size="16" font-weight="bold" fill="#FFFDF5" text-anchor="middle">3</text>
        <text x="128" y="96" font-family="sans-serif" font-size="16" font-weight="bold" fill="#FFFDF5" text-anchor="middle">2</text>
        <text x="192" y="96" font-family="sans-serif" font-size="16" font-weight="bold" fill="#141B29" text-anchor="middle">1</text>
      `,
    };
  }

  if (qid === 14340 || /ECG monitor drawing spiky peaks labeled P, Q, R, S/i.test(s)) {
    return {
      caption: 'EXHIBIT · CLINICAL TRACE MONITOR',
      bg: '#102A24',
      svg: `
        <polyline points="20,104 68,104 78,94 88,104 102,104 110,118 122,36 134,132 144,104 166,104 180,88 194,104 244,104 254,94 264,104 300,104" fill="none" stroke="#4ADE80" stroke-width="3.5" stroke-linejoin="round"/>
        <text x="78" y="84" font-family="sans-serif" font-size="11" font-weight="bold" fill="#FAF2DF" text-anchor="middle">P</text>
        <text x="122" y="28" font-family="sans-serif" font-size="11" font-weight="bold" fill="#FFD166" text-anchor="middle">R</text>
        <text x="136" y="148" font-family="sans-serif" font-size="11" font-weight="bold" fill="#FAF2DF" text-anchor="middle">S</text>
        <text x="180" y="78" font-family="sans-serif" font-size="11" font-weight="bold" fill="#FAF2DF" text-anchor="middle">T</text>
      `,
    };
  }

  if (qid === 14387 || /multicolored dots hiding the secret number "74"/i.test(s)) {
    const dots = [
      [130, 56, '#E6397A'], [148, 56, '#E6397A'], [162, 56, '#E6397A'], [152, 74, '#FF6B35'], [144, 92, '#E6397A'], [138, 112, '#FF6B35'],
      [182, 58, '#E6397A'], [178, 76, '#FF6B35'], [176, 92, '#E6397A'], [194, 92, '#FF6B35'], [196, 72, '#E6397A'], [196, 112, '#FF6B35'],
      [104, 72, '#4D7C0F'], [114, 108, '#65A30D'], [164, 126, '#4D7C0F'], [216, 86, '#65A30D'], [120, 42, '#84CC16'], [208, 118, '#4D7C0F'],
    ] as const;
    let dSvg = `<circle cx="160" cy="90" r="64" fill="#FAF2DF" stroke="#6E3B23" stroke-width="2.5"/>`;
    for (const [cx, cy, col] of dots) {
      dSvg += `<circle cx="${cx}" cy="${cy}" r="7" fill="${col}"/>`;
    }
    return { caption: 'EXHIBIT · DOTTED PLATE SCREEN', bg: '#E7E5E4', svg: dSvg };
  }

  if (qid === 14496 || /circular power symbol—a vertical line piercing/i.test(s)) {
    return {
      caption: 'EXHIBIT · CHASSIS SWITCH SYMBOL',
      bg: '#16202A',
      svg: `
        <path d="M126,56 A52,52 0 1,0 194,56" fill="none" stroke="#00C4D4" stroke-width="11" stroke-linecap="round"/>
        <line x1="160" y1="30" x2="160" y2="88" stroke="#FFD166" stroke-width="11" stroke-linecap="round"/>
      `,
    };
  }

  if (qid === 14641 || /three-pronged USB logo ending in a circle, a triangle/i.test(s)) {
    return {
      caption: 'EXHIBIT · CONNECTOR SCHEMATIC ICON',
      bg: '#FAF2DF',
      svg: `
        <line x1="68" y1="90" x2="236" y2="90" stroke="#141B29" stroke-width="6"/>
        <circle cx="72" cy="90" r="12" fill="#1746A2"/>
        <polygon points="248,90 228,78 228,102" fill="#141B29"/>
        <path d="M116,90 L142,56 L176,56" fill="none" stroke="#141B29" stroke-width="5"/>
        <circle cx="182" cy="56" r="10" fill="#FF6B35"/>
        <path d="M140,90 L166,124 L198,124" fill="none" stroke="#141B29" stroke-width="5"/>
        <rect x="196" y="114" width="18" height="18" fill="#008B94"/>
      `,
    };
  }

  if (qid === 14644 || /2019 glowing amber doughnut photo/i.test(s)) {
    return {
      caption: 'EXHIBIT · RADIO TELESCOPE RECONSTRUCTION',
      bg: '#110C09',
      svg: `
        <circle cx="160" cy="90" r="56" fill="#FF6B35" fill-opacity="0.45"/>
        <circle cx="160" cy="90" r="44" fill="#F2A922" fill-opacity="0.85"/>
        <circle cx="160" cy="96" r="38" fill="#FFD166" fill-opacity="0.7"/>
        <circle cx="160" cy="90" r="24" fill="#050505"/>
      `,
    };
  }

  if (qid === 14691 || /1953 X-ray "Photo 51"/i.test(s)) {
    return {
      caption: 'EXHIBIT · 1953 X-RAY DIFFRACTION FILM',
      bg: '#16202A',
      svg: `
        <circle cx="160" cy="90" r="64" fill="#E2E8F0" stroke="#141B29" stroke-width="4"/>
        <line x1="118" y1="48" x2="202" y2="132" stroke="#334155" stroke-width="5" stroke-dasharray="8,8"/>
        <line x1="202" y1="48" x2="118" y2="132" stroke="#334155" stroke-width="5" stroke-dasharray="8,8"/>
        <circle cx="160" cy="90" r="10" fill="#FFFDF5" stroke="#334155" stroke-width="2"/>
      `,
    };
  }

  if (qid === 14752 || /oscilloscope screen tracing glowing green pretzel/i.test(s)) {
    return {
      caption: 'EXHIBIT · HARMONIC OSCILLOSCOPE TRACE',
      bg: '#0E2417',
      svg: `
        <rect x="64" y="24" width="192" height="132" rx="12" fill="#102D1B" stroke="#D9A441" stroke-width="3"/>
        <path d="M96,90 C96,44 160,44 160,90 C160,136 224,136 224,90 C224,44 160,44 160,90 C160,136 96,136 96,90 Z" fill="none" stroke="#4ADE80" stroke-width="4"/>
      `,
    };
  }

  if (qid === 14839 || /six-sided organic hexagon ring drawn with a crisp inner circle/i.test(s)) {
    return {
      caption: 'EXHIBIT · AROMATIC RING STRUCTURE',
      bg: '#FAF2DF',
      svg: `
        <polygon points="160,34 208,62 208,118 160,146 112,118 112,62" fill="#FFFDF5" stroke="#141B29" stroke-width="4"/>
        <circle cx="160" cy="90" r="30" fill="none" stroke="#008B94" stroke-width="4"/>
      `,
    };
  }

  if (qid === 15207 || /Starry Night.*flame-shaped silhouette/i.test(s)) {
    return {
      caption: 'EXHIBIT · 1889 NIGHT CANVAS LEFT EDGE',
      bg: '#1746A2',
      svg: `
        <circle cx="236" cy="54" r="22" fill="#FFD166"/>
        <path d="M126,72 Q166,46 206,72 Q166,94 126,72" fill="none" stroke="#93C5FD" stroke-width="5"/>
        <path d="M62,168 L74,76 Q82,30 92,48 Q104,76 112,168 Z" fill="#1F2937" stroke="#141B29" stroke-width="2"/>
        <path d="M74,168 L84,56" stroke="#374151" stroke-width="3"/>
      `,
    };
  }

  if (qid === 15216 || /Supermarine Spitfire.*silhouette/i.test(s)) {
    return {
      caption: 'EXHIBIT · TOP-DOWN AIRFRAME PLANFORM',
      bg: '#B8DCE0',
      svg: `
        <ellipse cx="160" cy="86" rx="108" ry="26" fill="#4D7C0F" stroke="#141B29" stroke-width="2.5"/>
        <rect x="148" y="34" width="24" height="106" rx="10" fill="#65A30D" stroke="#141B29" stroke-width="2"/>
        <ellipse cx="160" cy="134" rx="34" ry="10" fill="#4D7C0F" stroke="#141B29" stroke-width="2"/>
        <circle cx="92" cy="86" r="10" fill="#1746A2" stroke="#FFFDF5" stroke-width="3"/>
        <circle cx="228" cy="86" r="10" fill="#1746A2" stroke="#FFFDF5" stroke-width="3"/>
      `,
    };
  }

  if (qid === 15961 || qid === 16898 || /Marilyn Monroe|subway grate erupts/i.test(s)) {
    return {
      caption: 'EXHIBIT · 1954 LEXINGTON AVE GRATE',
      bg: '#16202A',
      svg: `
        <rect x="90" y="144" width="140" height="14" fill="#64748B" stroke="#141B29" stroke-width="2"/>
        <line x1="108" y1="144" x2="108" y2="158" stroke="#141B29" stroke-width="2"/>
        <line x1="160" y1="144" x2="160" y2="158" stroke="#141B29" stroke-width="2"/>
        <line x1="212" y1="144" x2="212" y2="158" stroke="#141B29" stroke-width="2"/>
        <path d="M138,70 L182,70 L214,124 Q160,136 106,124 Z" fill="#FFFDF5" stroke="#CBD5E1" stroke-width="2"/>
        <circle cx="160" cy="48" r="13" fill="#FFD166"/>
        <line x1="148" y1="124" x2="144" y2="144" stroke="#FDBA74" stroke-width="6"/>
        <line x1="172" y1="124" x2="176" y2="144" stroke="#FDBA74" stroke-width="6"/>
      `,
    };
  }

  if (qid === 16238 || /compass rose.*North points straight up/i.test(s)) {
    return {
      caption: 'EXHIBIT · CARTOGRAPHER COMPASS ROSE',
      bg: '#FAF2DF',
      svg: `
        <circle cx="160" cy="90" r="56" fill="#FFFDF5" stroke="#6E3B23" stroke-width="3"/>
        <polygon points="160,26 170,78 224,90 170,102 160,154 150,102 96,90 150,78" fill="#F2A922" stroke="#141B29" stroke-width="2"/>
        <text x="160" y="20" font-family="serif" font-size="13" font-weight="bold" fill="#D92B3A" text-anchor="middle">N</text>
        <text x="160" y="170" font-family="serif" font-size="13" font-weight="bold" fill="#141B29" text-anchor="middle">S</text>
        <text x="82" y="95" font-family="serif" font-size="13" font-weight="bold" fill="#141B29" text-anchor="middle">W</text>
        <text x="238" y="95" font-family="serif" font-size="14" font-weight="bold" fill="#008B94" text-anchor="middle">?</text>
      `,
    };
  }

  if (qid === 16250 || /casino die sitting flat with 6 pips/i.test(s)) {
    return {
      caption: 'EXHIBIT · STANDARD CASINO DIE',
      bg: '#166534',
      svg: `
        <rect x="114" y="44" width="92" height="92" rx="14" fill="#FFFDF5" stroke="#141B29" stroke-width="3"/>
        <circle cx="140" cy="66" r="7" fill="#141B29"/>
        <circle cx="140" cy="90" r="7" fill="#141B29"/>
        <circle cx="140" cy="114" r="7" fill="#141B29"/>
        <circle cx="180" cy="66" r="7" fill="#141B29"/>
        <circle cx="180" cy="90" r="7" fill="#141B29"/>
        <circle cx="180" cy="114" r="7" fill="#141B29"/>
      `,
    };
  }

  if (qid === 16278 || /overlapping on a chalkboard.*Felines/i.test(s)) {
    return {
      caption: 'EXHIBIT · CHALKBOARD VENN DIAGRAM',
      bg: '#1E3A2F',
      svg: `
        <circle cx="128" cy="90" r="52" fill="#00C4D4" fill-opacity="0.22" stroke="#FFFDF5" stroke-width="3"/>
        <circle cx="192" cy="90" r="52" fill="#F2A922" fill-opacity="0.22" stroke="#FFFDF5" stroke-width="3"/>
        <text x="102" y="94" font-family="sans-serif" font-size="12" font-weight="bold" fill="#FFFDF5" text-anchor="middle">FELINES</text>
        <text x="218" y="94" font-family="sans-serif" font-size="11" font-weight="bold" fill="#FFFDF5" text-anchor="middle">BLACK PETS</text>
        <text x="160" y="95" font-family="sans-serif" font-size="16" font-weight="bold" fill="#FFD166" text-anchor="middle">?</text>
      `,
    };
  }

  if (qid === 16288 || /iron skillet pointing west.*northern Texas/i.test(s)) {
    return {
      caption: 'EXHIBIT · PLAINS STATE SILHOUETTE',
      bg: '#FAF2DF',
      svg: `
        <path d="M58,64 L254,64 L258,118 Q210,126 146,112 L134,82 L58,82 Z" fill="#FF6B35" stroke="#141B29" stroke-width="3"/>
        <rect x="86" y="122" width="174" height="30" fill="#D9A441" fill-opacity="0.35" stroke="#6E3B23" stroke-width="1.5" stroke-dasharray="4,3"/>
        <text x="174" y="142" font-family="sans-serif" font-size="11" font-weight="bold" fill="#6E3B23" text-anchor="middle">TEXAS BORDER</text>
      `,
    };
  }

  if (qid === 16313 || /green-and-white.*scarlet red dragon/i.test(s)) {
    return {
      caption: 'EXHIBIT · CELTIC NATIONAL BANNER',
      bg: '#FAF2DF',
      svg: `
        <rect x="60" y="34" width="200" height="56" fill="#FFFDF5" stroke="#141B29" stroke-width="2"/>
        <rect x="60" y="90" width="200" height="56" fill="#16A34A" stroke="#141B29" stroke-width="2"/>
        <path d="M112,112 C112,84 134,64 160,72 L182,56 L174,80 C196,82 210,96 204,116 L180,104 L164,122 L144,108 L124,124 Z" fill="#D92B3A" stroke="#141B29" stroke-width="2"/>
      `,
    };
  }

  if (qid === 16372 || /Egyptian hieroglyph shaped like a cross topped with an oval/i.test(s)) {
    return {
      caption: 'EXHIBIT · TEMPLE RELIEF HIEROGLYPH',
      bg: '#F2D06B',
      svg: `
        <ellipse cx="160" cy="54" rx="22" ry="28" fill="none" stroke="#6E3B23" stroke-width="10"/>
        <line x1="112" y1="90" x2="208" y2="90" stroke="#6E3B23" stroke-width="12" stroke-linecap="round"/>
        <line x1="160" y1="80" x2="160" y2="152" stroke="#6E3B23" stroke-width="12" stroke-linecap="round"/>
      `,
    };
  }

  if (qid === 16439 || /interlocking colored rings.*Olympic/i.test(s)) {
    return {
      caption: 'EXHIBIT · INTERNATIONAL GAMES BANNER',
      bg: '#FFFDF5',
      svg: `
        <circle cx="102" cy="78" r="24" fill="none" stroke="#1746A2" stroke-width="5"/>
        <circle cx="160" cy="78" r="24" fill="none" stroke="#141B29" stroke-width="5"/>
        <circle cx="218" cy="78" r="24" fill="none" stroke="#D92B3A" stroke-width="5"/>
        <circle cx="131" cy="102" r="24" fill="none" stroke="#F2A922" stroke-width="5"/>
        <circle cx="189" cy="102" r="24" fill="none" stroke="#16A34A" stroke-width="5"/>
      `,
    };
  }

  if (qid === 16519 || /crimson vertical bars.*1965/i.test(s)) {
    return {
      caption: 'EXHIBIT · 1965 NATIONAL BANNER',
      bg: '#FAF2DF',
      svg: `
        <rect x="52" y="34" width="54" height="112" fill="#D92B3A"/>
        <rect x="106" y="34" width="108" height="112" fill="#FFFDF5"/>
        <rect x="214" y="34" width="54" height="112" fill="#D92B3A"/>
        <polygon points="160,52 170,74 190,70 182,90 198,100 176,108 178,122 162,116 162,130 158,130 158,116 142,122 144,108 122,100 138,90 130,70 150,74" fill="#D92B3A"/>
      `,
    };
  }

  if (qid === 16557 || /1970 Telstar.*World Cup ball/i.test(s)) {
    return {
      caption: 'EXHIBIT · 1970 TOURNAMENT MATCH BALL',
      bg: '#FAF2DF',
      svg: `
        <circle cx="160" cy="90" r="56" fill="#FFFDF5" stroke="#141B29" stroke-width="3"/>
        <polygon points="160,68 182,84 174,110 146,110 138,84" fill="#141B29"/>
        <polygon points="160,34 178,44 170,56 150,56 142,44" fill="#141B29"/>
        <polygon points="108,82 122,74 128,92 116,104 106,96" fill="#141B29"/>
        <polygon points="212,82 198,74 192,92 204,104 214,96" fill="#141B29"/>
        <line x1="160" y1="68" x2="160" y2="56" stroke="#141B29" stroke-width="2"/>
        <line x1="138" y1="84" x2="124" y2="86" stroke="#141B29" stroke-width="2"/>
        <line x1="182" y1="84" x2="196" y2="86" stroke="#141B29" stroke-width="2"/>
      `,
    };
  }

  if (qid === 16607 || /three-towered temple silhouette/i.test(s)) {
    return {
      caption: 'EXHIBIT · SOUTHEAST ASIAN FLAG',
      bg: '#FAF2DF',
      svg: `
        <rect x="52" y="34" width="216" height="28" fill="#1746A2"/>
        <rect x="52" y="62" width="216" height="56" fill="#D92B3A"/>
        <rect x="52" y="118" width="216" height="28" fill="#1746A2"/>
        <path d="M126,112 L194,112 L194,96 L182,96 L176,74 L170,96 L164,96 L160,64 L156,96 L150,96 L144,74 L138,96 L126,96 Z" fill="#FFFDF5"/>
      `,
    };
  }

  if (qid === 16639 || /diagonal X-cross.*sky-blue banner/i.test(s)) {
    return {
      caption: 'EXHIBIT · NORTHERN SALTIRE BANNER',
      bg: '#FAF2DF',
      svg: `
        <rect x="52" y="34" width="216" height="112" fill="#0072CE" stroke="#141B29" stroke-width="2"/>
        <line x1="56" y1="38" x2="264" y2="142" stroke="#FFFDF5" stroke-width="18"/>
        <line x1="264" y1="38" x2="56" y2="142" stroke="#FFFDF5" stroke-width="18"/>
      `,
    };
  }

  if (qid === 16702 || /topographic trail map.*tightly packed/i.test(s)) {
    return {
      caption: 'EXHIBIT · TOPOGRAPHIC CONTOUR PLATE',
      bg: '#FAF2DF',
      svg: `
        <ellipse cx="160" cy="90" rx="116" ry="62" fill="none" stroke="#9A5B25" stroke-width="2"/>
        <ellipse cx="164" cy="90" rx="92" ry="54" fill="none" stroke="#9A5B25" stroke-width="2"/>
        <ellipse cx="176" cy="90" rx="70" ry="44" fill="none" stroke="#9A5B25" stroke-width="2"/>
        <ellipse cx="192" cy="90" rx="48" ry="34" fill="none" stroke="#D92B3A" stroke-width="2.5"/>
        <ellipse cx="204" cy="90" rx="34" ry="26" fill="none" stroke="#D92B3A" stroke-width="2.5"/>
        <ellipse cx="212" cy="90" rx="22" ry="18" fill="none" stroke="#D92B3A" stroke-width="2.5"/>
      `,
    };
  }

  if (qid === 16947 || /green cylinder casts soft shadow.*square B/i.test(s)) {
    return {
      caption: 'EXHIBIT · CHECKERBOARD SHADOW ILLUSION',
      bg: '#FAF2DF',
      svg: `
        <rect x="86" y="30" width="36" height="30" fill="#6B7280"/>
        <rect x="122" y="30" width="36" height="30" fill="#D1D5DB"/>
        <rect x="158" y="30" width="36" height="30" fill="#6B7280"/>
        <rect x="194" y="30" width="36" height="30" fill="#D1D5DB"/>
        <rect x="86" y="60" width="36" height="30" fill="#D1D5DB"/>
        <rect x="122" y="60" width="36" height="30" fill="#6B7280"/>
        <rect x="158" y="60" width="36" height="30" fill="#D1D5DB"/>
        <rect x="194" y="60" width="36" height="30" fill="#6B7280"/>
        <rect x="86" y="90" width="36" height="30" fill="#6B7280"/>
        <rect x="122" y="90" width="36" height="30" fill="#9CA3AF"/>
        <rect x="158" y="90" width="36" height="30" fill="#6B7280"/>
        <rect x="194" y="90" width="36" height="30" fill="#D1D5DB"/>
        <rect x="186" y="24" width="32" height="58" rx="6" fill="#16A34A" stroke="#141B29" stroke-width="2"/>
        <text x="140" y="50" font-family="sans-serif" font-size="13" font-weight="bold" fill="#141B29" text-anchor="middle">A</text>
        <text x="140" y="110" font-family="sans-serif" font-size="13" font-weight="bold" fill="#FFFDF5" text-anchor="middle">B</text>
      `,
    };
  }

  if (qid === 17045 || /orange center dots.*tiny blue dots/i.test(s)) {
    let svg = `<circle cx="98" cy="90" r="15" fill="#FF6B35"/>`;
    for (let i = 0; i < 6; i++) {
      const a = (i * Math.PI) / 3;
      svg += `<circle cx="${(98 + Math.cos(a) * 44).toFixed(1)}" cy="${(90 + Math.sin(a) * 44).toFixed(1)}" r="20" fill="#1746A2"/>`;
    }
    svg += `<circle cx="222" cy="90" r="15" fill="#FF6B35"/>`;
    for (let i = 0; i < 8; i++) {
      const a = (i * Math.PI) / 4;
      svg += `<circle cx="${(222 + Math.cos(a) * 28).toFixed(1)}" cy="${(90 + Math.sin(a) * 28).toFixed(1)}" r="7" fill="#1746A2"/>`;
    }
    return { caption: 'EXHIBIT · RELATIVE SIZE ILLUSION', bg: '#FAF2DF', svg };
  }

  if (qid === 17062 || /1915 Postcard.*feathered hat/i.test(s)) {
    return {
      caption: 'EXHIBIT · 1915 AMBIGUOUS POSTCARD',
      bg: '#FAF2DF',
      svg: `
        <rect x="92" y="22" width="136" height="136" rx="8" fill="#FFFDF5" stroke="#6E3B23" stroke-width="3"/>
        <path d="M126,136 C128,104 140,86 164,76 C188,68 198,84 186,106 C174,124 166,136 166,136 Z" fill="#141B29"/>
        <path d="M138,68 C144,44 176,38 196,52 C178,56 166,68 138,68 Z" fill="#E6397A"/>
        <circle cx="164" cy="76" r="16" fill="#FDE68A"/>
      `,
    };
  }

  if (qid === 17240 || /zig-zag staircase.*looking down atop steps/i.test(s)) {
    return {
      caption: 'EXHIBIT · REVERSIBLE LINE STAIRCASE',
      bg: '#FFFDF5',
      svg: `
        <polygon points="74,40 164,40 246,120 246,142 198,142 198,118 160,118 160,94 122,94 122,70 74,70" fill="#E2E8F0" stroke="#141B29" stroke-width="3"/>
        <polyline points="74,40 122,40 122,70 160,70 160,94 198,94 198,118 246,118" fill="none" stroke="#141B29" stroke-width="3"/>
      `,
    };
  }

  if (qid === 17301 || /flat gray bars look bright along one edge/i.test(s)) {
    const shades = ['#E5E7EB', '#CBD5E1', '#94A3B8', '#64748B', '#475569'];
    let bars = '';
    shades.forEach((c, idx) => {
      bars += `<rect x="${40 + idx * 48}" y="30" width="48" height="120" fill="${c}"/>`;
    });
    return { caption: 'EXHIBIT · UNIFORM GRAY BANDS', bg: '#16202A', svg: bars };
  }

  if (qid === 17344 || /black-and-white patterned top.*rings of red/i.test(s)) {
    return {
      caption: 'EXHIBIT · ROTATING OPTICAL DISC',
      bg: '#FAF2DF',
      svg: `
        <circle cx="160" cy="90" r="62" fill="#FFFDF5" stroke="#141B29" stroke-width="3"/>
        <path d="M160,28 A62,62 0 0,0 160,152 Z" fill="#141B29"/>
        <path d="M174,64 A28,28 0 0,1 184,104" fill="none" stroke="#141B29" stroke-width="5"/>
        <path d="M182,52 A42,42 0 0,1 198,114" fill="none" stroke="#141B29" stroke-width="5"/>
        <path d="M170,40 A54,54 0 0,1 212,96" fill="none" stroke="#141B29" stroke-width="5"/>
      `,
    };
  }

  if (qid === 17460 || /twelve fuzzy pink circles.*emerald-green/i.test(s)) {
    let dots = `<line x1="154" y1="90" x2="166" y2="90" stroke="#141B29" stroke-width="2"/><line x1="160" y1="84" x2="160" y2="96" stroke="#141B29" stroke-width="2"/>`;
    for (let i = 0; i < 12; i++) {
      if (i === 2) continue;
      const a = (i * Math.PI) / 6;
      dots += `<circle cx="${(160 + Math.cos(a) * 56).toFixed(1)}" cy="${(90 + Math.sin(a) * 56).toFixed(1)}" r="9" fill="#F472B6" fill-opacity="0.78"/>`;
    }
    return { caption: 'EXHIBIT · 12-POINT FIXATION RING', bg: '#E5E7EB', svg: dots };
  }

  if (qid === 17498 || /1966 Orbit Frame.*Buzz Aldrin.*gold visor/i.test(s)) {
    return {
      caption: 'EXHIBIT · 1966 ORBITAL EVA FRAME',
      bg: '#090D12',
      svg: `
        <path d="M40,154 Q160,118 280,154 L280,174 L40,174 Z" fill="#008B94"/>
        <circle cx="160" cy="84" r="46" fill="#FFFDF5" stroke="#94A3B8" stroke-width="4"/>
        <ellipse cx="160" cy="84" rx="34" ry="26" fill="#F2A922" stroke="#6E3B23" stroke-width="2"/>
        <path d="M134,94 Q160,82 186,94" fill="none" stroke="#00C4D4" stroke-width="4"/>
      `,
    };
  }

  if (qid === 17502 || /Tiny white crosses.*matrix swell outward/i.test(s)) {
    let grid = '';
    for (let r = 0; r < 5; r++) {
      for (let c = 0; c < 7; c++) {
        const x = 62 + c * 28;
        const y = 30 + r * 24;
        const dark = (r + c) % 2 === 0;
        grid += `<rect x="${x}" y="${y}" width="28" height="24" fill="${dark ? '#141B29' : '#FFFDF5'}"/>`;
        if (r > 0 && c > 0 && r < 4 && c < 6) {
          grid += `<line x1="${x - 4}" y1="${y}" x2="${x + 4}" y2="${y}" stroke="#00C4D4" stroke-width="2"/>`;
          grid += `<line x1="${x}" y1="${y - 4}" x2="${x}" y2="${y + 4}" stroke="#00C4D4" stroke-width="2"/>`;
        }
      }
    }
    return { caption: 'EXHIBIT · CORNER-CROSS MATRIX PLATE', bg: '#FAF2DF', svg: grid };
  }

  // Broad thematic visual-inspection plates for remaining "Picture This..." / visual clues
  if (/^Picture This|^Picture (a|an|the|two|three|four)|^Monitor (Wireframe|Silhouette)|Look closely|Stare |Spot the|Examine /i.test(s)) {
    if (/Pac-Man|pizza/i.test(s)) {
      return {
        caption: 'EXHIBIT · 1980 ARCADE SILHOUETTE',
        bg: '#16202A',
        svg: `
          <path d="M160,90 L212,60 A60,60 0 1,0 212,120 Z" fill="#FFD166" stroke="#141B29" stroke-width="3"/>
          <circle cx="232" cy="90" r="8" fill="#FFFDF5"/>
          <circle cx="264" cy="90" r="8" fill="#FFFDF5"/>
        `,
      };
    }
    if (/Matterhorn|Toblerone/i.test(s)) {
      return {
        caption: 'EXHIBIT · ALPINE PEAK SILHOUETTE',
        bg: '#FAF2DF',
        svg: `
          <polygon points="74,148 166,28 246,148" fill="#6E3B23" stroke="#141B29" stroke-width="2.5"/>
          <polygon points="140,68 166,28 192,72 174,82 160,66" fill="#FFFDF5"/>
        `,
      };
    }
    if (/Saturn V|Launch Pad/i.test(s)) {
      return {
        caption: 'EXHIBIT · 1969 PAD 39A TELEMETRY',
        bg: '#1746A2',
        svg: `
          <ellipse cx="160" cy="144" rx="76" ry="18" fill="#FF6B35" fill-opacity="0.85"/>
          <rect x="146" y="34" width="28" height="96" fill="#FFFDF5" stroke="#141B29" stroke-width="2"/>
          <rect x="146" y="96" width="28" height="24" fill="#141B29"/>
          <polygon points="146,34 160,16 174,34" fill="#FFFDF5" stroke="#141B29" stroke-width="2"/>
        `,
      };
    }
    if (/flag|banner|stripes|canton/i.test(s)) {
      return {
        caption: 'EXHIBIT · VEXILLOLOGY MONITOR PLATE',
        bg: '#FAF2DF',
        svg: `
          <rect x="64" y="36" width="192" height="108" fill="#1746A2" stroke="#141B29" stroke-width="3"/>
          <rect x="64" y="72" width="192" height="36" fill="#FFFDF5"/>
          <rect x="64" y="108" width="192" height="36" fill="#D92B3A"/>
          <circle cx="160" cy="90" r="14" fill="#F2A922"/>
        `,
      };
    }
    if (/galaxy|Einstein|black hole|solar|orbit|sun|prism|rainbow|laser|x-ray|oscilloscope|radar/i.test(s)) {
      return {
        caption: 'EXHIBIT · STUDIO OPTICS & TELEMETRY',
        bg: '#16202A',
        svg: `
          <circle cx="160" cy="90" r="52" fill="none" stroke="#00C4D4" stroke-width="2.5" stroke-dasharray="6,4"/>
          <circle cx="160" cy="90" r="26" fill="#F2A922" fill-opacity="0.35" stroke="#FFD166" stroke-width="2.5"/>
          <circle cx="160" cy="38" r="6" fill="#FFFDF5"/>
          <circle cx="212" cy="90" r="6" fill="#FF6B35"/>
          <circle cx="160" cy="142" r="6" fill="#FFFDF5"/>
          <circle cx="108" cy="90" r="6" fill="#FF6B35"/>
        `,
      };
    }
    if (/test tube|flask|funnel|centrifuge|pH|crystal|lava lamp|rainbow sheen|chromatography/i.test(s)) {
      return {
        caption: 'EXHIBIT · STUDIO CHEMISTRY PLATE',
        bg: '#FAF2DF',
        svg: `
          <polygon points="134,34 186,34 210,142 110,142" fill="#E0F2FE" stroke="#008B94" stroke-width="3"/>
          <polygon points="122,98 198,98 206,138 114,138" fill="#E6397A" fill-opacity="0.75"/>
          <circle cx="150" cy="116" r="6" fill="#FFFDF5"/>
          <circle cx="172" cy="124" r="4" fill="#FFFDF5"/>
        `,
      };
    }
    if (/painting|canvas|vase|crown|mask|hieroglyph|statue|scroll|temple|silhouette|monument/i.test(s)) {
      return {
        caption: 'EXHIBIT · FINE ARTS & ARCHIVE FRAME',
        bg: '#FAF2DF',
        svg: `
          <rect x="64" y="24" width="192" height="132" rx="6" fill="#6E3B23" stroke="#D9A441" stroke-width="4"/>
          <rect x="78" y="38" width="164" height="104" fill="#FFFDF5"/>
          <circle cx="122" cy="72" r="18" fill="#F2A922"/>
          <polygon points="92,138 156,74 226,138" fill="#008B94"/>
          <polygon points="146,138 192,90 234,138" fill="#FF6B35" fill-opacity="0.85"/>
        `,
      };
    }
    if (/dish|soup|flatbread|coffee|churros|bento|corn|macaron|chef|toque/i.test(s)) {
      return {
        caption: 'EXHIBIT · TEST KITCHEN CLOSE-UP',
        bg: '#FAF2DF',
        svg: `
          <circle cx="160" cy="90" r="58" fill="#FFFDF5" stroke="#D9A441" stroke-width="4"/>
          <circle cx="160" cy="90" r="42" fill="#FF6B35" fill-opacity="0.22" stroke="#008B94" stroke-width="2" stroke-dasharray="5,4"/>
          <circle cx="144" cy="82" r="10" fill="#F2A922"/>
          <circle cx="176" cy="86" r="11" fill="#16A34A"/>
          <circle cx="160" cy="108" r="9" fill="#D92B3A"/>
        `,
      };
    }
    return {
      caption: 'EXHIBIT · STUDIO VISUAL SPOTLIGHT',
      bg: '#FAF2DF',
      svg: `
        <rect x="44" y="26" width="232" height="128" rx="10" fill="#FFFDF5" stroke="#008B94" stroke-width="3"/>
        <circle cx="160" cy="90" r="38" fill="#F2A922" fill-opacity="0.28" stroke="#D9A441" stroke-width="3"/>
        <circle cx="160" cy="90" r="16" fill="#008B94"/>
        <line x1="160" y1="36" x2="160" y2="54" stroke="#6E3B23" stroke-width="3"/>
        <line x1="160" y1="126" x2="160" y2="144" stroke="#6E3B23" stroke-width="3"/>
        <line x1="106" y1="90" x2="124" y2="90" stroke="#6E3B23" stroke-width="3"/>
        <line x1="196" y1="90" x2="214" y2="90" stroke="#6E3B23" stroke-width="3"/>
      `,
    };
  }

  return null;
}

export function renderPictureMonitorPlateV10(
  input: PictureMonitorRenderInputV10,
): PictureMonitorRenderResultV10 {
  const categoryKey = String(input.category || 'PHYSICS').toUpperCase();
  const slug = CATEGORY_PLATE_SLUG_V10[categoryKey] ?? 'physics';
  const bespoke = buildBespokeSpec(input);

  if (bespoke) {
    const dataUri = wrap1966MonitorSvg(bespoke.svg, bespoke.bg ?? '#FAF2DF');
    const deskLabel = bespoke.caption;
    const html = `
      <div class="ws10-picture-plate-frame ws10-picture-plate-frame--bespoke" data-plate-mode="bespoke" data-qid="${input.qid ?? ''}">
        <img class="ws10-picture-plate-img" src="${dataUri}" alt="${escHtmlV10(deskLabel)}" />
        <div class="ws10-picture-plate-caption">${escHtmlV10(deskLabel)}</div>
      </div>
    `.trim();
    return {
      html,
      isBespokeVisualPlate: true,
      deskLabel,
    };
  }

  const deskSubtitle = CATEGORY_DESK_SUBTITLES_V10[categoryKey] ?? `${categoryKey} DESK`;
  const deskLabel = 'CATEGORY DESK MONITOR';
  const plateSrc = `./assets/v7/plates/${slug}.jpg`;
  const html = `
    <div class="ws10-picture-plate-frame ws10-picture-plate-frame--desk" data-plate-mode="desk" data-category="${escHtmlV10(categoryKey)}">
      <img class="ws10-picture-plate-img" src="${plateSrc}" alt="${escHtmlV10(deskSubtitle)}" />
      <div class="ws10-picture-plate-caption">${escHtmlV10(deskLabel)} · ${escHtmlV10(deskSubtitle)}</div>
    </div>
  `.trim();
  return {
    html,
    isBespokeVisualPlate: false,
    deskLabel,
    deskSubtitle,
  };
}
