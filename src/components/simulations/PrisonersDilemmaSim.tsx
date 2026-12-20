import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from 'recharts';
import {
  ShieldCheck,
  Swords,
  RotateCcw,
  Sparkles,
  Brain,
  TrendingUp,
  User,
  Cpu,
} from 'lucide-react';
import {
  PDMove,
  PDOpponentType,
  PDRoundResult,
  PD_PAYOFFS,
  choosePDOpponentMove,
  analyzePDBehavior,
} from '../../engine/gameTheoryEngine';

const OPPONENTS: { id: PDOpponentType; name: string; desc: string; badge: string }[] = [
  {
    id: 'tit-for-tat',
    name: 'Tit-for-Tat',
    desc: 'Starts cooperative, then mirrors your previous move. Axelrod’s champion.',
    badge: 'Reciprocal',
  },
  {
    id: 'cooperative',
    name: 'Always Cooperate',
    desc: 'Unconditionally trusting partner. Never defects.',
    badge: 'Altruistic',
  },
  {
    id: 'aggressive',
    name: 'Always Defect',
    desc: 'Ruthless one-shot optimizer. Plays dominant defection every round.',
    badge: 'Aggressive',
  },
  {
    id: 'random',
    name: 'Chaotic Random',
    desc: 'Flips a 50/50 coin every round—immune to signaling.',
    badge: 'Stochastic',
  },
  {
    id: 'grim-trigger',
    name: 'Grim Trigger',
    desc: 'Cooperates faithfully until your first betrayal—then punishes forever.',
    badge: 'Unforgiving',
  },
  {
    id: 'generous-tft',
    name: 'Generous TFT',
    desc: 'Mirrors your moves, but forgives 25% of betrayals to break feuds.',
    badge: 'Diplomatic',
  },
];

export const PrisonersDilemmaSim: React.FC = () => {
  const [opponent, setOpponent] = useState<PDOpponentType>('tit-for-tat');
  const [maxRounds, setMaxRounds] = useState<number>(10);
  const [history, setHistory] = useState<PDRoundResult[]>([]);

  const isFinished = history.length >= maxRounds;
  const latest = history[history.length - 1];
  const playerTotal = latest ? latest.playerTotal : 0;
  const aiTotal = latest ? latest.aiTotal : 0;
  const activeOp = OPPONENTS.find((o) => o.id === opponent) || OPPONENTS[0];

  const playRound = (playerMove: PDMove) => {
    if (isFinished) return;
    const aiMove = choosePDOpponentMove(opponent, history);
    const key = `${playerMove}${aiMove}` as keyof typeof PD_PAYOFFS;
    const [pPay, aPay] = PD_PAYOFFS[key];

    let commentary = '';
    if (playerMove === 'C' && aiMove === 'C') {
      commentary = 'Mutual Cooperation (+3, +3): Trust unlocked the Pareto-optimal reward for both players.';
    } else if (playerMove === 'D' && aiMove === 'C') {
      commentary = 'Temptation Exploited (+5, 0): Maximum one-round gain, but watch for retaliation next round.';
    } else if (playerMove === 'C' && aiMove === 'D') {
      commentary = 'Sucker’s Payoff (0, +5): You extended cooperation while your opponent defected.';
    } else {
      commentary = 'Mutual Defection (+1, +1): Both defended against betrayal and fell into the low-payoff Nash trap.';
    }

    setHistory((prev) => [
      ...prev,
      {
        round: history.length + 1,
        playerMove,
        aiMove,
        playerPayoff: pPay,
        aiPayoff: aPay,
        playerTotal: playerTotal + pPay,
        aiTotal: aiTotal + aPay,
        commentary,
      },
    ]);
  };

  const resetGame = (newOpponent?: PDOpponentType) => {
    if (newOpponent) setOpponent(newOpponent);
    setHistory([]);
  };

  const profile = analyzePDBehavior(history);
  const chartData = history.map((r) => ({
    round: `R${r.round}`,
    You: r.playerTotal,
    Opponent: r.aiTotal,
  }));

  const mutualCoopPct =
    history.length > 0
      ? Math.round(
          (history.filter((h) => h.playerMove === 'C' && h.aiMove === 'C').length / history.length) *
            100
        )
      : 0;

  return (
    <div className="space-y-6">
      {/* TOP BAR: Opponent Strip + Match Length */}
      <div className="studio-card rounded-3xl p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-[11px] font-mono uppercase tracking-wider text-slate-500 mr-1">
            Opponent AI:
          </span>
          {OPPONENTS.map((op) => {
            const active = opponent === op.id;
            return (
              <button
                key={op.id}
                onClick={() => resetGame(op.id)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold border transition-all ${
                  active
                    ? 'bg-amber-400 text-slate-950 border-amber-400 shadow-md shadow-amber-500/20'
                    : 'border-slate-900/10 dark:border-white/10 hover:border-amber-500/50 text-slate-600 dark:text-slate-300'
                }`}
              >
                {op.name}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <div className="flex items-center gap-1.5 text-xs font-mono">
            <span className="text-slate-500">Rounds:</span>
            {[5, 10, 20].map((n) => (
              <button
                key={n}
                onClick={() => {
                  setMaxRounds(n);
                  setHistory([]);
                }}
                className={`px-2.5 py-1 rounded-lg border transition ${
                  maxRounds === n
                    ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-950 font-bold'
                    : 'border-slate-900/15 dark:border-white/15'
                }`}
              >
                {n}
              </button>
            ))}
          </div>
          <button
            onClick={() => resetGame()}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-amber-500/40 text-amber-600 dark:text-amber-400 text-xs font-semibold hover:bg-amber-500/10 transition"
          >
            <RotateCcw className="w-3.5 h-3.5" /> Reset
          </button>
        </div>
      </div>

      {/* MAIN GAME ARENA (12-COL FULL WIDTH): Face-Off Stage (8 cols) + Live Matrix (4 cols) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Visual Head-to-Head Arena */}
        <div className="lg:col-span-8 studio-card rounded-3xl p-6 sm:p-8 flex flex-col justify-between gap-6 relative overflow-hidden">
          <div className="flex items-center justify-between text-xs font-mono">
            <span className="text-amber-500 font-semibold">
              ROUND {Math.min(history.length + 1, maxRounds)} OF {maxRounds}
            </span>
            <span className="text-slate-500">{activeOp.name}: {activeOp.desc}</span>
          </div>

          {/* Player vs AI Visual Stage */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-center py-4">
            {/* Player Card */}
            <div className="p-5 rounded-2xl bg-slate-900/[0.03] dark:bg-white/[0.03] border border-slate-900/10 dark:border-white/[0.08] text-center space-y-2">
              <div className="w-12 h-12 rounded-2xl bg-amber-400/20 text-amber-500 flex items-center justify-center mx-auto">
                <User className="w-6 h-6" />
              </div>
              <div className="text-xs font-mono uppercase tracking-wider text-slate-500">You</div>
              <div className="text-4xl font-bold font-mono text-amber-500">{playerTotal}</div>
              <AnimatePresence mode="wait">
                {latest && (
                  <motion.div
                    key={`p-${latest.round}`}
                    initial={{ scale: 0.7, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className={`inline-block px-3 py-1 rounded-full text-xs font-bold ${
                      latest.playerMove === 'C'
                        ? 'bg-emerald-500/20 text-emerald-500'
                        : 'bg-rose-500/20 text-rose-500'
                    }`}
                  >
                    {latest.playerMove === 'C' ? 'COOPERATED' : 'DEFECTED'} (+{latest.playerPayoff})
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Center VS & Trust Pulse */}
            <div className="text-center space-y-3">
              <div className="text-xs font-mono uppercase tracking-[0.25em] text-slate-400">
                Simultaneous Reveal
              </div>
              <div className="w-14 h-14 rounded-full border-2 border-amber-500/40 flex items-center justify-center mx-auto font-serif text-2xl italic text-amber-500">
                vs
              </div>
              <div className="space-y-1">
                <div className="text-[10px] font-mono uppercase text-slate-500">
                  Mutual Trust Index: {mutualCoopPct}%
                </div>
                <div className="h-1.5 w-36 mx-auto rounded-full bg-slate-900/10 dark:bg-white/10 overflow-hidden">
                  <div
                    className="h-full bg-emerald-500 transition-all duration-500"
                    style={{ width: `${mutualCoopPct}%` }}
                  />
                </div>
              </div>
            </div>

            {/* AI Opponent Card */}
            <div className="p-5 rounded-2xl bg-slate-900/[0.03] dark:bg-white/[0.03] border border-slate-900/10 dark:border-white/[0.08] text-center space-y-2">
              <div className="w-12 h-12 rounded-2xl bg-sky-500/20 text-sky-400 flex items-center justify-center mx-auto">
                <Cpu className="w-6 h-6" />
              </div>
              <div className="text-xs font-mono uppercase tracking-wider text-slate-500">
                {activeOp.name}
              </div>
              <div className="text-4xl font-bold font-mono text-sky-500">{aiTotal}</div>
              <AnimatePresence mode="wait">
                {latest && (
                  <motion.div
                    key={`a-${latest.round}`}
                    initial={{ scale: 0.7, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className={`inline-block px-3 py-1 rounded-full text-xs font-bold ${
                      latest.aiMove === 'C'
                        ? 'bg-emerald-500/20 text-emerald-500'
                        : 'bg-rose-500/20 text-rose-500'
                    }`}
                  >
                    {latest.aiMove === 'C' ? 'COOPERATED' : 'DEFECTED'} (+{latest.aiPayoff})
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Decision Controls */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <button
              disabled={isFinished}
              onClick={() => playRound('C')}
              className="group py-4 px-6 rounded-2xl bg-emerald-500 hover:bg-emerald-400 disabled:opacity-40 text-slate-950 font-bold shadow-xl shadow-emerald-500/20 transition-all active:scale-[0.98] flex items-center justify-center gap-3"
            >
              <ShieldCheck className="w-5 h-5 group-hover:scale-110 transition-transform" />
              <div className="text-left">
                <div className="text-sm">COOPERATE</div>
                <div className="text-[11px] font-medium opacity-80">Build trust • +3 if mutual</div>
              </div>
            </button>
            <button
              disabled={isFinished}
              onClick={() => playRound('D')}
              className="group py-4 px-6 rounded-2xl bg-rose-600 hover:bg-rose-500 disabled:opacity-40 text-white font-bold shadow-xl shadow-rose-600/20 transition-all active:scale-[0.98] flex items-center justify-center gap-3"
            >
              <Swords className="w-5 h-5 group-hover:scale-110 transition-transform" />
              <div className="text-left">
                <div className="text-sm">DEFECT</div>
                <div className="text-[11px] font-medium opacity-85">Dominant 1-shot • +5 temptation</div>
              </div>
            </button>
          </div>

          {/* Round Commentary Banner */}
          <AnimatePresence mode="wait">
            {latest && (
              <motion.div
                key={latest.round}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/25 flex items-start gap-3 text-xs sm:text-sm"
              >
                <Sparkles className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                <span>{latest.commentary}</span>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Right Live Payoff Matrix + History Strip (4 cols) */}
        <div className="lg:col-span-4 studio-card rounded-3xl p-6 flex flex-col justify-between gap-5">
          <div>
            <h3 className="text-sm font-mono uppercase tracking-wider text-slate-500 mb-3">
              Live Payoff Matrix (You, Opp)
            </h3>
            <div className="grid grid-cols-3 gap-2 text-center text-xs">
              <div />
              <div className="font-semibold text-emerald-500 py-1">Opp: Coop</div>
              <div className="font-semibold text-rose-500 py-1">Opp: Defect</div>

              <div className="font-semibold text-emerald-500 flex items-center justify-end pr-2">You: Coop</div>
              {(['CC', 'CD'] as const).map((cell) => {
                const isHit = latest && `${latest.playerMove}${latest.aiMove}` === cell;
                const [a, b] = PD_PAYOFFS[cell];
                return (
                  <div
                    key={cell}
                    className={`p-3.5 rounded-xl border font-mono transition-all duration-300 ${
                      isHit
                        ? 'border-amber-400 bg-amber-400/20 scale-105 shadow-lg shadow-amber-500/20 font-bold'
                        : 'border-slate-900/10 dark:border-white/10 bg-slate-900/[0.02] dark:bg-white/[0.02]'
                    }`}
                  >
                    <span className="text-base">{a}</span>, <span className="text-slate-400">{b}</span>
                  </div>
                );
              })}

              <div className="font-semibold text-rose-500 flex items-center justify-end pr-2">You: Defect</div>
              {(['DC', 'DD'] as const).map((cell) => {
                const isHit = latest && `${latest.playerMove}${latest.aiMove}` === cell;
                const [a, b] = PD_PAYOFFS[cell];
                return (
                  <div
                    key={cell}
                    className={`p-3.5 rounded-xl border font-mono transition-all duration-300 ${
                      isHit
                        ? 'border-amber-400 bg-amber-400/20 scale-105 shadow-lg shadow-amber-500/20 font-bold'
                        : 'border-slate-900/10 dark:border-white/10 bg-slate-900/[0.02] dark:bg-white/[0.02]'
                    }`}
                  >
                    <span className="text-base">{a}</span>, <span className="text-slate-400">{b}</span>
                    {cell === 'DD' && (
                      <div className="text-[9px] text-amber-500 uppercase mt-0.5">Nash Eq</div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Round-by-Round Pill Trail */}
          <div className="space-y-2 pt-4 border-t border-slate-900/10 dark:border-white/[0.08]">
            <div className="text-[11px] font-mono uppercase tracking-wider text-slate-500">
              Move History Tape
            </div>
            {history.length === 0 ? (
              <p className="text-xs text-slate-500">Make your first move to begin recording rounds.</p>
            ) : (
              <div className="flex flex-wrap gap-1.5">
                {history.map((r) => (
                  <div
                    key={r.round}
                    className="px-2 py-1 rounded-lg bg-slate-900/[0.04] dark:bg-white/[0.05] text-[10px] font-mono flex items-center gap-1"
                    title={`Round ${r.round}: You ${r.playerMove} vs Opp ${r.aiMove}`}
                  >
                    <span className="text-slate-400">R{r.round}</span>
                    <span className={r.playerMove === 'C' ? 'text-emerald-500 font-bold' : 'text-rose-500 font-bold'}>
                      {r.playerMove}
                    </span>
                    <span className="text-slate-500">/</span>
                    <span className={r.aiMove === 'C' ? 'text-emerald-400' : 'text-rose-400'}>
                      {r.aiMove}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* BOTTOM ANALYTICS ROW: Score Curve + Behavioral Profile */}
      {history.length > 0 && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7 studio-card rounded-3xl p-6">
            <div className="flex items-center gap-2 mb-4">
              <TrendingUp className="w-4 h-4 text-amber-500" />
              <h3 className="text-sm font-mono uppercase tracking-wider text-slate-500">
                Cumulative Payoff Trajectory
              </h3>
            </div>
            <div className="h-60 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={chartData}>
                  <defs>
                    <linearGradient id="goldFill" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#f5b942" stopOpacity={0.35} />
                      <stop offset="95%" stopColor="#f5b942" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="skyFill" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#38bdf8" stopOpacity={0.28} />
                      <stop offset="95%" stopColor="#38bdf8" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.2} />
                  <XAxis dataKey="round" stroke="#94a3b8" fontSize={11} />
                  <YAxis stroke="#94a3b8" fontSize={11} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#0a0e18',
                      border: '1px solid rgba(255,255,255,0.12)',
                      borderRadius: '0.75rem',
                      color: '#f8fafc',
                    }}
                  />
                  <Area type="monotone" dataKey="You" stroke="#f5b942" strokeWidth={3} fill="url(#goldFill)" />
                  <Area type="monotone" dataKey="Opponent" stroke="#38bdf8" strokeWidth={2.5} fill="url(#skyFill)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="lg:col-span-5 studio-card rounded-3xl p-6 flex flex-col justify-between space-y-4">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-sm font-mono uppercase tracking-wider text-slate-500">
                <Brain className="w-4 h-4 text-amber-500" />
                {isFinished ? 'Final Behavioral Profile' : 'Live Behavioral Telemetry'}
              </div>
              <span className="text-xs font-bold px-3 py-1 rounded-full bg-amber-400/20 text-amber-500">
                {profile.archetype}
              </span>
            </div>

            <div className="grid grid-cols-3 gap-3">
              <div className="p-3.5 rounded-2xl bg-slate-900/[0.03] dark:bg-white/[0.04] text-center">
                <div className="text-[11px] text-slate-500">Cooperation</div>
                <div className="text-2xl font-bold font-mono text-emerald-500">{profile.cooperationRate}%</div>
              </div>
              <div className="p-3.5 rounded-2xl bg-slate-900/[0.03] dark:bg-white/[0.04] text-center">
                <div className="text-[11px] text-slate-500">Retaliation</div>
                <div className="text-2xl font-bold font-mono text-rose-500">{profile.retaliationRate}%</div>
              </div>
              <div className="p-3.5 rounded-2xl bg-slate-900/[0.03] dark:bg-white/[0.04] text-center">
                <div className="text-[11px] text-slate-500">Forgiveness</div>
                <div className="text-2xl font-bold font-mono text-sky-500">{profile.forgivenessRate}%</div>
              </div>
            </div>

            <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">{profile.summary}</p>
            <p className="text-xs text-slate-600 dark:text-slate-400 p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/20">
              <strong className="text-amber-500">Strategic Insight:</strong> {profile.strategicAdvice}
            </p>
          </div>
        </div>
      )}
    </div>
  );
};
