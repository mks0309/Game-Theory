import React, { useMemo, useState } from 'react';
import { Save, Trash2, CheckCircle2, Sparkles, Plus, Minus } from 'lucide-react';
import { analyzeNormalFormGame, PayoffMatrix } from '../../engine/gameTheoryEngine';
import { useApp } from '../../context/AppContext';

export const BuildYourOwnGameSim: React.FC = () => {
  const { progress, saveCustomGame, deleteCustomGame } = useApp();

  const [gameName, setGameName] = useState('Custom Strategic Game');
  const [playerA, setPlayerA] = useState('Player A');
  const [playerB, setPlayerB] = useState('Player B');
  const [strategiesA, setStrategiesA] = useState<string[]>(['Cooperate', 'Defect']);
  const [strategiesB, setStrategiesB] = useState<string[]>(['Cooperate', 'Defect']);
  const [payoffs, setPayoffs] = useState<PayoffMatrix>([
    [
      [3, 3],
      [0, 5],
    ],
    [
      [5, 0],
      [1, 1],
    ],
  ]);
  const [savedNotice, setSavedNotice] = useState(false);

  const analysis = useMemo(() => analyzeNormalFormGame(payoffs), [payoffs]);

  const updateCell = (r: number, c: number, playerIdx: 0 | 1, val: number) => {
    const safeVal = Number.isNaN(val) ? 0 : val;
    setPayoffs((prev) =>
      prev.map((row, rIdx) =>
        rIdx === r
          ? row.map((cell, cIdx) =>
              cIdx === c
                ? playerIdx === 0
                  ? [safeVal, cell[1]]
                  : [cell[0], safeVal]
                : cell
            )
          : row
      )
    );
  };

  const addRow = () => {
    if (strategiesA.length >= 3) return;
    setStrategiesA((prev) => [...prev, `Move A${prev.length + 1}`]);
    setPayoffs((prev) => [...prev, Array.from({ length: strategiesB.length }, () => [1, 1] as [number, number])]);
  };

  const removeRow = () => {
    if (strategiesA.length <= 2) return;
    setStrategiesA((prev) => prev.slice(0, -1));
    setPayoffs((prev) => prev.slice(0, -1));
  };

  const addCol = () => {
    if (strategiesB.length >= 3) return;
    setStrategiesB((prev) => [...prev, `Move B${prev.length + 1}`]);
    setPayoffs((prev) => prev.map((row) => [...row, [1, 1] as [number, number]]));
  };

  const removeCol = () => {
    if (strategiesB.length <= 2) return;
    setStrategiesB((prev) => prev.slice(0, -1));
    setPayoffs((prev) => prev.map((row) => row.slice(0, -1)));
  };

  const handleSave = () => {
    saveCustomGame({
      id: `custom-${Date.now()}`,
      name: gameName.trim() || 'Untitled Game',
      playerA,
      playerB,
      strategiesA,
      strategiesB,
      payoffs,
      createdAt: new Date().toISOString(),
    });
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 2000);
  };

  const loadPreset = (type: 'pd' | 'rps' | 'stag') => {
    if (type === 'pd') {
      setGameName('Prisoner’s Dilemma');
      setStrategiesA(['Cooperate', 'Defect']);
      setStrategiesB(['Cooperate', 'Defect']);
      setPayoffs([
        [
          [3, 3],
          [0, 5],
        ],
        [
          [5, 0],
          [1, 1],
        ],
      ]);
    } else if (type === 'stag') {
      setGameName('Stag Hunt');
      setStrategiesA(['Hunt Stag', 'Hunt Hare']);
      setStrategiesB(['Hunt Stag', 'Hunt Hare']);
      setPayoffs([
        [
          [4, 4],
          [0, 2],
        ],
        [
          [2, 0],
          [2, 2],
        ],
      ]);
    } else {
      setGameName('Rock-Paper-Scissors (3×3)');
      setStrategiesA(['Rock', 'Paper', 'Scissors']);
      setStrategiesB(['Rock', 'Paper', 'Scissors']);
      setPayoffs([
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
      ]);
    }
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Matrix Editor */}
        <div className="lg:col-span-2 studio-card rounded-2xl p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <input
              type="text"
              value={gameName}
              onChange={(e) => setGameName(e.target.value)}
              className="text-lg font-bold bg-transparent border-b border-slate-300 dark:border-slate-700 focus:border-amber-500 focus:outline-none pb-0.5"
              aria-label="Custom Game Name"
            />
            <div className="flex flex-wrap gap-2 text-xs">
              <button
                onClick={() => loadPreset('pd')}
                className="px-2.5 py-1 rounded-lg border border-slate-300 dark:border-slate-700 hover:border-amber-500"
              >
                Load PD
              </button>
              <button
                onClick={() => loadPreset('stag')}
                className="px-2.5 py-1 rounded-lg border border-slate-300 dark:border-slate-700 hover:border-amber-500"
              >
                Load Stag Hunt
              </button>
              <button
                onClick={() => loadPreset('rps')}
                className="px-2.5 py-1 rounded-lg border border-slate-300 dark:border-slate-700 hover:border-amber-500"
              >
                Load 3×3 RPS
              </button>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-xs">
            <div className="flex items-center gap-2">
              <span className="text-amber-500 font-semibold">Row Player:</span>
              <input
                value={playerA}
                onChange={(e) => setPlayerA(e.target.value)}
                className="px-2 py-1 rounded bg-slate-100 dark:bg-obsidian-950 border border-slate-300 dark:border-slate-700 w-28"
              />
              <button onClick={addRow} disabled={strategiesA.length >= 3} className="p-1 rounded border border-slate-300 dark:border-slate-700 disabled:opacity-30" title="Add Row Strategy">
                <Plus className="w-3.5 h-3.5" />
              </button>
              <button onClick={removeRow} disabled={strategiesA.length <= 2} className="p-1 rounded border border-slate-300 dark:border-slate-700 disabled:opacity-30" title="Remove Row Strategy">
                <Minus className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-sky-500 font-semibold">Col Player:</span>
              <input
                value={playerB}
                onChange={(e) => setPlayerB(e.target.value)}
                className="px-2 py-1 rounded bg-slate-100 dark:bg-obsidian-950 border border-slate-300 dark:border-slate-700 w-28"
              />
              <button onClick={addCol} disabled={strategiesB.length >= 3} className="p-1 rounded border border-slate-300 dark:border-slate-700 disabled:opacity-30" title="Add Column Strategy">
                <Plus className="w-3.5 h-3.5" />
              </button>
              <button onClick={removeCol} disabled={strategiesB.length <= 2} className="p-1 rounded border border-slate-300 dark:border-slate-700 disabled:opacity-30" title="Remove Column Strategy">
                <Minus className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Editable Grid */}
          <div className="overflow-x-auto">
            <table className="w-full border-separate border-spacing-2">
              <thead>
                <tr>
                  <th className="text-xs text-slate-400 font-mono text-right pr-2">
                    {playerA} \ {playerB}
                  </th>
                  {strategiesB.map((sb, cIdx) => (
                    <th key={cIdx}>
                      <input
                        value={sb}
                        onChange={(e) =>
                          setStrategiesB((prev) => prev.map((s, i) => (i === cIdx ? e.target.value : s)))
                        }
                        className="w-full text-center text-xs font-semibold text-sky-500 bg-transparent border-b border-transparent focus:border-sky-500 focus:outline-none py-1"
                      />
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {strategiesA.map((sa, rIdx) => (
                  <tr key={rIdx}>
                    <td className="pr-2">
                      <input
                        value={sa}
                        onChange={(e) =>
                          setStrategiesA((prev) => prev.map((s, i) => (i === rIdx ? e.target.value : s)))
                        }
                        className="w-28 text-right text-xs font-semibold text-amber-500 bg-transparent border-b border-transparent focus:border-amber-500 focus:outline-none py-1"
                      />
                    </td>
                    {strategiesB.map((_, cIdx) => {
                      const isNash = analysis.pureNashEquilibria.some(
                        (n) => n.row === rIdx && n.col === cIdx
                      );
                      const isPareto = analysis.paretoOptimal.some(
                        (p) => p.row === rIdx && p.col === cIdx
                      );
                      return (
                        <td
                          key={cIdx}
                          className={`p-3 rounded-xl border transition ${
                            isNash
                              ? 'border-emerald-500 bg-emerald-500/10'
                              : 'border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-obsidian-950/60'
                          }`}
                        >
                          <div className="flex items-center justify-center gap-1.5 font-mono">
                            <input
                              type="number"
                              value={payoffs[rIdx][cIdx][0]}
                              onChange={(e) => updateCell(rIdx, cIdx, 0, Number(e.target.value))}
                              className="w-12 text-center font-bold text-amber-500 bg-white/80 dark:bg-obsidian-900 rounded px-1 py-1 border border-slate-200 dark:border-slate-700"
                              aria-label={`${playerA} payoff row ${rIdx} col ${cIdx}`}
                            />
                            <span className="text-slate-400">,</span>
                            <input
                              type="number"
                              value={payoffs[rIdx][cIdx][1]}
                              onChange={(e) => updateCell(rIdx, cIdx, 1, Number(e.target.value))}
                              className="w-12 text-center font-bold text-sky-500 bg-white/80 dark:bg-obsidian-900 rounded px-1 py-1 border border-slate-200 dark:border-slate-700"
                              aria-label={`${playerB} payoff row ${rIdx} col ${cIdx}`}
                            />
                          </div>
                          <div className="flex items-center justify-center gap-1.5 mt-1.5 text-[10px]">
                            {isNash && (
                              <span className="px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-500 font-semibold">
                                Nash Eq
                              </span>
                            )}
                            {isPareto && (
                              <span className="px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-500 font-semibold">
                                Pareto
                              </span>
                            )}
                          </div>
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="flex items-center justify-between pt-2">
            <button
              onClick={handleSave}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-semibold text-xs transition"
            >
              <Save className="w-4 h-4" /> {savedNotice ? 'Saved Locally!' : 'Save Game Locally'}
            </button>
            <span className="text-xs text-slate-500">
              Changes solve live in real time.
            </span>
          </div>
        </div>

        {/* Live Mathematical Solver Output */}
        <div className="studio-card rounded-2xl p-6 space-y-4">
          <div className="flex items-center gap-2 font-semibold text-base">
            <Sparkles className="w-5 h-5 text-amber-500" /> Instant Solver Results
          </div>

          <div className="space-y-3 text-sm">
            <div className="p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/25">
              <div className="text-xs uppercase tracking-wider text-emerald-600 dark:text-emerald-400 font-semibold mb-1">
                Pure Nash Equilibria
              </div>
              {analysis.pureNashEquilibria.length > 0 ? (
                <ul className="space-y-1 font-mono text-xs">
                  {analysis.pureNashEquilibria.map((eq, i) => (
                    <li key={i} className="flex items-center gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                      ({strategiesA[eq.row]}, {strategiesB[eq.col]}) → [{payoffs[eq.row][eq.col][0]},{' '}
                      {payoffs[eq.row][eq.col][1]}]
                    </li>
                  ))}
                </ul>
              ) : (
                <div className="text-xs text-slate-500">
                  No Pure Strategy Nash Equilibrium exists (players must randomize).
                </div>
              )}
            </div>

            {analysis.mixedEquilibrium && (
              <div className="p-3.5 rounded-xl bg-sky-500/10 border border-sky-500/25">
                <div className="text-xs uppercase tracking-wider text-sky-500 font-semibold mb-1">
                  Exact 2×2 Mixed Nash Equilibrium
                </div>
                <div className="text-xs font-mono space-y-1">
                  <div>
                    {playerA}: {(analysis.mixedEquilibrium.pA * 100).toFixed(1)}% {strategiesA[0]} /{' '}
                    {((1 - analysis.mixedEquilibrium.pA) * 100).toFixed(1)}% {strategiesA[1]}
                  </div>
                  <div>
                    {playerB}: {(analysis.mixedEquilibrium.pB * 100).toFixed(1)}% {strategiesB[0]} /{' '}
                    {((1 - analysis.mixedEquilibrium.pB) * 100).toFixed(1)}% {strategiesB[1]}
                  </div>
                  <div className="text-slate-500 pt-1">
                    Expected Payoffs: ({analysis.mixedEquilibrium.expectedPayoffA},{' '}
                    {analysis.mixedEquilibrium.expectedPayoffB})
                  </div>
                </div>
              </div>
            )}

            <div className="p-3.5 rounded-xl bg-slate-100/80 dark:bg-obsidian-950/70 border border-slate-200 dark:border-slate-800 space-y-2 text-xs">
              <div className="flex justify-between">
                <span className="text-slate-500">{playerA} Dominant:</span>
                <span className="font-semibold">
                  {analysis.strictlyDominantA !== null
                    ? `${strategiesA[analysis.strictlyDominantA]} (Strict)`
                    : analysis.weaklyDominantA !== null
                    ? `${strategiesA[analysis.weaklyDominantA]} (Weak)`
                    : 'None'}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">{playerB} Dominant:</span>
                <span className="font-semibold">
                  {analysis.strictlyDominantB !== null
                    ? `${strategiesB[analysis.strictlyDominantB]} (Strict)`
                    : analysis.weaklyDominantB !== null
                    ? `${strategiesB[analysis.weaklyDominantB]} (Weak)`
                    : 'None'}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Classification:</span>
                <span className="font-semibold">{analysis.isZeroSum ? 'Zero-Sum Game' : 'Non-Zero-Sum Game'}</span>
              </div>
            </div>
          </div>

          {progress.savedCustomGames.length > 0 && (
            <div className="pt-3 border-t border-slate-200 dark:border-slate-800">
              <div className="text-xs font-semibold text-slate-500 mb-2">Your Saved Games</div>
              <div className="space-y-1.5 max-h-36 overflow-y-auto">
                {progress.savedCustomGames.map((g) => (
                  <div
                    key={g.id}
                    className="flex items-center justify-between text-xs p-2 rounded-lg bg-slate-100 dark:bg-obsidian-950"
                  >
                    <button
                      onClick={() => {
                        setGameName(g.name);
                        setPlayerA(g.playerA);
                        setPlayerB(g.playerB);
                        setStrategiesA(g.strategiesA);
                        setStrategiesB(g.strategiesB);
                        setPayoffs(g.payoffs);
                      }}
                      className="font-medium hover:text-amber-500 truncate text-left"
                    >
                      {g.name}
                    </button>
                    <button
                      onClick={() => deleteCustomGame(g.id)}
                      className="text-slate-400 hover:text-rose-500 ml-2"
                      aria-label={`Delete ${g.name}`}
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
