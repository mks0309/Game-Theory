import { describe, it, expect } from 'vitest';
import {
  analyzeNormalFormGame,
  choosePDOpponentMove,
  analyzePDBehavior,
  getCricketMatchup,
  PayoffMatrix,
} from './gameTheoryEngine';

describe('Game Theory Normal-Form Solver', () => {
  it('correctly solves Prisoner’s Dilemma (dominant strategy + unique Nash + Pareto inefficiency)', () => {
    const pd: PayoffMatrix = [
      [
        [3, 3],
        [0, 5],
      ],
      [
        [5, 0],
        [1, 1],
      ],
    ];
    const result = analyzeNormalFormGame(pd);
    expect(result.strictlyDominantA).toBe(1);
    expect(result.strictlyDominantB).toBe(1);
    expect(result.pureNashEquilibria).toEqual([{ row: 1, col: 1 }]);
    expect(result.mixedEquilibrium).toBeNull();
    expect(result.isZeroSum).toBe(false);
    // (1,1) is NOT Pareto optimal because (0,0) has (3,3) > (1,1)
    expect(result.paretoOptimal.some((p) => p.row === 1 && p.col === 1)).toBe(false);
    expect(result.paretoOptimal.some((p) => p.row === 0 && p.col === 0)).toBe(true);
  });

  it('correctly solves Matching Pennies (zero-sum, no pure Nash, exact 50/50 mixed Nash)', () => {
    const mp: PayoffMatrix = [
      [
        [1, -1],
        [-1, 1],
      ],
      [
        [-1, 1],
        [1, -1],
      ],
    ];
    const result = analyzeNormalFormGame(mp);
    expect(result.isZeroSum).toBe(true);
    expect(result.pureNashEquilibria).toHaveLength(0);
    expect(result.mixedEquilibrium).not.toBeNull();
    expect(result.mixedEquilibrium?.pA).toBeCloseTo(0.5, 3);
    expect(result.mixedEquilibrium?.pB).toBeCloseTo(0.5, 3);
    expect(result.mixedEquilibrium?.expectedPayoffA).toBeCloseTo(0, 2);
  });

  it('correctly solves Battle of the Sexes (2 pure Nash + 1 mixed Nash)', () => {
    const bos: PayoffMatrix = [
      [
        [3, 2],
        [0, 0],
      ],
      [
        [0, 0],
        [2, 3],
      ],
    ];
    const result = analyzeNormalFormGame(bos);
    expect(result.pureNashEquilibria).toEqual([
      { row: 0, col: 0 },
      { row: 1, col: 1 },
    ]);
    expect(result.mixedEquilibrium).not.toBeNull();
    // Player A chooses Opera with p = 3/5 = 0.6; Player B chooses Opera with q = 2/5 = 0.4
    expect(result.mixedEquilibrium?.pA).toBeCloseTo(0.6, 3);
    expect(result.mixedEquilibrium?.pB).toBeCloseTo(0.4, 3);
  });

  it('correctly solves Chicken Game (2 asymmetric pure Nash + mixed Nash)', () => {
    const chicken: PayoffMatrix = [
      [
        [0, 0],
        [-1, 1],
      ],
      [
        [1, -1],
        [-10, -10],
      ],
    ];
    const result = analyzeNormalFormGame(chicken);
    expect(result.pureNashEquilibria).toEqual([
      { row: 1, col: 0 },
      { row: 0, col: 1 },
    ]);
    expect(result.mixedEquilibrium).not.toBeNull();
    expect(result.mixedEquilibrium?.pA).toBeCloseTo(0.9, 2);
    expect(result.mixedEquilibrium?.pB).toBeCloseTo(0.9, 2);
  });

  it('correctly handles 3x3 normal-form games', () => {
    const rps: PayoffMatrix = [
      [
        [0, 0],
        [-1, 1],
        [1, -1],
      ],
      [
        [1, -1],
        [0, 0],
        [-1, 1],
      ],
      [
        [-1, 1],
        [1, -1],
        [0, 0],
      ],
    ];
    const result = analyzeNormalFormGame(rps);
    expect(result.isZeroSum).toBe(true);
    expect(result.pureNashEquilibria).toHaveLength(0);
  });
});

describe('Prisoner’s Dilemma AI & Behavioral Profile', () => {
  it('Tit-for-Tat starts cooperative and mirrors last player move', () => {
    expect(choosePDOpponentMove('tit-for-tat', [])).toBe('C');
    const history = [
      {
        round: 1,
        playerMove: 'D' as const,
        aiMove: 'C' as const,
        playerPayoff: 5,
        aiPayoff: 0,
        playerTotal: 5,
        aiTotal: 0,
        commentary: '',
      },
    ];
    expect(choosePDOpponentMove('tit-for-tat', history)).toBe('D');
  });

  it('Grim Trigger defects forever after a single defection', () => {
    const history = [
      {
        round: 1,
        playerMove: 'D' as const,
        aiMove: 'C' as const,
        playerPayoff: 5,
        aiPayoff: 0,
        playerTotal: 5,
        aiTotal: 0,
        commentary: '',
      },
      {
        round: 2,
        playerMove: 'C' as const,
        aiMove: 'D' as const,
        playerPayoff: 0,
        aiPayoff: 5,
        playerTotal: 5,
        aiTotal: 5,
        commentary: '',
      },
    ];
    expect(choosePDOpponentMove('grim-trigger', history)).toBe('D');
  });

  it('analyzes player behavior profile accurately', () => {
    const profile = analyzePDBehavior([
      {
        round: 1,
        playerMove: 'D',
        aiMove: 'C',
        playerPayoff: 5,
        aiPayoff: 0,
        playerTotal: 5,
        aiTotal: 0,
        commentary: '',
      },
      {
        round: 2,
        playerMove: 'D',
        aiMove: 'D',
        playerPayoff: 1,
        aiPayoff: 1,
        playerTotal: 6,
        aiTotal: 1,
        commentary: '',
      },
    ]);
    expect(profile.cooperationRate).toBe(0);
    expect(profile.archetype).toBe('Ruthless Defector');
  });
});

describe('Cricket Strategy Engine', () => {
  it('computes higher wicket probability with attacking field than defensive field', () => {
    const attacking = getCricketMatchup('yorker', 'lofted-attack', 'attacking');
    const defensive = getCricketMatchup('yorker', 'lofted-attack', 'defensive');
    expect(attacking.wicketProb).toBeGreaterThan(defensive.wicketProb);
    expect(attacking.expectedRuns).toBeGreaterThan(defensive.expectedRuns);
  });
});
