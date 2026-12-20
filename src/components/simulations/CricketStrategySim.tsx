import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Trophy, Target, Shield, Flame, RotateCcw, Sparkles } from 'lucide-react';
import {
  BowlingOption,
  BattingOption,
  FieldSetting,
  getCricketMatchup,
} from '../../engine/gameTheoryEngine';

interface BallEvent {
  ball: number;
  delivery: BowlingOption;
  batting: BattingOption;
  field: FieldSetting;
  outcomeText: string;
  runs: number;
  wicket: boolean;
  expectedRuns: number;
}

const DELIVERIES: { id: BowlingOption; label: string; tag: string; pitchY: number; pitchX: number }[] = [
  { id: 'yorker', label: 'Pinpoint Yorker', tag: 'Low runs • High bowled threat', pitchY: 120, pitchX: 160 },
  { id: 'bouncer', label: 'Sharp Bouncer', tag: 'High variance • Hook/Top-edge', pitchY: 162, pitchX: 160 },
  { id: 'slower-ball', label: 'Dipping Slower Ball', tag: 'Deceives big swings', pitchY: 142, pitchX: 158 },
  { id: 'wide-off', label: 'Wide Outside Off', tag: 'Starves pace & angles', pitchY: 130, pitchX: 182 },
];

const BATTING_PLANS: { id: BattingOption; label: string; tag: string }[] = [
  { id: 'lofted-attack', label: 'Lofted Attack', tag: 'Max boundaries • High risk' },
  { id: 'rotate-strike', label: 'Rotate Strike', tag: 'Smart gaps • Low risk' },
  { id: 'anchor-defend', label: 'Anchor / Defend', tag: 'Protect wicket • High dots' },
];

const FIELDS: { id: FieldSetting; label: string; desc: string }[] = [
  { id: 'attacking', label: 'Attacking Field', desc: '+28% wicket chance, leaves boundary gaps' },
  { id: 'balanced', label: 'Balanced Ring', desc: 'Standard 5-out / 4-in death setup' },
  { id: 'defensive', label: 'Defensive Spread', desc: '-35% boundaries, easier singles' },
];

// 9 movable fielders (excluding bowler & keeper) in 320x320 SVG stadium coordinates
const FIELDER_COORDS: Record<FieldSetting, [number, number][]> = {
  attacking: [
    [182, 102], // 1st slip
    [196, 112], // 2nd slip
    [206, 128], // gully
    [212, 160], // cover point
    [194, 198], // short extra cover
    [122, 192], // short mid-wicket
    [110, 152], // square leg
    [126, 110], // leg slip
    [245, 225], // deep cover protection
  ],
  balanced: [
    [185, 102], // slip
    [232, 128], // point
    [245, 185], // cover
    [220, 260], // long off
    [102, 260], // long on
    [70, 196], // deep mid-wicket
    [82, 134], // square leg
    [116, 72], // fine leg
    [224, 72], // third man
  ],
  defensive: [
    [256, 86], // deep third man
    [280, 148], // deep point
    [268, 218], // deep cover
    [210, 278], // long off
    [110, 278], // long on
    [52, 218], // deep mid-wicket
    [42, 148], // deep square leg
    [66, 84], // deep fine leg
    [198, 174], // ring cover single saver
  ],
};

export const CricketStrategySim: React.FC = () => {
  const [role, setRole] = useState<'captain' | 'batter'>('captain');
  const [field, setField] = useState<FieldSetting>('balanced');
  const [delivery, setDelivery] = useState<BowlingOption>('yorker');
  const [batting, setBatting] = useState<BattingOption>('lofted-attack');

  const [runsNeeded, setRunsNeeded] = useState<number>(14);
  const [ballsLeft, setBallsLeft] = useState<number>(6);
  const [wicketsLeft, setWicketsLeft] = useState<number>(2);
  const [log, setLog] = useState<BallEvent[]>([]);

  const previewStats = getCricketMatchup(delivery, batting, field);
  const activeDeliveryMeta = DELIVERIES.find((d) => d.id === delivery) || DELIVERIES[0];
  const matchOver = runsNeeded <= 0 || ballsLeft <= 0 || wicketsLeft <= 0;

  const bowlBall = () => {
    if (matchOver) return;
    let chosenDelivery = delivery;
    let chosenBatting = batting;
    let chosenField = field;

    const reqRate = runsNeeded / Math.max(1, ballsLeft);

    if (role === 'captain') {
      const r = Math.random();
      if (reqRate >= 2.0) chosenBatting = r < 0.72 ? 'lofted-attack' : 'rotate-strike';
      else if (reqRate >= 1.2)
        chosenBatting = r < 0.45 ? 'lofted-attack' : r < 0.88 ? 'rotate-strike' : 'anchor-defend';
      else chosenBatting = r < 0.2 ? 'lofted-attack' : r < 0.8 ? 'rotate-strike' : 'anchor-defend';
    } else {
      const ds: BowlingOption[] = ['yorker', 'slower-ball', 'wide-off', 'bouncer'];
      const weights = [0.35, 0.3, 0.22, 0.13];
      const r = Math.random();
      let acc = 0;
      for (let i = 0; i < ds.length; i++) {
        acc += weights[i];
        if (r <= acc) {
          chosenDelivery = ds[i];
          break;
        }
      }
      chosenField = reqRate > 2.2 ? 'defensive' : wicketsLeft === 1 ? 'attacking' : 'balanced';
    }

    const matchup = getCricketMatchup(chosenDelivery, chosenBatting, chosenField);
    const roll = Math.random();
    let runs = 0;
    let wicket = false;
    let outcomeText = '';

    if (roll < matchup.wicketProb) {
      wicket = true;
      outcomeText = 'WICKET! Tactical trap worked!';
    } else if (roll < matchup.wicketProb + matchup.boundaryProb) {
      const isSix = Math.random() < (chosenBatting === 'lofted-attack' ? 0.45 : 0.12);
      runs = isSix ? 6 : 4;
      outcomeText = isSix ? 'SIX! Dispatched over the rope!' : 'FOUR! Pierced the gap!';
    } else if (roll < matchup.wicketProb + matchup.boundaryProb + matchup.dotProb * 0.75) {
      runs = 0;
      outcomeText = 'DOT BALL! Pressure climbs.';
    } else {
      runs = Math.random() < 0.72 ? 1 : 2;
      outcomeText = runs === 1 ? 'Sharp single rotated.' : 'Hard-run two into the deep.';
    }

    setLog((prev) => [
      {
        ball: 7 - ballsLeft,
        delivery: chosenDelivery,
        batting: chosenBatting,
        field: chosenField,
        outcomeText,
        runs,
        wicket,
        expectedRuns: matchup.expectedRuns,
      },
      ...prev,
    ]);
    setRunsNeeded((r) => Math.max(0, r - runs));
    setBallsLeft((b) => b - 1);
    if (wicket) setWicketsLeft((w) => w - 1);
  };

  const resetChase = () => {
    setRunsNeeded(14);
    setBallsLeft(6);
    setWicketsLeft(2);
    setLog([]);
  };

  const battingWon = runsNeeded <= 0;

  return (
    <div className="space-y-6">
      {/* Broadcast HUD Banner */}
      <div className="studio-card rounded-3xl p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-l-4 border-l-emerald-500">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-[0.2em] text-emerald-500 font-semibold">
            <Trophy className="w-4 h-4" /> Final Over Chase • Dynamic State Game
          </div>
          <div className="flex flex-wrap items-baseline gap-4">
            <span className="font-serif text-3xl sm:text-4xl">
              <strong className="font-mono text-amber-500">{runsNeeded}</strong> runs needed
            </span>
            <span className="text-sm font-mono text-sky-500">
              {ballsLeft} balls left • {wicketsLeft} wkts in hand
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => {
              setRole('captain');
              resetChase();
            }}
            className={`px-4 py-2 rounded-full text-xs font-semibold border transition ${
              role === 'captain'
                ? 'bg-emerald-500 text-slate-950 border-emerald-500'
                : 'border-slate-900/15 dark:border-white/15'
            }`}
          >
            Play as Captain / Bowler
          </button>
          <button
            onClick={() => {
              setRole('batter');
              resetChase();
            }}
            className={`px-4 py-2 rounded-full text-xs font-semibold border transition ${
              role === 'batter'
                ? 'bg-emerald-500 text-slate-950 border-emerald-500'
                : 'border-slate-900/15 dark:border-white/15'
            }`}
          >
            Play as Striker Batter
          </button>
        </div>
      </div>

      {/* 12-Col Full-Width Tactical Arena: Live SVG Field Radar (4 cols) + Controls (5 cols) + EV Matrix (3 cols) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Live Interactive SVG Stadium Field Radar */}
        <div className="lg:col-span-4 studio-card rounded-3xl p-5 flex flex-col items-center justify-between">
          <div className="w-full flex items-center justify-between text-[11px] font-mono uppercase tracking-wider text-slate-500 mb-2">
            <span>Live Field Radar</span>
            <span className="text-emerald-500 font-bold">{field}</span>
          </div>

          <svg viewBox="0 0 320 320" className="w-full max-w-[300px] h-auto">
            {/* Outer Outfield Oval */}
            <circle cx="160" cy="160" r="144" fill="#064e3b" fillOpacity="0.45" stroke="#10b981" strokeWidth="2" />
            {/* 30-Yard Inner Circle */}
            <circle
              cx="160"
              cy="160"
              r="76"
              fill="#065f46"
              fillOpacity="0.28"
              stroke="#34d399"
              strokeDasharray="4 4"
              strokeWidth="1.2"
            />
            {/* Cricket Pitch Strip */}
            <rect x="150" y="112" width="20" height="96" rx="3" fill="#d6b588" fillOpacity="0.85" />
            {/* Batter & Bowler Markers */}
            <circle cx="160" cy="120" r="4.5" fill="#f5b942" />
            <circle cx="160" cy="200" r="4.5" fill="#38bdf8" />
            {/* Pitch Target Reticle for Selected Delivery */}
            <motion.circle
              animate={{ cx: activeDeliveryMeta.pitchX, cy: activeDeliveryMeta.pitchY }}
              transition={{ type: 'spring', stiffness: 260, damping: 22 }}
              r="7"
              fill="none"
              stroke="#fb7185"
              strokeWidth="2"
            />
            <motion.circle
              animate={{ cx: activeDeliveryMeta.pitchX, cy: activeDeliveryMeta.pitchY }}
              transition={{ type: 'spring', stiffness: 260, damping: 22 }}
              r="2.5"
              fill="#fb7185"
            />
            {/* Animated 9 Fielders */}
            {FIELDER_COORDS[field].map(([fx, fy], idx) => (
              <motion.circle
                key={idx}
                animate={{ cx: fx, cy: fy }}
                transition={{ type: 'spring', stiffness: 180, damping: 20 }}
                r="5.5"
                fill="#38bdf8"
                stroke="#0f172a"
                strokeWidth="1.5"
              />
            ))}
          </svg>

          <div className="w-full flex items-center justify-center gap-4 text-[10px] font-mono text-slate-400 pt-2">
            <span className="inline-flex items-center gap-1">
              <span className="w-2.5 h-2.5 rounded-full bg-amber-400 inline-block" /> Batter
            </span>
            <span className="inline-flex items-center gap-1">
              <span className="w-2.5 h-2.5 rounded-full bg-sky-400 inline-block" /> Fielders
            </span>
            <span className="inline-flex items-center gap-1">
              <span className="w-2.5 h-2.5 rounded-full bg-rose-400 inline-block" /> Target Length
            </span>
          </div>
        </div>

        {/* Center Tactical Controls (5 cols) */}
        <div className="lg:col-span-5 studio-card rounded-3xl p-6 flex flex-col justify-between space-y-5">
          {role === 'captain' ? (
            <>
              <div>
                <h4 className="text-xs font-mono uppercase tracking-wider text-slate-500 mb-2.5 flex items-center gap-2">
                  <Shield className="w-4 h-4 text-emerald-500" /> 1. Field Placement
                </h4>
                <div className="grid grid-cols-3 gap-2">
                  {FIELDS.map((f) => (
                    <button
                      key={f.id}
                      onClick={() => setField(f.id)}
                      className={`text-left p-3 rounded-xl border transition ${
                        field === f.id
                          ? 'border-emerald-500 bg-emerald-500/15'
                          : 'border-slate-900/10 dark:border-white/10 hover:border-emerald-500/40'
                      }`}
                    >
                      <div className="font-bold text-xs">{f.label}</div>
                      <div className="text-[10px] text-slate-500 mt-0.5 leading-snug">{f.desc}</div>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="text-xs font-mono uppercase tracking-wider text-slate-500 mb-2.5 flex items-center gap-2">
                  <Target className="w-4 h-4 text-sky-500" /> 2. Bowling Variation
                </h4>
                <div className="grid grid-cols-2 gap-2.5">
                  {DELIVERIES.map((d) => (
                    <button
                      key={d.id}
                      onClick={() => setDelivery(d.id)}
                      className={`text-left p-3.5 rounded-xl border transition ${
                        delivery === d.id
                          ? 'border-sky-500 bg-sky-500/15'
                          : 'border-slate-900/10 dark:border-white/10 hover:border-sky-500/40'
                      }`}
                    >
                      <div className="font-bold text-sm">{d.label}</div>
                      <div className="text-[11px] text-slate-500">{d.tag}</div>
                    </button>
                  ))}
                </div>
              </div>
            </>
          ) : (
            <div>
              <h4 className="text-xs font-mono uppercase tracking-wider text-slate-500 mb-3 flex items-center gap-2">
                <Flame className="w-4 h-4 text-amber-500" /> Choose Batting Intent
              </h4>
              <div className="space-y-2.5">
                {BATTING_PLANS.map((b) => (
                  <button
                    key={b.id}
                    onClick={() => setBatting(b.id)}
                    className={`w-full text-left p-4 rounded-xl border transition ${
                      batting === b.id
                        ? 'border-amber-500 bg-amber-500/15'
                        : 'border-slate-900/10 dark:border-white/10 hover:border-amber-500/40'
                    }`}
                  >
                    <div className="font-bold text-sm">{b.label}</div>
                    <div className="text-xs text-slate-500 mt-0.5">{b.tag}</div>
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="flex items-center gap-3 pt-2">
            <button
              disabled={matchOver}
              onClick={bowlBall}
              className="flex-1 py-4 px-6 rounded-2xl bg-amber-400 hover:bg-amber-300 disabled:opacity-40 text-slate-950 font-bold text-sm shadow-xl shadow-amber-500/20 transition"
            >
              {matchOver
                ? battingWon
                  ? 'Chase Completed — Batters Win!'
                  : 'Target Defended — Bowling Captain Wins!'
                : `Bowl Ball ${7 - ballsLeft} of 6`}
            </button>
            <button
              onClick={resetChase}
              className="p-4 rounded-2xl border border-slate-900/15 dark:border-white/15 hover:border-amber-500 transition"
              aria-label="Reset Over"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Right Expected-Value Telemetry (3 cols) */}
        <div className="lg:col-span-3 studio-card rounded-3xl p-6 flex flex-col justify-between space-y-4">
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-amber-500 font-semibold">
            <Sparkles className="w-4 h-4" /> Expected-Value HUD
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            <div className="p-3 rounded-xl bg-slate-900/[0.03] dark:bg-white/[0.04]">
              <div className="text-[10px] font-mono text-slate-500">EXP. RUNS</div>
              <div className="text-2xl font-bold font-mono text-amber-500">{previewStats.expectedRuns}</div>
            </div>
            <div className="p-3 rounded-xl bg-slate-900/[0.03] dark:bg-white/[0.04]">
              <div className="text-[10px] font-mono text-slate-500">WICKET %</div>
              <div className="text-2xl font-bold font-mono text-rose-500">
                {Math.round(previewStats.wicketProb * 100)}%
              </div>
            </div>
            <div className="p-3 rounded-xl bg-slate-900/[0.03] dark:bg-white/[0.04]">
              <div className="text-[10px] font-mono text-slate-500">BOUNDARY</div>
              <div className="text-2xl font-bold font-mono text-emerald-500">
                {Math.round(previewStats.boundaryProb * 100)}%
              </div>
            </div>
            <div className="p-3 rounded-xl bg-slate-900/[0.03] dark:bg-white/[0.04]">
              <div className="text-[10px] font-mono text-slate-500">DOT BALL</div>
              <div className="text-2xl font-bold font-mono text-sky-500">
                {Math.round(previewStats.dotProb * 100)}%
              </div>
            </div>
          </div>

          <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/20">
            {previewStats.tacticalNote} Optimal Nash mixing (~35% yorkers, ~30% slower balls, ~22% wide-off, ~13%
            bouncers) keeps the batter unable to premeditate.
          </p>
        </div>
      </div>

      {/* Ball-by-Ball Tape */}
      {log.length > 0 && (
        <div className="studio-card rounded-3xl p-6 space-y-3">
          <div className="text-xs font-mono uppercase tracking-wider text-slate-500">
            Ball-by-Ball Strategic Commentary
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
            {log.map((ev) => (
              <div
                key={ev.ball}
                className="flex items-center justify-between gap-3 p-3.5 rounded-xl bg-slate-900/[0.03] dark:bg-white/[0.03] border border-slate-900/10 dark:border-white/[0.07] text-xs"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <span className="font-mono font-bold px-2 py-0.5 rounded bg-slate-900/10 dark:bg-white/10">
                    19.{ev.ball}
                  </span>
                  <span className="truncate">
                    <strong>{ev.delivery}</strong> ({ev.field}) — {ev.outcomeText}
                  </span>
                </div>
                <span
                  className={`font-mono font-bold px-2.5 py-0.5 rounded-full shrink-0 ${
                    ev.wicket
                      ? 'bg-rose-500/20 text-rose-500'
                      : ev.runs >= 4
                      ? 'bg-emerald-500/20 text-emerald-500'
                      : 'bg-slate-900/10 dark:bg-white/10'
                  }`}
                >
                  {ev.wicket ? 'W' : `${ev.runs}`}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
