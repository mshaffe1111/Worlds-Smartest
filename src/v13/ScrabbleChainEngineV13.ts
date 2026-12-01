// ============================================================================
// WORLD'S SMARTEST v13 — Living Color 8-Way Scrabble Chain & Bridge Engine
// `src/v13/ScrabbleChainEngineV13.ts`
// Single canonical source of truth for:
//   - 8-way adjacency (horizontal, vertical & diagonal) across all 12 boards
//     in both Desktop/Landscape AND Mobile Portrait (3x4 / 3x5) orientations
//   - Flood-fill connected cluster scaling (1.0x .. 3.0x + $75 .. $1,000)
//   - Scrabble Double-Bridge & Island-Merge bonuses (+$125 per extra link)
//   - Glanceable tactical tile tags (🔗 CHAIN / 🔗 BRIDGE / ⚠️ BLOCK RIVAL!)
// ============================================================================

import type { BoardIdV7, BoardTileNodeV7 } from '../v7/contracts_v7';

export type ChainOwnerV13 = 'PLAYER' | 'RIVAL';

export interface ScrabbleChainTierV13 {
  readonly minSize: number;
  readonly multiplier: number;
  readonly multBonusAdd: number;
  readonly flatBonusCash: number;
  readonly tierLabel: string | null;
  readonly shortLabel: string | null;
}

export const SCRABBLE_CHAIN_TIERS_V13: readonly ScrabbleChainTierV13[] = [
  { minSize: 1, multiplier: 1.0, multBonusAdd: 0.0, flatBonusCash: 0, tierLabel: null, shortLabel: null },
  { minSize: 2, multiplier: 1.25, multBonusAdd: 0.25, flatBonusCash: 75, tierLabel: '2-CHAIN LINK', shortLabel: '2-CHAIN' },
  { minSize: 3, multiplier: 1.5, multBonusAdd: 0.5, flatBonusCash: 200, tierLabel: '3-CHAIN SURGE', shortLabel: '3-CHAIN' },
  { minSize: 4, multiplier: 2.0, multBonusAdd: 1.0, flatBonusCash: 400, tierLabel: '4-CHAIN SUPER', shortLabel: '4-CHAIN' },
  { minSize: 5, multiplier: 2.5, multBonusAdd: 1.5, flatBonusCash: 650, tierLabel: '5-CHAIN MEGA', shortLabel: '5-CHAIN' },
  { minSize: 6, multiplier: 3.0, multBonusAdd: 2.0, flatBonusCash: 1000, tierLabel: 'STUDIO CIRCUIT BLACKOUT', shortLabel: '6+ BLACKOUT' },
] as const;

export const SCRABBLE_BRIDGE_BONUS_PER_EXTRA_LINK_V13 = 125;

export interface ScrabbleChainEvaluationV13 {
  readonly owner: ChainOwnerV13;
  readonly tileIndex: number;
  readonly clusterSize: number;
  readonly clusterIndices: readonly number[];
  readonly multiplier: number;
  readonly multBonusAdd: number;
  readonly chainFlatBonus: number;
  readonly adjacentOwnedCount: number;
  readonly adjacentOwnedIndices: readonly number[];
  readonly mergedIslandCount: number;
  readonly isDoubleBridge: boolean;
  readonly isIslandMerge: boolean;
  readonly bridgeBonusCash: number;
  readonly totalChainFlatCash: number;
  readonly tierLabel: string | null;
  readonly shortLabel: string | null;
  readonly activeEdges: readonly (readonly [number, number])[];
}

export interface TileTacticalChainTagV13 {
  readonly label: string;
  readonly compactLabel: string;
  readonly kind: 'CHAIN' | 'BRIDGE' | 'BLOCK_RIVAL';
  readonly accentHex: string;
  readonly bgHex: string;
  readonly inkHex: string;
  readonly owner: ChainOwnerV13;
  readonly selfEval: ScrabbleChainEvaluationV13;
  readonly oppEval: ScrabbleChainEvaluationV13;
}

export interface BoardChainEdgeV13 {
  readonly indexA: number;
  readonly indexB: number;
  readonly owner: ChainOwnerV13;
}

export interface BoardChainSummaryV13 {
  readonly playerMaxChain: number;
  readonly rivalMaxChain: number;
  readonly playerEdgeCount: number;
  readonly rivalEdgeCount: number;
  readonly activeEdges: readonly BoardChainEdgeV13[];
}

export function getScrabbleChainTierV13(clusterSize: number): ScrabbleChainTierV13 {
  if (clusterSize >= 6) return SCRABBLE_CHAIN_TIERS_V13[5];
  if (clusterSize <= 1) return SCRABBLE_CHAIN_TIERS_V13[0];
  return SCRABBLE_CHAIN_TIERS_V13[clusterSize - 1] ?? SCRABBLE_CHAIN_TIERS_V13[0];
}

/**
 * Exact 8-way (horizontal, vertical & diagonal) adjacency across all 12 boards
 * in BOTH Desktop/Landscape AND Mobile Portrait (3x4 / 3x5) orientations.
 */
export function areTiles8WayAdjacentV13(
  a: Pick<BoardTileNodeV7, 'index' | 'x' | 'z' | 'state'>,
  b: Pick<BoardTileNodeV7, 'index' | 'x' | 'z' | 'state'>,
  boardId: BoardIdV7,
  isPortrait: boolean,
): boolean {
  if (a.index === b.index) return false;
  if (a.state === 'RETRACTED' || b.state === 'RETRACTED') return false;

  if (isPortrait) {
    // Portrait layout is strictly 3 columns (`colSpacing = 0.79m`) x 4 or 5 rows.
    // Row delta <= 1 prevents 2-row vertical false matches on 5-row (0.54m) boards!
    const rowA = Math.floor(a.index / 3);
    const rowB = Math.floor(b.index / 3);
    if (Math.abs(rowA - rowB) > 1) return false;
    return Math.abs(a.x - b.x) <= 0.86;
  }

  const dx = Math.abs(a.x - b.x);
  const dz = Math.abs(a.z - b.z);
  const dist = Math.hypot(dx, dz);
  if (dist < 0.15) return false;

  if (boardId === 'BOARD_08_GEODESIC_SUNDIAL') {
    return dist <= 1.08;
  }
  if (boardId === 'BOARD_06_BOARDWALK_PINBALL') {
    return dx <= 1.08 && dz <= 0.98 && dist <= 1.28;
  }
  if (boardId === 'BOARD_12_PENDULUM_BALANCE') {
    // Allow 8-way on each side plus horizontal/diagonal bridge across the central fulcrum
    if (dx <= 1.05 && dz <= 0.82) return true;
    return Math.abs(a.x) < 0.75 && Math.abs(b.x) < 0.75 && dz <= 0.75;
  }

  // All regular/staggered grids (01, 02, 03, 04, 05, 07, 09, 10, 11):
  // Single-step H/V/Diag has dx <= 1.05 and dz <= 0.82; 2-step always exceeds one axis.
  return dx <= 1.05 && dz <= 0.82;
}

/**
 * Returns every unique undirected 8-way neighbor pair `[idxA, idxB]` (`idxA < idxB`)
 * on the current board layout.
 */
export function get8WayNeighborPairsV13(
  tiles: readonly BoardTileNodeV7[],
  boardId: BoardIdV7,
  isPortrait: boolean,
): Array<readonly [number, number]> {
  const pairs: Array<readonly [number, number]> = [];
  for (let i = 0; i < tiles.length; i++) {
    const a = tiles[i];
    if (!a || a.state === 'RETRACTED') continue;
    for (let j = i + 1; j < tiles.length; j++) {
      const b = tiles[j];
      if (!b || b.state === 'RETRACTED') continue;
      if (areTiles8WayAdjacentV13(a, b, boardId, isPortrait)) {
        pairs.push([a.index, b.index]);
      }
    }
  }
  return pairs;
}

function ownerStateForV13(owner: ChainOwnerV13): 'CLAIMED_PLAYER' | 'CLAIMED_RIVAL' {
  return owner === 'PLAYER' ? 'CLAIMED_PLAYER' : 'CLAIMED_RIVAL';
}

function buildAdjacencyMapV13(
  tiles: readonly BoardTileNodeV7[],
  boardId: BoardIdV7,
  isPortrait: boolean,
): Map<number, number[]> {
  const adj = new Map<number, number[]>();
  for (const t of tiles) {
    if (t.state !== 'RETRACTED') adj.set(t.index, []);
  }
  for (let i = 0; i < tiles.length; i++) {
    const a = tiles[i];
    if (!a || a.state === 'RETRACTED') continue;
    for (let j = i + 1; j < tiles.length; j++) {
      const b = tiles[j];
      if (!b || b.state === 'RETRACTED') continue;
      if (areTiles8WayAdjacentV13(a, b, boardId, isPortrait)) {
        adj.get(a.index)!.push(b.index);
        adj.get(b.index)!.push(a.index);
      }
    }
  }
  return adj;
}

/**
 * Pure 8-way flood-fill Scrabble Chain evaluator for `owner` claiming (or already owning) `tileIndex`.
 * Computes connected cluster size, scaling tier, adjacent links touched, distinct islands merged,
 * and exact Scrabble Double-Bridge bonus (`(adjacentOwnedCount - 1) * $125`).
 */
export function evaluateScrabbleChainForTileV13(
  tiles: readonly BoardTileNodeV7[],
  tileIndex: number,
  owner: ChainOwnerV13,
  boardId: BoardIdV7,
  isPortrait: boolean,
): ScrabbleChainEvaluationV13 {
  const targetState = ownerStateForV13(owner);
  const tileByIdx = new Map<number, BoardTileNodeV7>();
  for (const t of tiles) tileByIdx.set(t.index, t);

  const origin = tileByIdx.get(tileIndex);
  if (!origin || origin.state === 'RETRACTED') {
    return {
      owner,
      tileIndex,
      clusterSize: 1,
      clusterIndices: [tileIndex],
      multiplier: 1.0,
      multBonusAdd: 0,
      chainFlatBonus: 0,
      adjacentOwnedCount: 0,
      adjacentOwnedIndices: [],
      mergedIslandCount: 0,
      isDoubleBridge: false,
      isIslandMerge: false,
      bridgeBonusCash: 0,
      totalChainFlatCash: 0,
      tierLabel: null,
      shortLabel: null,
      activeEdges: [],
    };
  }

  const adj = buildAdjacencyMapV13(tiles, boardId, isPortrait);
  const ownedOtherSet = new Set<number>();
  for (const t of tiles) {
    if (t.index !== tileIndex && t.state === targetState) {
      ownedOtherSet.add(t.index);
    }
  }

  // 1. Direct 8-way owned neighbors of `tileIndex`
  const adjacentOwnedIndices = (adj.get(tileIndex) ?? [])
    .filter((nIdx) => ownedOtherSet.has(nIdx))
    .sort((a, b) => a - b);
  const adjacentOwnedCount = adjacentOwnedIndices.length;

  // 2. Count distinct pre-existing islands among `adjacentOwnedIndices` (excluding `tileIndex`)
  const islandVisited = new Set<number>();
  let mergedIslandCount = 0;
  for (const startIdx of adjacentOwnedIndices) {
    if (islandVisited.has(startIdx)) continue;
    mergedIslandCount += 1;
    const queue = [startIdx];
    islandVisited.add(startIdx);
    while (queue.length > 0) {
      const cur = queue.shift()!;
      for (const nxt of adj.get(cur) ?? []) {
        if (ownedOtherSet.has(nxt) && !islandVisited.has(nxt)) {
          islandVisited.add(nxt);
          queue.push(nxt);
        }
      }
    }
  }

  // 3. Full 8-way connected component containing `tileIndex`
  const clusterSet = new Set<number>([tileIndex]);
  const bfs = [tileIndex];
  while (bfs.length > 0) {
    const cur = bfs.shift()!;
    for (const nxt of adj.get(cur) ?? []) {
      if ((nxt === tileIndex || ownedOtherSet.has(nxt)) && !clusterSet.has(nxt)) {
        clusterSet.add(nxt);
        bfs.push(nxt);
      }
    }
  }
  const clusterIndices = Array.from(clusterSet).sort((a, b) => a - b);
  const clusterSize = clusterIndices.length;

  const activeEdges: Array<readonly [number, number]> = [];
  for (const idxA of clusterIndices) {
    for (const idxB of adj.get(idxA) ?? []) {
      if (idxA < idxB && clusterSet.has(idxB)) {
        activeEdges.push([idxA, idxB]);
      }
    }
  }

  const tier = getScrabbleChainTierV13(clusterSize);
  const isDoubleBridge = adjacentOwnedCount >= 2;
  const isIslandMerge = mergedIslandCount >= 2;
  const bridgeBonusCash = isDoubleBridge
    ? (adjacentOwnedCount - 1) * SCRABBLE_BRIDGE_BONUS_PER_EXTRA_LINK_V13
    : 0;

  return {
    owner,
    tileIndex,
    clusterSize,
    clusterIndices,
    multiplier: tier.multiplier,
    multBonusAdd: tier.multBonusAdd,
    chainFlatBonus: tier.flatBonusCash,
    adjacentOwnedCount,
    adjacentOwnedIndices,
    mergedIslandCount,
    isDoubleBridge,
    isIslandMerge,
    bridgeBonusCash,
    totalChainFlatCash: tier.flatBonusCash + bridgeBonusCash,
    tierLabel: tier.tierLabel,
    shortLabel: tier.shortLabel,
    activeEdges,
  };
}

/**
 * Evaluates a glanceable, zero-clutter tactical tag for an OPEN tile on the 3D Tote Board.
 * Returns `null` when the tile neither extends a chain nor blocks a 3+ opponent chain.
 */
export function computeTileTacticalTagV13(
  tiles: readonly BoardTileNodeV7[],
  tileIndex: number,
  activeOwner: ChainOwnerV13,
  boardId: BoardIdV7,
  isPortrait: boolean,
  opponentShortLabel = 'RIVAL',
): TileTacticalChainTagV13 | null {
  const tile = tiles.find((t) => t.index === tileIndex);
  if (!tile || (tile.state !== 'OPEN' && tile.state !== 'BLITZ_SURVIVOR')) return null;

  const opponentOwner: ChainOwnerV13 = activeOwner === 'PLAYER' ? 'RIVAL' : 'PLAYER';
  const selfEval = evaluateScrabbleChainForTileV13(tiles, tileIndex, activeOwner, boardId, isPortrait);
  const oppEval = evaluateScrabbleChainForTileV13(tiles, tileIndex, opponentOwner, boardId, isPortrait);

  const isP2Self = activeOwner === 'RIVAL';
  const selfBg = isP2Self ? '#C83A18' : '#007B84';
  const selfAccent = isP2Self ? '#FFD166' : '#5CF6FF';

  // Priority 1: Huge Bridge Merge / Double-Bridge for active player (3+ cluster touching 2+ owned!)
  if (selfEval.isIslandMerge || (selfEval.isDoubleBridge && selfEval.clusterSize >= 3)) {
    const multTxt =
      selfEval.multiplier === Math.floor(selfEval.multiplier)
        ? `${selfEval.multiplier}.0×`
        : `${selfEval.multiplier}×`;
    const label =
      selfEval.clusterSize >= 6
        ? '🔗 BLACKOUT · 3.0×!'
        : `🔗 ${selfEval.clusterSize}-BRIDGE · ${multTxt}`;
    return {
      label,
      compactLabel:
        selfEval.clusterSize >= 6 ? '🔗 BLACKOUT!' : `🔗 ${selfEval.clusterSize}-BRIDGE`,
      kind: 'BRIDGE',
      accentHex: '#FFD56B',
      bgHex: isP2Self ? '#D9480F' : '#006E78',
      inkHex: '#FFFDF7',
      owner: activeOwner,
      selfEval,
      oppEval,
    };
  }

  // Priority 2: Opponent threatens a 3+ chain or island merge on this tile!
  if (oppEval.clusterSize >= 3 && oppEval.adjacentOwnedCount >= 1) {
    const oppTag = opponentShortLabel.trim().toUpperCase().slice(0, 6) || 'RIVAL';
    return {
      label: `⚠️ BLOCK ${oppTag}!`,
      compactLabel: '⚠️ BLOCK!',
      kind: 'BLOCK_RIVAL',
      accentHex: '#FFD166',
      bgHex: '#C2185B',
      inkHex: '#FFFDF7',
      owner: activeOwner,
      selfEval,
      oppEval,
    };
  }

  // Priority 3: Clean Chain Extension (2-Chain .. 6+ Blackout)
  if (selfEval.clusterSize >= 2) {
    const multTxt =
      selfEval.multiplier === Math.floor(selfEval.multiplier)
        ? `${selfEval.multiplier}.0×`
        : `${selfEval.multiplier}×`;
    const label =
      selfEval.clusterSize >= 6
        ? '🔗 BLACKOUT 3×!'
        : `🔗 ${selfEval.clusterSize}-CHAIN · ${multTxt}`;
    return {
      label,
      compactLabel: `🔗 ${selfEval.clusterSize}-CHAIN`,
      kind: 'CHAIN',
      accentHex: selfAccent,
      bgHex: selfBg,
      inkHex: '#FFFDF7',
      owner: activeOwner,
      selfEval,
      oppEval,
    };
  }

  return null;
}

/**
 * Computes full-board Scrabble Chain telemetry & active 8-way edges for BOTH owners.
 */
export function computeBoardChainSummaryV13(
  tiles: readonly BoardTileNodeV7[],
  boardId: BoardIdV7,
  isPortrait: boolean,
): BoardChainSummaryV13 {
  const adj = buildAdjacencyMapV13(tiles, boardId, isPortrait);
  const tileByIdx = new Map<number, BoardTileNodeV7>();
  for (const t of tiles) tileByIdx.set(t.index, t);

  const activeEdges: BoardChainEdgeV13[] = [];
  let playerEdgeCount = 0;
  let rivalEdgeCount = 0;

  for (let i = 0; i < tiles.length; i++) {
    const a = tiles[i];
    if (!a || (a.state !== 'CLAIMED_PLAYER' && a.state !== 'CLAIMED_RIVAL')) continue;
    for (const idxB of adj.get(a.index) ?? []) {
      if (idxB <= a.index) continue;
      const b = tileByIdx.get(idxB);
      if (!b || b.state !== a.state) continue;
      const owner: ChainOwnerV13 = a.state === 'CLAIMED_PLAYER' ? 'PLAYER' : 'RIVAL';
      activeEdges.push({ indexA: a.index, indexB: b.index, owner });
      if (owner === 'PLAYER') playerEdgeCount += 1;
      else rivalEdgeCount += 1;
    }
  }

  const maxClusterFor = (targetState: 'CLAIMED_PLAYER' | 'CLAIMED_RIVAL'): number => {
    const visited = new Set<number>();
    let best = 0;
    for (const t of tiles) {
      if (t.state !== targetState || visited.has(t.index)) continue;
      let count = 0;
      const q = [t.index];
      visited.add(t.index);
      while (q.length > 0) {
        const cur = q.shift()!;
        count += 1;
        for (const nxt of adj.get(cur) ?? []) {
          const nt = tileByIdx.get(nxt);
          if (nt && nt.state === targetState && !visited.has(nxt)) {
            visited.add(nxt);
            q.push(nxt);
          }
        }
      }
      if (count > best) best = count;
    }
    return best;
  };

  return {
    playerMaxChain: maxClusterFor('CLAIMED_PLAYER'),
    rivalMaxChain: maxClusterFor('CLAIMED_RIVAL'),
    playerEdgeCount,
    rivalEdgeCount,
    activeEdges,
  };
}
