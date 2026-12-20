/**
 * Core Game Theory Mathematical Solver & Simulation Engine
 * Supports arbitrary m x n normal-form games, dominant strategy detection,
 * best-response correspondence, pure Nash equilibria, exact 2x2 mixed Nash equilibrium,
 * Pareto optimality, Prisoner's Dilemma tournament AI, Business Pricing,
 * International Relations, and Cricket Expected Value analysis.
 */

export type PayoffMatrix = [number, number][][]; // [rowIdx][colIdx] => [playerA, playerB]

export interface MixedEquilibrium {
  pA: number; // Probability Player A plays Strategy 0
  pB: number; // Probability Player B plays Strategy 0
  expectedPayoffA: number;
  expectedPayoffB: number;
}

export interface GameAnalysis {
  bestResponsesA: { row: number; col: number }[];
  bestResponsesB: { row: number; col: number }[];
  pureNashEquilibria: { row: number; col: number }[];
  strictlyDominantA: number | null;
  strictlyDominantB: number | null;
  weaklyDominantA: number | null;
  weaklyDominantB: number | null;
  strictlyDominatedA: number[];
  strictlyDominatedB: number[];
  paretoOptimal: { row: number; col: number }[];
  mixedEquilibrium: MixedEquilibrium | null;
  isZeroSum: boolean;
  maxSocialWelfare: { row: number; col: number; sum: number }[];
}

export function analyzeNormalFormGame(payoffs: PayoffMatrix): GameAnalysis {
  const numRows = payoffs.length;
  const numCols = numRows > 0 ? payoffs[0].length : 0;

  const bestResponsesA: { row: number; col: number }[] = [];
  const bestResponsesB: { row: number; col: number }[] = [];

  // Best responses for Player A (for each column, find max row payoff for A)
  for (let c = 0; c < numCols; c++) {
    let maxA = -Infinity;
    for (let r = 0; r < numRows; r++) {
      if (payoffs[r][c][0] > maxA) maxA = payoffs[r][c][0];
    }
    for (let r = 0; r < numRows; r++) {
      if (payoffs[r][c][0] === maxA) {
        bestResponsesA.push({ row: r, col: c });
      }
    }
  }

  // Best responses for Player B (for each row, find max col payoff for B)
  for (let r = 0; r < numRows; r++) {
    let maxB = -Infinity;
    for (let c = 0; c < numCols; c++) {
      if (payoffs[r][c][1] > maxB) maxB = payoffs[r][c][1];
    }
    for (let c = 0; c < numCols; c++) {
      if (payoffs[r][c][1] === maxB) {
        bestResponsesB.push({ row: r, col: c });
      }
    }
  }

  // Pure Strategy Nash Equilibria: intersection of bestResponsesA and bestResponsesB
  const pureNashEquilibria = bestResponsesA.filter((a) =>
    bestResponsesB.some((b) => b.row === a.row && b.col === a.col)
  );

  // Dominance checks for Player A
  let strictlyDominantA: number | null = null;
  let weaklyDominantA: number | null = null;
  const strictlyDominatedA: number[] = [];

  for (let r1 = 0; r1 < numRows; r1++) {
    let strictlyDominatesAll = numRows > 1;
    let weaklyDominatesAll = numRows > 1;
    let isStrictlyDominated = false;

    for (let r2 = 0; r2 < numRows; r2++) {
      if (r1 === r2) continue;
      let r1StrictlyBeatsR2 = true;
      let r1WeaklyBeatsR2 = true;
      let r1HasStrictEdge = false;
      let r2StrictlyBeatsR1 = true;

      for (let c = 0; c < numCols; c++) {
        const p1 = payoffs[r1][c][0];
        const p2 = payoffs[r2][c][0];
        if (!(p1 > p2)) r1StrictlyBeatsR2 = false;
        if (p1 < p2) r1WeaklyBeatsR2 = false;
        if (p1 > p2) r1HasStrictEdge = true;
        if (!(p2 > p1)) r2StrictlyBeatsR1 = false;
      }

      if (!r1StrictlyBeatsR2) strictlyDominatesAll = false;
      if (!(r1WeaklyBeatsR2 && r1HasStrictEdge)) weaklyDominatesAll = false;
      if (r2StrictlyBeatsR1) isStrictlyDominated = true;
    }

    if (strictlyDominatesAll) strictlyDominantA = r1;
    if (weaklyDominatesAll && strictlyDominantA === null) weaklyDominantA = r1;
    if (isStrictlyDominated) strictlyDominatedA.push(r1);
  }

  // Dominance checks for Player B
  let strictlyDominantB: number | null = null;
  let weaklyDominantB: number | null = null;
  const strictlyDominatedB: number[] = [];

  for (let c1 = 0; c1 < numCols; c1++) {
    let strictlyDominatesAll = numCols > 1;
    let weaklyDominatesAll = numCols > 1;
    let isStrictlyDominated = false;

    for (let c2 = 0; c2 < numCols; c2++) {
      if (c1 === c2) continue;
      let c1StrictlyBeatsC2 = true;
      let c1WeaklyBeatsC2 = true;
      let c1HasStrictEdge = false;
      let c2StrictlyBeatsC1 = true;

      for (let r = 0; r < numRows; r++) {
        const p1 = payoffs[r][c1][1];
        const p2 = payoffs[r][c2][1];
        if (!(p1 > p2)) c1StrictlyBeatsC2 = false;
        if (p1 < p2) c1WeaklyBeatsC2 = false;
        if (p1 > p2) c1HasStrictEdge = true;
        if (!(p2 > p1)) c2StrictlyBeatsC1 = false;
      }

      if (!c1StrictlyBeatsC2) strictlyDominatesAll = false;
      if (!(c1WeaklyBeatsC2 && c1HasStrictEdge)) weaklyDominatesAll = false;
      if (c2StrictlyBeatsC1) isStrictlyDominated = true;
    }

    if (strictlyDominatesAll) strictlyDominantB = c1;
    if (weaklyDominatesAll && strictlyDominantB === null) weaklyDominantB = c1;
    if (isStrictlyDominated) strictlyDominatedB.push(c1);
  }

  // Pareto Optimal outcomes
  const paretoOptimal: { row: number; col: number }[] = [];
  for (let r = 0; r < numRows; r++) {
    for (let c = 0; c < numCols; c++) {
      const [a, b] = payoffs[r][c];
      let dominated = false;
      for (let r2 = 0; r2 < numRows; r2++) {
        for (let c2 = 0; c2 < numCols; c2++) {
          const [a2, b2] = payoffs[r2][c2];
          if (a2 >= a && b2 >= b && (a2 > a || b2 > b)) {
            dominated = true;
            break;
          }
        }
        if (dominated) break;
      }
      if (!dominated) paretoOptimal.push({ row: r, col: c });
    }
  }

  // Zero-sum check (constant-sum or zero-sum where a + b === 0 everywhere)
  let isZeroSum = numRows > 0 && numCols > 0;
  for (let r = 0; r < numRows; r++) {
    for (let c = 0; c < numCols; c++) {
      if (Math.abs(payoffs[r][c][0] + payoffs[r][c][1]) > 1e-9) {
        isZeroSum = false;
        break;
      }
    }
  }

  // Max Social Welfare
  let maxSum = -Infinity;
  for (let r = 0; r < numRows; r++) {
    for (let c = 0; c < numCols; c++) {
      const s = payoffs[r][c][0] + payoffs[r][c][1];
      if (s > maxSum) maxSum = s;
    }
  }
  const maxSocialWelfare: { row: number; col: number; sum: number }[] = [];
  for (let r = 0; r < numRows; r++) {
    for (let c = 0; c < numCols; c++) {
      const s = payoffs[r][c][0] + payoffs[r][c][1];
      if (s === maxSum) maxSocialWelfare.push({ row: r, col: c, sum: s });
    }
  }

  // Exact Mixed Strategy Nash Equilibrium for 2x2 games
  let mixedEquilibrium: MixedEquilibrium | null = null;
  if (numRows === 2 && numCols === 2) {
    const a11 = payoffs[0][0][0];
    const a12 = payoffs[0][1][0];
    const a21 = payoffs[1][0][0];
    const a22 = payoffs[1][1][0];

    const b11 = payoffs[0][0][1];
    const b12 = payoffs[0][1][1];
    const b21 = payoffs[1][0][1];
    const b22 = payoffs[1][1][1];

    // Player B mixes with q = pB to make A indifferent:
    // q*a11 + (1-q)*a12 = q*a21 + (1-q)*a22 => q*(a11 - a12 - a21 + a22) = a22 - a12
    const denomQ = a11 - a12 - a21 + a22;
    // Player A mixes with p = pA to make B indifferent:
    // p*b11 + (1-p)*b21 = p*b12 + (1-p)*b22 => p*(b11 - b21 - b12 + b22) = b22 - b21
    const denomP = b11 - b21 - b12 + b22;

    if (Math.abs(denomQ) > 1e-9 && Math.abs(denomP) > 1e-9) {
      const q = (a22 - a12) / denomQ;
      const p = (b22 - b21) / denomP;
      if (p > 0.0001 && p < 0.9999 && q > 0.0001 && q < 0.9999) {
        const expectedPayoffA = q * a11 + (1 - q) * a12;
        const expectedPayoffB = p * b11 + (1 - p) * b21;
        mixedEquilibrium = {
          pA: Number(p.toFixed(4)),
          pB: Number(q.toFixed(4)),
          expectedPayoffA: Number(expectedPayoffA.toFixed(2)),
          expectedPayoffB: Number(expectedPayoffB.toFixed(2)),
        };
      }
    }
  }

  return {
    bestResponsesA,
    bestResponsesB,
    pureNashEquilibria,
    strictlyDominantA,
    strictlyDominantB,
    weaklyDominantA,
    weaklyDominantB,
    strictlyDominatedA,
    strictlyDominatedB,
    paretoOptimal,
    mixedEquilibrium,
    isZeroSum,
    maxSocialWelfare,
  };
}

// ============================================================
// PRISONER'S DILEMMA TOURNAMENT ENGINE
// ============================================================

export type PDMove = 'C' | 'D';

export type PDOpponentType =
  | 'cooperative'
  | 'aggressive'
  | 'random'
  | 'tit-for-tat'
  | 'grim-trigger'
  | 'generous-tft';

export interface PDRoundResult {
  round: number;
  playerMove: PDMove;
  aiMove: PDMove;
  playerPayoff: number;
  aiPayoff: number;
  playerTotal: number;
  aiTotal: number;
  commentary: string;
}

export const PD_PAYOFFS: Record<`${PDMove}${PDMove}`, [number, number]> = {
  CC: [3, 3], // Mutual Cooperation (Reward)
  CD: [0, 5], // Sucker's Payoff vs Temptation
  DC: [5, 0], // Temptation vs Sucker's Payoff
  DD: [1, 1], // Mutual Defection (Punishment)
};

export function choosePDOpponentMove(
  opponent: PDOpponentType,
  history: PDRoundResult[],
  rng: () => number = Math.random
): PDMove {
  if (opponent === 'cooperative') return 'C';
  if (opponent === 'aggressive') return 'D';
  if (opponent === 'random') return rng() < 0.5 ? 'C' : 'D';

  if (opponent === 'tit-for-tat') {
    if (history.length === 0) return 'C';
    return history[history.length - 1].playerMove;
  }

  if (opponent === 'grim-trigger') {
    const everDefected = history.some((r) => r.playerMove === 'D');
    return everDefected ? 'D' : 'C';
  }

  if (opponent === 'generous-tft') {
    if (history.length === 0) return 'C';
    const last = history[history.length - 1].playerMove;
    if (last === 'C') return 'C';
    return rng() < 0.25 ? 'C' : 'D'; // 25% forgiveness
  }

  return 'C';
}

export interface PDBehaviorProfile {
  archetype: string;
  cooperationRate: number;
  retaliationRate: number;
  forgivenessRate: number;
  summary: string;
  strategicAdvice: string;
}

export function analyzePDBehavior(history: PDRoundResult[]): PDBehaviorProfile {
  if (history.length === 0) {
    return {
      archetype: 'Undetermined',
      cooperationRate: 0,
      retaliationRate: 0,
      forgivenessRate: 0,
      summary: 'Play at least one round to analyze your strategic profile.',
      strategicAdvice: 'Start by testing whether your opponent reciprocates trust.',
    };
  }

  const cooperations = history.filter((r) => r.playerMove === 'C').length;
  const cooperationRate = Math.round((cooperations / history.length) * 100);

  let aiDefectionOpportunities = 0;
  let retaliations = 0;
  let forgivenesses = 0;

  for (let i = 0; i < history.length - 1; i++) {
    if (history[i].aiMove === 'D') {
      aiDefectionOpportunities++;
      if (history[i + 1].playerMove === 'D') retaliations++;
      else forgivenesses++;
    }
  }

  const retaliationRate =
    aiDefectionOpportunities > 0
      ? Math.round((retaliations / aiDefectionOpportunities) * 100)
      : 0;
  const forgivenessRate =
    aiDefectionOpportunities > 0
      ? Math.round((forgivenesses / aiDefectionOpportunities) * 100)
      : 100;

  let archetype = 'Adaptive Strategist';
  let summary =
    'You balanced cooperation and self-protection dynamically based on how your opponent behaved.';
  let strategicAdvice =
    'In repeated games, clear reciprocity (like Tit-for-Tat) teaches opponents that cooperation pays while preventing chronic exploitation.';

  if (cooperationRate >= 85 && retaliationRate < 35) {
    archetype = 'Altruistic Cooperator';
    summary =
      'You consistently prioritized mutual gain and remained cooperative even when provoked.';
    strategicAdvice =
      'Unconditional cooperation excels with friendly partners, but aggressive rivals will exploit it. Adding swift retaliation protects your payoff.';
  } else if (cooperationRate <= 25) {
    archetype = 'Ruthless Defector';
    summary =
      'You played the dominant one-shot strategy relentlessly, maximizing short-term protection and exploitation.';
    strategicAdvice =
      'Defection wins one-shot games, yet in repeated interactions it triggers retaliation spirals that trap both players in the low-payoff (1, 1) equilibrium.';
  } else if (retaliationRate >= 65 && cooperationRate >= 45) {
    archetype = 'Reciprocal Strategist (Tit-for-Tat)';
    summary =
      'You opened the door to trust, rewarded cooperation, and swiftly punished betrayal—mirroring Robert Axelrod’s tournament-winning principle.';
    strategicAdvice =
      'Strong long-run strategy. Consider occasional forgiveness against noisy or accidental defections to break mutual-punishment vendettas.';
  } else if (cooperationRate >= 50 && retaliationRate < 65) {
    archetype = 'Forgiving Diplomat';
    summary =
      'You favored restoring cooperation after conflict rather than locking into endless retaliation.';
    strategicAdvice =
      'Generous reciprocity performs remarkably well in noisy real-world relationships, as long as you still deter persistent defectors.';
  }

  return {
    archetype,
    cooperationRate,
    retaliationRate,
    forgivenessRate,
    summary,
    strategicAdvice,
  };
}

// ============================================================
// CRICKET STRATEGY EXPECTED VALUE ENGINE
// ============================================================

export type BowlingOption = 'yorker' | 'bouncer' | 'slower-ball' | 'wide-off';
export type BattingOption = 'lofted-attack' | 'rotate-strike' | 'anchor-defend';
export type FieldSetting = 'attacking' | 'balanced' | 'defensive';

export interface CricketMatchupStats {
  expectedRuns: number;
  wicketProb: number; // 0..1
  boundaryProb: number; // 0..1
  dotProb: number; // 0..1
  tacticalNote: string;
}

/**
 * Expected-value payoff matrix grounded in T20 / ODI tactical dynamics
 * (e.g., attacking field raises wicket probability & dot pressure,
 * while opening boundary gaps against lofted strokes).
 */
export function getCricketMatchup(
  delivery: BowlingOption,
  batting: BattingOption,
  field: FieldSetting
): CricketMatchupStats {
  const baseTable: Record<
    BowlingOption,
    Record<BattingOption, { runs: number; wicket: number; boundary: number; dot: number; note: string }>
  > = {
    yorker: {
      'lofted-attack': {
        runs: 1.15,
        wicket: 0.24,
        boundary: 0.14,
        dot: 0.42,
        note: 'Pinpoint yorker cramps the batter’s swing arc—high bowled/LBW threat.',
      },
      'rotate-strike': {
        runs: 0.95,
        wicket: 0.08,
        boundary: 0.05,
        dot: 0.35,
        note: 'Batter digs out the yorker for a sharp single; low risk, modest reward.',
      },
      'anchor-defend': {
        runs: 0.35,
        wicket: 0.06,
        boundary: 0.01,
        dot: 0.72,
        note: 'Solid block keeps wicket intact but concedes dot-ball pressure.',
      },
    },
    bouncer: {
      'lofted-attack': {
        runs: 2.35,
        wicket: 0.21,
        boundary: 0.38,
        dot: 0.26,
        note: 'High-variance hook/pull battle: either clears the ropes or top-edges to deep fine leg.',
      },
      'rotate-strike': {
        runs: 1.25,
        wicket: 0.07,
        boundary: 0.1,
        dot: 0.28,
        note: 'Controlled roll of the wrists down to fine leg keeps scoreboard ticking.',
      },
      'anchor-defend': {
        runs: 0.25,
        wicket: 0.04,
        boundary: 0.01,
        dot: 0.78,
        note: 'Batter ducks safely under the short ball—zero risk, zero runs.',
      },
    },
    'slower-ball': {
      'lofted-attack': {
        runs: 1.45,
        wicket: 0.27,
        boundary: 0.22,
        dot: 0.36,
        note: 'Change of pace deceives early swing, inducing mistimed skiers to the boundary riders.',
      },
      'rotate-strike': {
        runs: 1.35,
        wicket: 0.05,
        boundary: 0.09,
        dot: 0.22,
        note: 'Batter waits on the slower delivery and works gaps effortlessly.',
      },
      'anchor-defend': {
        runs: 0.6,
        wicket: 0.04,
        boundary: 0.02,
        dot: 0.56,
        note: 'Easy to read defensively, though scoring stays subdued.',
      },
    },
    'wide-off': {
      'lofted-attack': {
        runs: 1.65,
        wicket: 0.18,
        boundary: 0.26,
        dot: 0.34,
        note: 'Batter must reach and generate all the power—risks slicing to deep point.',
      },
      'rotate-strike': {
        runs: 0.85,
        wicket: 0.06,
        boundary: 0.06,
        dot: 0.44,
        note: 'Wide line starves the batter of pace and angles, forcing dots.',
      },
      'anchor-defend': {
        runs: 0.2,
        wicket: 0.02,
        boundary: 0.0,
        dot: 0.84,
        note: 'Left alone or tapped safely; bowler builds intense scoreboard pressure.',
      },
    },
  };

  const base = baseTable[delivery][batting];

  // Field placement modifiers
  let runMod = 1.0;
  let wicketMod = 1.0;
  let boundaryMod = 1.0;

  if (field === 'attacking') {
    runMod = batting === 'lofted-attack' ? 1.2 : 0.92;
    wicketMod = 1.28;
    boundaryMod = 1.25;
  } else if (field === 'defensive') {
    runMod = batting === 'lofted-attack' ? 0.78 : 1.08;
    wicketMod = 0.75;
    boundaryMod = 0.65;
  }

  return {
    expectedRuns: Number((base.runs * runMod).toFixed(2)),
    wicketProb: Number(Math.min(0.45, base.wicket * wicketMod).toFixed(2)),
    boundaryProb: Number(Math.min(0.6, base.boundary * boundaryMod).toFixed(2)),
    dotProb: Number(base.dot.toFixed(2)),
    tacticalNote: base.note,
  };
}
