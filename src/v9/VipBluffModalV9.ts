// ============================================================================
// WORLD'S SMARTEST: 1966 IN LIVING COLOR (v12.0 AAA Hardware Showpiece)
// `src/v9/VipBluffModalV9.ts`
//
// 1966 *Hollywood Squares* Illuminated VIP Celebrity Cubby Showdown:
//   - Built around custom gouache `./assets/v12/vip_celebrity_cubby.webp`
//     (lit sunlit-walnut & `#11` tungsten bulb celebrity cubby + RCA desk mic)
//   - Seats the VIP's gouache portrait prominently inside the illuminated cubby
//   - Crisp Two-Tone Peacock/Cobalt Broadcast Monitor clue strip (`>= 14px` type,
//     ZERO `< 13px` micro-text!)
//   - Sculpted backlit `🤝 TRUST 'EM` (emerald/gold) vs `🚨 CALL BLUFF!`
//     (cerise/tangerine) contestant lock-in paddles
// ============================================================================

import {
  type AtlasSpriteEntryV9,
  type VipBluffScenarioV9,
} from '../v7/contracts_v7';
import {
  getAtlasSpriteEntryV9,
  loadAtlasManifestV9,
} from './ShowroomAndCatalogsV9';
import { splitClueForTwoToneMonitorV10 } from '../v10/CluePresentationFormatterV10';

function formatBlankSafeClueHtml(raw: string): string {
  const escaped = raw
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
  return escaped.replace(
    /(\[\s*_+\s*\][!?,.;:'"”’]*)/g,
    '<span style="white-space:nowrap">$1</span>',
  );
}

export type VipBluffOutcomeKindV9 =
  | 'HONEST_TRUSTED'
  | 'BLUFF_TRUSTED'
  | 'HONEST_CALLED'
  | 'BLUFF_CAUGHT';

export interface VipBluffDecisionResultV9 {
  readonly decision: 'TRUST' | 'CALL_BLUFF';
  readonly wasBluff: boolean;
  readonly deltaCash: number;
  readonly outcomeKind: VipBluffOutcomeKindV9;
  readonly scenario: VipBluffScenarioV9;
}

function createVipPortraitSpriteEl(
  entry: { readonly sprite: AtlasSpriteEntryV9; readonly assetUrl: string } | null,
  vipName: string,
): HTMLElement {
  const frame = document.createElement('div');
  frame.className = 'ws9-vip-portrait-frame ws12-vip-cubby-portrait';
  frame.setAttribute('role', 'img');
  frame.setAttribute('aria-label', `${vipName} 1966 Celebrity Portrait`);

  if (!entry) {
    frame.innerHTML = `<span class="ws12-vip-fallback-name">${vipName}</span>`;
    return frame;
  }

  const { sprite, assetUrl } = entry;
  const sizeX = (sprite.sheetW / sprite.w) * 100;
  const sizeY = (sprite.sheetH / sprite.h) * 100;
  const denomX = sprite.sheetW - sprite.w;
  const denomY = sprite.sheetH - sprite.h;
  const posX = denomX > 0 ? (sprite.x / denomX) * 100 : 0;
  const posY = denomY > 0 ? (sprite.y / denomY) * 100 : 0;

  frame.style.backgroundImage = `url("${assetUrl}")`;
  frame.style.backgroundRepeat = 'no-repeat';
  frame.style.backgroundSize = `${sizeX}% ${sizeY}%`;
  frame.style.backgroundPosition = `${posX}% ${posY}%`;
  return frame;
}

export interface VipBluffV13Context {
  readonly chainMultiplier?: number;
  readonly chainFlatBonus?: number;
  readonly chainBadgeLabel?: string;
  readonly reboundPotCash?: number;
}

export async function openVipBluffModalV9(opts: {
  root?: HTMLElement;
  scenario: VipBluffScenarioV9;
  tileValue: number;
  v13Context?: VipBluffV13Context;
  onPlayTapSfx?: () => void;
}): Promise<VipBluffDecisionResultV9> {
  await loadAtlasManifestV9();

  const host = opts.root ?? document.body;
  const { scenario } = opts;
  const safeVal = Math.max(100, Math.round(opts.tileValue || scenario.tileValue || 200));
  const chainMult = Math.max(1.0, opts.v13Context?.chainMultiplier ?? 1.0);
  const chainFlat = Math.max(0, Math.round(opts.v13Context?.chainFlatBonus ?? 0));
  const livePot = Math.max(0, Math.round(opts.v13Context?.reboundPotCash ?? 0));

  const trustHonestDelta = safeVal;
  const callBluffDelta = Math.round(safeVal * 1.5);
  // v13 Rebound Pot Law: ZERO banked cash deducted on a missed VIP Bluff!
  const trustBluffDelta = 0;
  const callHonestDelta = 0;

  const trustWinTotal =
    Math.round((trustHonestDelta * chainMult) / 25) * 25 + chainFlat + livePot;
  const callWinTotal =
    Math.round((callBluffDelta * chainMult) / 25) * 25 + chainFlat + livePot;

  const portraitEntry = getAtlasSpriteEntryV9(scenario.vip.targetId);

  return new Promise<VipBluffDecisionResultV9>((resolve) => {
    const backdrop = document.createElement('div');
    backdrop.className = 'ws9-modal-backdrop ws12-vip-modal-backdrop';
    backdrop.setAttribute('role', 'dialog');
    backdrop.setAttribute('aria-modal', 'true');
    backdrop.setAttribute('aria-label', `${scenario.vip.name} VIP Celebrity Bluff Square`);

    const card = document.createElement('div');
    card.className = 'ws9-vip-bluff-card ws12-vip-bluff-card';

    const header = document.createElement('header');
    header.className = 'ws9-shell-header ws12-vip-header';
    header.innerHTML = `
      <div class="ws12-vip-title-col">
        <span class="ws12-vip-kicker">★ HOLLYWOOD CELEBRITY SQUARE ★</span>
        <h2 class="ws12-vip-title">TRUST OR CALL BLUFF?</h2>
      </div>
      <div class="ws12-vip-header-pills">
        <span class="ws9-pill-badge ws12-vip-cat-pill">${scenario.category}</span>
        <span class="ws9-pill-badge ws12-vip-val-pill">$${safeVal.toLocaleString()}</span>
      </div>
    `;

    const body = document.createElement('div');
    body.className = 'ws9-shell-body ws12-vip-body';

    // 1. Crisp Two-Tone Peacock/Cobalt Broadcast Monitor Clue Strip (>= 14.5px type!)
    if (scenario.clueStem && scenario.clueStem.trim().length > 0) {
      const clueContextCard = document.createElement('div');
      clueContextCard.className = 'ws9-vip-clue-card ws12-vip-twotone-clue';

      const clueTopBand = document.createElement('div');
      clueTopBand.className = 'ws12-vip-clue-topband';
      clueTopBand.innerHTML = `
        <span class="ws12-vip-clue-badge">${scenario.category}</span>
        <span class="ws12-vip-clue-kicker">ON THE BOARD · STUDIO MONITOR</span>
      `;
      clueContextCard.appendChild(clueTopBand);

      const twoTone = splitClueForTwoToneMonitorV10(scenario.clueStem.trim());
      if (twoTone.contextLeadIn && twoTone.contextLeadIn.length > 0) {
        const setupBand = document.createElement('div');
        setupBand.className = 'ws12-vip-clue-context';
        setupBand.innerHTML = formatBlankSafeClueHtml(twoTone.contextLeadIn);
        clueContextCard.appendChild(setupBand);
      }

      const stemRibbon = document.createElement('div');
      stemRibbon.className = 'ws12-vip-clue-ribbon ws12-vip-clue-question';
      stemRibbon.innerHTML = formatBlankSafeClueHtml(twoTone.coreQuestion);

      clueContextCard.appendChild(stemRibbon);
      body.appendChild(clueContextCard);
    }

    // 2. Illuminated *Hollywood Squares* Celebrity Cubby Showcase (`vip_celebrity_cubby.webp`)
    //    Layered 3-deep: cubby interior (z:1) -> VIP portrait (z:2) -> painted walnut desk & RCA mic foreground (z:3)!
    const cubbyStage = document.createElement('div');
    cubbyStage.className = 'ws12-vip-cubby-stage';

    const cubbyArt = document.createElement('div');
    cubbyArt.className = 'ws12-vip-cubby-box';

    const cubbyBgImg = document.createElement('img');
    cubbyBgImg.className = 'ws12-vip-cubby-img';
    cubbyBgImg.src = './assets/v12/vip_celebrity_cubby.webp';
    cubbyBgImg.alt = '';
    cubbyBgImg.loading = 'eager';
    cubbyBgImg.decoding = 'async';
    cubbyArt.appendChild(cubbyBgImg);

    const portraitEl = createVipPortraitSpriteEl(portraitEntry, scenario.vip.name);
    cubbyArt.appendChild(portraitEl);

    const cubbyFgDeskImg = document.createElement('img');
    cubbyFgDeskImg.className = 'ws12-vip-cubby-fg';
    cubbyFgDeskImg.src = './assets/v12/vip_celebrity_cubby.webp';
    cubbyFgDeskImg.alt = '';
    cubbyFgDeskImg.setAttribute('aria-hidden', 'true');
    cubbyFgDeskImg.loading = 'eager';
    cubbyFgDeskImg.decoding = 'async';
    cubbyArt.appendChild(cubbyFgDeskImg);

    const deskPlaque = document.createElement('div');
    deskPlaque.className = 'ws12-vip-desk-nameplate';
    deskPlaque.innerHTML = `
      <span class="ws12-vip-desk-star">★</span>
      <span class="ws12-vip-desk-name">${scenario.vip.name.toUpperCase()}</span>
      <span class="ws12-vip-desk-star">★</span>
    `;
    cubbyArt.appendChild(deskPlaque);

    const bioCol = document.createElement('div');
    bioCol.className = 'ws12-vip-speech-col';
    bioCol.innerHTML = `
      <div class="ws12-vip-role-row">
        <span class="ws12-vip-role-title">${scenario.vip.title}</span>
        <span class="ws9-pill-badge ws12-vip-strength-pill">${scenario.vip.strengthBadge}</span>
      </div>
      <blockquote class="ws12-vip-quip-bubble">“${formatBlankSafeClueHtml(scenario.quip)}”</blockquote>
      <div class="ws12-vip-pick-plaque">
        <span class="ws12-vip-pick-tag">🎙️ CELEBRITY ANSWER:</span>
        <span class="ws12-vip-pick-val">${scenario.suggestedChoiceLabel}</span>
      </div>
    `;

    cubbyStage.append(cubbyArt, bioCol);
    body.appendChild(cubbyStage);

    // 3. Reveal Banner (hidden until chosen)
    const outcomeBanner = document.createElement('div');
    outcomeBanner.className = 'ws12-vip-outcome-banner';
    outcomeBanner.style.display = 'none';
    body.appendChild(outcomeBanner);

    // 3b. Optional v13 Scrabble Chain & Rebound Pot stakes ribbon
    const v13StakesParts: string[] = [];
    if (opts.v13Context?.chainBadgeLabel) {
      v13StakesParts.push(opts.v13Context.chainBadgeLabel);
    }
    if (livePot > 0) {
      v13StakesParts.push(`🪙 SCOOP $${livePot.toLocaleString()} POT`);
    }
    if (v13StakesParts.length > 0) {
      const stakesRibbon = document.createElement('div');
      stakesRibbon.className = 'ws13-vip-stakes-strip';
      stakesRibbon.style.cssText =
        'background:linear-gradient(180deg,#FFFDF7 0%,#F5E6C8 100%);color:#00535C;border:2px solid #D9A441;border-radius:10px;padding:6px 12px;text-align:center;font-family:var(--ws7-font-broadcast);font-size:13px;font-weight:900;letter-spacing:0.03em;line-height:1.25;';
      stakesRibbon.textContent = `WIN: ${v13StakesParts.join(' · ')} · MISS: $0 LOST ($${safeVal.toLocaleString()} → POT + RIVAL SHOT)`;
      body.appendChild(stakesRibbon);
    }

    // 4. Sculpted Backlit Contestant Lock-In Paddles (`TRUST 'EM` vs `CALL BLUFF!`)
    const btnGrid = document.createElement('div');
    btnGrid.className = 'ws12-vip-paddles-grid';

    const trustBtn = document.createElement('button');
    trustBtn.type = 'button';
    trustBtn.className = 'ws9-btn ws9-btn-peacock ws12-vip-paddle is-trust';
    trustBtn.innerHTML = `
      <span class="ws12-vip-paddle-main">🤝 TRUST ’EM</span>
      <span class="ws12-vip-paddle-sub">Honest: +$${trustWinTotal.toLocaleString()} · Bluff: $0 ($${safeVal.toLocaleString()} → POT)</span>
    `;

    const callBtn = document.createElement('button');
    callBtn.type = 'button';
    callBtn.className = 'ws9-btn ws9-btn-cerise ws12-vip-paddle is-bluff';
    callBtn.innerHTML = `
      <span class="ws12-vip-paddle-main">🚨 CALL BLUFF!</span>
      <span class="ws12-vip-paddle-sub">Caught: +$${callWinTotal.toLocaleString()} · Honest: $0 ($${safeVal.toLocaleString()} → POT)</span>
    `;

    btnGrid.append(trustBtn, callBtn);
    body.appendChild(btnGrid);

    card.append(header, body);
    backdrop.appendChild(card);
    host.appendChild(backdrop);

    let settled = false;
    const handlePick = (decision: 'TRUST' | 'CALL_BLUFF'): void => {
      if (settled) return;
      settled = true;
      opts.onPlayTapSfx?.();
      trustBtn.disabled = true;
      callBtn.disabled = true;

      const wasBluff = scenario.isBluffing;
      let outcomeKind: VipBluffOutcomeKindV9;
      let deltaCash: number;

      if (decision === 'TRUST') {
        if (!wasBluff) {
          outcomeKind = 'HONEST_TRUSTED';
          deltaCash = trustHonestDelta;
        } else {
          outcomeKind = 'BLUFF_TRUSTED';
          deltaCash = trustBluffDelta;
        }
      } else {
        if (wasBluff) {
          outcomeKind = 'BLUFF_CAUGHT';
          deltaCash = callBluffDelta;
        } else {
          outcomeKind = 'HONEST_CALLED';
          deltaCash = callHonestDelta;
        }
      }

      const won = outcomeKind === 'HONEST_TRUSTED' || outcomeKind === 'BLUFF_CAUGHT';
      const winDisplayTotal = outcomeKind === 'BLUFF_CAUGHT' ? callWinTotal : trustWinTotal;
      outcomeBanner.style.display = 'block';
      outcomeBanner.dataset.won = String(won);

      const headline =
        outcomeKind === 'BLUFF_CAUGHT'
          ? `🚨 BLUFF CAUGHT! +$${winDisplayTotal.toLocaleString()}`
          : outcomeKind === 'HONEST_TRUSTED'
            ? `🤝 GENUINE PRO! +$${winDisplayTotal.toLocaleString()}`
            : outcomeKind === 'BLUFF_TRUSTED'
              ? `🎭 HOODWINKED! $0 LOST · $${safeVal.toLocaleString()} → REBOUND POT`
              : `😬 FALSE ALARM! $0 LOST · $${safeVal.toLocaleString()} → REBOUND POT`;

      outcomeBanner.innerHTML = `
        <div class="ws12-vip-outcome-head">${headline}</div>
        <div class="ws12-vip-outcome-tell">Studio Tell: ${scenario.vip.tellHint}</div>
      `;

      let exited = false;
      const finish = (): void => {
        if (exited) return;
        exited = true;
        backdrop.remove();
        resolve({
          decision,
          wasBluff,
          deltaCash,
          outcomeKind,
          scenario,
        });
      };

      const timer = window.setTimeout(finish, 1900);
      window.setTimeout(() => {
        card.addEventListener(
          'click',
          () => {
            window.clearTimeout(timer);
            finish();
          },
          { once: true },
        );
      }, 150);
    };

    trustBtn.addEventListener('click', () => handlePick('TRUST'));
    callBtn.addEventListener('click', () => handlePick('CALL_BLUFF'));
  });
}
