import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { FlaskConical, CheckCircle2, Info } from 'lucide-react';
import { analyzeNormalFormGame, PayoffMatrix } from '../../engine/gameTheoryEngine';

type LabGameId =
  | 'chicken'
  | 'stag-hunt'
  | 'battle-sexes'
  | 'matching-pennies'
  | 'coordination'
  | 'ultimatum'
  | 'public-goods';

interface MatrixPreset {
  id: Exclude<LabGameId, 'ultimatum' | 'public-goods'>;
  name: string;
  subtitle: string;
  playerA: string;
  playerB: string;
  strategiesA: [string, string];
  strategiesB: [string, string];
  payoffs: PayoffMatrix;
  insight: string;
}

const MATRIX_PRESETS: MatrixPreset[] = [
  {
    id: 'chicken',
    name: 'Chicken Game',
    subtitle: 'Anti-coordination & Brinkmanship',
    playerA: 'Driver A',
    playerB: 'Driver B',
    strategiesA: ['Swerve', 'Stay Straight'],
    strategiesB: ['Swerve', 'Stay Straight'],
    payoffs: [
      [
        [0, 0],
        [-1, 1],
      ],
      [
        [1, -1],
        [-10, -10],
      ],
    ],
    insight:
      'Mutual escalation (-10, -10) is catastrophic. Both asymmetric outcomes are Pure Nash Equilibria—making credible commitment decisive.',
  },
  {
    id: 'stag-hunt',
    name: 'Stag Hunt',
    subtitle: 'Trust vs. Risk-Dominant Safety',
    playerA: 'Hunter A',
    playerB: 'Hunter B',
    strategiesA: ['Hunt Stag', 'Hunt Hare'],
    strategiesB: ['Hunt Stag', 'Hunt Hare'],
    payoffs: [
      [
        [4, 4],
        [0, 2],
      ],
      [
        [2, 0],
        [2, 2],
      ],
    ],
    insight:
      'Unlike Prisoner’s Dilemma, mutual cooperation (4, 4) IS a Nash Equilibrium—yet strategic fear can still trap players at safe (2, 2).',
  },
  {
    id: 'battle-sexes',
    name: 'Battle of the Sexes',
    subtitle: 'Coordination with Competing Preferences',
    playerA: 'Alex',
    playerB: 'Sam',
    strategiesA: ['Cricket Match', 'Concert'],
    strategiesB: ['Cricket Match', 'Concert'],
    payoffs: [
      [
        [3, 2],
        [0, 0],
      ],
      [
        [0, 0],
        [2, 3],
      ],
    ],
    insight:
      'Both want to attend together, yet each prefers a different venue. Two Pure Nash Equilibria exist plus a risky mixed equilibrium.',
  },
  {
    id: 'matching-pennies',
    name: 'Matching Pennies',
    subtitle: 'Pure Zero-Sum Unpredictability',
    playerA: 'Matcher',
    playerB: 'Mismatcher',
    strategiesA: ['Heads', 'Tails'],
    strategiesB: ['Heads', 'Tails'],
    payoffs: [
      [
        [1, -1],
        [-1, 1],
      ],
      [
        [-1, 1],
        [1, -1],
      ],
    ],
    insight:
      'Zero pure Nash equilibria exist. Any predictable move is immediately exploited; only 50/50 randomization stabilizes expected payoffs.',
  },
  {
    id: 'coordination',
    name: 'Coordination Game',
    subtitle: 'Schelling Focal Points & Standards',
    playerA: 'Commuter A',
    playerB: 'Commuter B',
    strategiesA: ['Drive Left', 'Drive Right'],
    strategiesB: ['Drive Left', 'Drive Right'],
    payoffs: [
      [
        [5, 5],
        [-8, -8],
      ],
      [
        [-8, -8],
        [5, 5],
      ],
    ],
    insight:
      'Zero conflict of interest—both players win by matching. Laws, standards, and focal points select one equilibrium and prevent collisions.',
  },
];

export const StrategyLabSim: React.FC = () => {
  const [selectedGame, setSelectedGame] = useState<LabGameId>('chicken');
  const [selectedCell, setSelectedCell] = useState<[number, number]>([0, 1]);

  // Ultimatum Game interactive state
  const [ultimatumOffer, setUltimatumOffer] = useState<number>(40);
  const [ultimatumResult, setUltimatumResult] = useState<{ accepted: boolean; reason: string } | null>(null);

  // Public Goods Game interactive state
  const [pgContribution, setPgContribution] = useState<number>(50);
  const [pgMultiplier, setPgMultiplier] = useState<number>(2.0);
  const [pgOthersAvg, setPgOthersAvg] = useState<number>(60);

  const activePreset = MATRIX_PRESETS.find((g) => g.id === selectedGame);

  const analysis = useMemo(() => {
    if (!activePreset) return null;
    return analyzeNormalFormGame(activePreset.payoffs);
  }, [activePreset]);

  const runUltimatum = () => {
    // Behavioral empirical acceptance probability curve (Güth et al.)
    const acceptProb =
      ultimatumOffer >= 45
        ? 0.98
        : ultimatumOffer >= 35
        ? 0.88
        : ultimatumOffer >= 25
        ? 0.62
        : ultimatumOffer >= 15
        ? 0.28
        : 0.08;
    const accepted = Math.random() < acceptProb;
    setUltimatumResult({
      accepted,
      reason: accepted
        ? `Responder ACCEPTED your ₹${ultimatumOffer} offer (empirical acceptance likelihood: ${Math.round(
            acceptProb * 100
          )}%). You keep ₹${100 - ultimatumOffer}.`
        : `Responder REJECTED your ₹${ultimatumOffer} offer as unfair (empirical acceptance likelihood: ${Math.round(
            acceptProb * 100
          )}%). Both walk away with ₹0!`,
    });
  };

  // Public goods math (4 players, ₹100 endowment each)
  const totalPool = pgContribution + pgOthersAvg * 3;
  const multipliedPool = totalPool * pgMultiplier;
  const equalShare = multipliedPool / 4;
  const yourTotal = Math.round(100 - pgContribution + equalShare);
  const freeRiderTotal = Math.round(100 + (pgOthersAvg * 3 * pgMultiplier) / 4);
  const allCoopTotal = Math.round((400 * pgMultiplier) / 4);

  return (
    <div className="space-y-6">
      {/* Game Selector Bar */}
      <div className="flex flex-wrap gap-2">
        {[
          ...MATRIX_PRESETS.map((p) => ({ id: p.id as LabGameId, label: p.name })),
          { id: 'ultimatum' as LabGameId, label: 'Ultimatum Game' },
          { id: 'public-goods' as LabGameId, label: 'Public Goods Game' },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => {
              setSelectedGame(tab.id);
              setSelectedCell([0, 0]);
              setUltimatumResult(null);
            }}
            className={`px-4 py-2 rounded-xl text-sm font-medium border transition ${
              selectedGame === tab.id
                ? 'bg-amber-500 text-slate-950 border-amber-500 font-semibold shadow-md shadow-amber-500/20'
                : 'studio-card hover:border-amber-500/50'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* 2x2 Matrix Games */}
      {activePreset && analysis && (
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
          <div className="lg:col-span-3 studio-card rounded-2xl p-6">
            <div className="flex items-center justify-between mb-2">
              <div>
                <h3 className="text-xl font-bold">{activePreset.name}</h3>
                <p className="text-sm text-slate-600 dark:text-slate-400">{activePreset.subtitle}</p>
              </div>
              <FlaskConical className="w-5 h-5 text-amber-500" />
            </div>

            <p className="text-xs text-slate-500 mb-5">
              Click any cell to test a combination of decisions and inspect best responses & Nash equilibria.
            </p>

            <div className="grid grid-cols-3 gap-3 text-center">
              <div className="flex items-end justify-end pb-2 pr-2 text-xs text-slate-400 font-mono">
                {activePreset.playerA} \ {activePreset.playerB}
              </div>
              {activePreset.strategiesB.map((sb) => (
                <div key={sb} className="font-semibold text-sm text-sky-600 dark:text-sky-400 py-2">
                  {sb}
                </div>
              ))}

              {activePreset.strategiesA.map((sa, rIdx) => (
                <React.Fragment key={sa}>
                  <div className="font-semibold text-sm text-amber-600 dark:text-amber-400 flex items-center justify-end pr-3">
                    {sa}
                  </div>
                  {activePreset.strategiesB.map((_, cIdx) => {
                    const [payA, payB] = activePreset.payoffs[rIdx][cIdx];
                    const isNash = analysis.pureNashEquilibria.some(
                      (n) => n.row === rIdx && n.col === cIdx
                    );
                    const isBRA = analysis.bestResponsesA.some((b) => b.row === rIdx && b.col === cIdx);
                    const isBRB = analysis.bestResponsesB.some((b) => b.row === rIdx && b.col === cIdx);
                    const isSelected = selectedCell[0] === rIdx && selectedCell[1] === cIdx;

                    return (
                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        key={`${rIdx}-${cIdx}`}
                        onClick={() => setSelectedCell([rIdx, cIdx])}
                        className={`relative p-5 rounded-xl border transition-all text-center ${
                          isSelected
                            ? 'border-amber-500 bg-amber-500/15 ring-2 ring-amber-500/40'
                            : isNash
                            ? 'border-emerald-500/50 bg-emerald-500/5'
                            : 'border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-obsidian-950/60'
                        }`}
                      >
                        <div className="font-mono text-xl font-bold">
                          <span
                            className={
                              isBRA ? 'underline decoration-amber-400 decoration-2 underline-offset-4 text-amber-500' : ''
                            }
                          >
                            {payA}
                          </span>
                          <span className="text-slate-400 mx-1.5">,</span>
                          <span
                            className={
                              isBRB ? 'underline decoration-sky-400 decoration-2 underline-offset-4 text-sky-400' : ''
                            }
                          >
                            {payB}
                          </span>
                        </div>
                        {isNash && (
                          <span className="inline-flex items-center gap-1 mt-2 text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-600 dark:text-emerald-400">
                            <CheckCircle2 className="w-3 h-3" /> Nash Eq
                          </span>
                        )}
                      </motion.button>
                    );
                  })}
                </React.Fragment>
              ))}
            </div>
          </div>

          {/* Right Analysis Panel */}
          <div className="lg:col-span-2 studio-card rounded-2xl p-6 space-y-5">
            <h4 className="font-semibold text-base flex items-center gap-2">
              <Info className="w-4 h-4 text-amber-500" /> Equilibrium & Outcome Inspector
            </h4>

            <div className="p-4 rounded-xl bg-slate-100/90 dark:bg-obsidian-950/70 border border-slate-200 dark:border-slate-800">
              <div className="text-xs uppercase tracking-wider text-slate-500 mb-1">Selected Outcome</div>
              <div className="font-semibold text-sm">
                {activePreset.playerA}: <span className="text-amber-500">{activePreset.strategiesA[selectedCell[0]]}</span>{' '}
                vs. {activePreset.playerB}:{' '}
                <span className="text-sky-500">{activePreset.strategiesB[selectedCell[1]]}</span>
              </div>
              <div className="mt-2 text-xs text-slate-600 dark:text-slate-300">
                Payoffs:{' '}
                <span className="font-mono font-bold">
                  ({activePreset.payoffs[selectedCell[0]][selectedCell[1]][0]},{' '}
                  {activePreset.payoffs[selectedCell[0]][selectedCell[1]][1]})
                </span>
                {' — '}
                {analysis.pureNashEquilibria.some(
                  (n) => n.row === selectedCell[0] && n.col === selectedCell[1]
                )
                  ? 'Stable! Neither player can improve by switching unilaterally.'
                  : 'Unstable! At least one player regrets their move and wants to switch.'}
              </div>
            </div>

            <div className="space-y-2 text-sm">
              <div className="flex justify-between py-1.5 border-b border-slate-200 dark:border-slate-800">
                <span className="text-slate-500">Pure Nash Equilibria</span>
                <span className="font-mono font-semibold">
                  {analysis.pureNashEquilibria.length > 0
                    ? analysis.pureNashEquilibria
                        .map(
                          (n) =>
                            `(${activePreset.strategiesA[n.row]}, ${activePreset.strategiesB[n.col]})`
                        )
                        .join(' & ')
                    : 'None (Pure)'}
                </span>
              </div>

              {analysis.mixedEquilibrium && (
                <div className="flex justify-between py-1.5 border-b border-slate-200 dark:border-slate-800">
                  <span className="text-slate-500">Mixed Equilibrium</span>
                  <span className="font-mono text-xs text-right">
                    A: {Math.round(analysis.mixedEquilibrium.pA * 100)}% {activePreset.strategiesA[0]}
                    <br />
                    B: {Math.round(analysis.mixedEquilibrium.pB * 100)}% {activePreset.strategiesB[0]}
                  </span>
                </div>
              )}

              <div className="flex justify-between py-1.5 border-b border-slate-200 dark:border-slate-800">
                <span className="text-slate-500">Game Type</span>
                <span className="font-medium">{analysis.isZeroSum ? 'Zero-Sum' : 'Non-Zero-Sum'}</span>
              </div>
            </div>

            <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-300 bg-amber-500/10 border border-amber-500/20 p-3.5 rounded-xl">
              {activePreset.insight}
            </p>
          </div>
        </div>
      )}

      {/* Ultimatum Game Lab */}
      {selectedGame === 'ultimatum' && (
        <div className="studio-card rounded-2xl p-6 space-y-6">
          <div>
            <h3 className="text-xl font-bold">Ultimatum Game Experiment (₹100 Pot)</h3>
            <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
              You are the Proposer. Choose how much of ₹100 to offer a human Responder. If they reject, BOTH get ₹0.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
            <div className="space-y-4">
              <div className="flex justify-between text-sm font-semibold">
                <span>You Keep: <span className="text-amber-500 font-mono">₹{100 - ultimatumOffer}</span></span>
                <span>You Offer: <span className="text-emerald-500 font-mono">₹{ultimatumOffer}</span></span>
              </div>
              <input
                type="range"
                min={1}
                max={99}
                value={ultimatumOffer}
                onChange={(e) => {
                  setUltimatumOffer(Number(e.target.value));
                  setUltimatumResult(null);
                }}
                className="w-full accent-amber-500"
              />
              <button
                onClick={runUltimatum}
                className="w-full py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-semibold transition"
              >
                Submit Offer to Behavioral Responder
              </button>
            </div>

            <div className="p-5 rounded-xl bg-slate-100/80 dark:bg-obsidian-950/70 border border-slate-200 dark:border-slate-800 space-y-2">
              <div className="text-xs uppercase tracking-wider text-slate-500">Theory vs. Reality</div>
              <p className="text-sm text-slate-700 dark:text-slate-300">
                <strong>Classical Backward Induction:</strong> Offer ₹1, keep ₹99—any rational responder accepts ₹1 &gt; ₹0.
              </p>
              <p className="text-sm text-slate-700 dark:text-slate-300">
                <strong>Behavioral Reality (Güth et al., 1982):</strong> Offers below ₹25 are rejected over 50% of the time because humans punish perceived greed.
              </p>
              {ultimatumResult && (
                <div
                  className={`mt-3 p-3 rounded-lg text-sm font-medium ${
                    ultimatumResult.accepted
                      ? 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border border-emerald-500/30'
                      : 'bg-rose-500/15 text-rose-600 dark:text-rose-400 border border-rose-500/30'
                  }`}
                >
                  {ultimatumResult.reason}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Public Goods Game Lab */}
      {selectedGame === 'public-goods' && (
        <div className="glass-panel rounded-2xl p-6 space-y-6">
          <div>
            <h3 className="text-xl font-bold">4-Player Public Goods Laboratory</h3>
            <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
              Each of 4 players starts with ₹100. Contributions to the shared pool are multiplied by{' '}
              <span className="font-mono font-bold text-amber-500">{pgMultiplier}×</span> and split equally among all 4 players.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div className="space-y-2">
              <label className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Your Contribution: ₹{pgContribution}
              </label>
              <input
                type="range"
                min={0}
                max={100}
                value={pgContribution}
                onChange={(e) => setPgContribution(Number(e.target.value))}
                className="w-full accent-amber-500"
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Others’ Avg Contribution: ₹{pgOthersAvg}
              </label>
              <input
                type="range"
                min={0}
                max={100}
                value={pgOthersAvg}
                onChange={(e) => setPgOthersAvg(Number(e.target.value))}
                className="w-full accent-sky-500"
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Pool Multiplier: {pgMultiplier.toFixed(1)}×
              </label>
              <input
                type="range"
                min={1.2}
                max={3.6}
                step={0.2}
                value={pgMultiplier}
                onChange={(e) => setPgMultiplier(Number(e.target.value))}
                className="w-full accent-emerald-500"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/30">
              <div className="text-xs text-slate-500">Your Final Payoff</div>
              <div className="text-2xl font-bold font-mono text-amber-500">₹{yourTotal}</div>
              <div className="text-xs text-slate-500 mt-1">
                Kept ₹{100 - pgContribution} + Pool Share ₹{Math.round(equalShare)}
              </div>
            </div>
            <div className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/30">
              <div className="text-xs text-slate-500">If You Free-Rode (₹0)</div>
              <div className="text-2xl font-bold font-mono text-rose-500">₹{freeRiderTotal}</div>
              <div className="text-xs text-slate-500 mt-1">
                Individual return per ₹1 is ₹{(pgMultiplier / 4).toFixed(2)} &lt; ₹1
              </div>
            </div>
            <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30">
              <div className="text-xs text-slate-500">If Everyone Contributed ₹100</div>
              <div className="text-2xl font-bold font-mono text-emerald-500">₹{allCoopTotal}</div>
              <div className="text-xs text-slate-500 mt-1">Social optimum (+₹{allCoopTotal - 100} each)</div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
