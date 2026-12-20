import React, { useState } from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  Legend,
} from 'recharts';
import { Building2, RotateCcw, AlertTriangle, TrendingUp } from 'lucide-react';

type PriceAction = 'high' | 'low';

interface QuarterLog {
  quarter: string;
  yourAction: PriceAction;
  rivalAction: PriceAction;
  yourShare: number;
  rivalShare: number;
  yourRevenue: number;
  yourProfit: number;
  rivalProfit: number;
  priceWar: boolean;
}

const INDUSTRY_PRESETS = [
  {
    name: 'Airline Duopoly',
    highHigh: [42, 42],
    lowHigh: [64, 14],
    lowLow: [18, 18],
    desc: 'High fixed costs make fare wars devastating once both carriers slash prices.',
  },
  {
    name: 'Cola Beverage Rivals',
    highHigh: [50, 50],
    lowHigh: [68, 22],
    lowLow: [28, 28],
    desc: 'Strong brand loyalty cushions losses, yet promotional wars erode margins.',
  },
  {
    name: 'Cloud SaaS Competitors',
    highHigh: [55, 55],
    lowHigh: [78, 18],
    lowLow: [22, 22],
    desc: 'Near-zero marginal cost makes aggressive discounting tempting to capture lock-in.',
  },
];

export const BusinessStrategySim: React.FC = () => {
  const [presetIdx, setPresetIdx] = useState(0);
  const [hhProfit, setHhProfit] = useState(INDUSTRY_PRESETS[0].highHigh[0]);
  const [lhProfit, setLhProfit] = useState(INDUSTRY_PRESETS[0].lowHigh[0]);
  const [hlProfit, setHlProfit] = useState(INDUSTRY_PRESETS[0].lowHigh[1]);
  const [llProfit, setLlProfit] = useState(INDUSTRY_PRESETS[0].lowLow[0]);
  const [rivalBehavior, setRivalBehavior] = useState<'tit-for-tat' | 'aggressive' | 'premium'>('tit-for-tat');
  const [logs, setLogs] = useState<QuarterLog[]>([]);

  const applyPreset = (idx: number) => {
    const p = INDUSTRY_PRESETS[idx];
    setPresetIdx(idx);
    setHhProfit(p.highHigh[0]);
    setLhProfit(p.lowHigh[0]);
    setHlProfit(p.lowHigh[1]);
    setLlProfit(p.lowLow[0]);
    setLogs([]);
  };

  const playQuarter = (yourAction: PriceAction) => {
    let rivalAction: PriceAction = 'high';
    if (rivalBehavior === 'aggressive') rivalAction = 'low';
    else if (rivalBehavior === 'premium') rivalAction = 'high';
    else if (logs.length > 0) rivalAction = logs[logs.length - 1].yourAction;

    let yourProfit = hhProfit;
    let rivalProfit = hhProfit;
    let yourShare = 50;
    let yourRevenue = 100;

    if (yourAction === 'high' && rivalAction === 'high') {
      yourProfit = hhProfit;
      rivalProfit = hhProfit;
      yourShare = 50;
      yourRevenue = hhProfit * 2.2;
    } else if (yourAction === 'low' && rivalAction === 'high') {
      yourProfit = lhProfit;
      rivalProfit = hlProfit;
      yourShare = 72;
      yourRevenue = lhProfit * 2.4;
    } else if (yourAction === 'high' && rivalAction === 'low') {
      yourProfit = hlProfit;
      rivalProfit = lhProfit;
      yourShare = 28;
      yourRevenue = hlProfit * 2.5;
    } else {
      yourProfit = llProfit;
      rivalProfit = llProfit;
      yourShare = 50;
      yourRevenue = llProfit * 3.1;
    }

    setLogs((prev) => [
      ...prev,
      {
        quarter: `Q${prev.length + 1}`,
        yourAction,
        rivalAction,
        yourShare,
        rivalShare: 100 - yourShare,
        yourRevenue: Math.round(yourRevenue),
        yourProfit,
        rivalProfit,
        priceWar: yourAction === 'low' && rivalAction === 'low',
      },
    ]);
  };

  const cumProfit = logs.reduce((s, l) => s + l.yourProfit, 0);
  const cumRival = logs.reduce((s, l) => s + l.rivalProfit, 0);
  const priceWars = logs.filter((l) => l.priceWar).length;
  const latest = logs[logs.length - 1];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Preset & Payoff Configurator */}
        <div className="lg:col-span-2 studio-card rounded-2xl p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <Building2 className="w-5 h-5 text-amber-500" />
              <h3 className="text-lg font-bold">Duopoly Pricing & Profit Simulator</h3>
            </div>
            <div className="flex flex-wrap gap-2">
              {INDUSTRY_PRESETS.map((p, idx) => (
                <button
                  key={p.name}
                  onClick={() => applyPreset(idx)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition ${
                    presetIdx === idx
                      ? 'bg-amber-500 text-slate-950 border-amber-500 font-semibold'
                      : 'border-slate-300 dark:border-slate-700 hover:border-amber-500/60'
                  }`}
                >
                  {p.name}
                </button>
              ))}
            </div>
          </div>

          <p className="text-xs text-slate-600 dark:text-slate-400">
            {INDUSTRY_PRESETS[presetIdx].desc} Customize quarterly profits (₹ Cr) below to test different market structures.
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
            <label className="p-3 rounded-xl bg-slate-100/80 dark:bg-obsidian-950/60 border border-slate-200 dark:border-slate-800">
              <span className="text-slate-500 block mb-1">Both High Price</span>
              <input
                type="number"
                value={hhProfit}
                onChange={(e) => setHhProfit(Number(e.target.value))}
                className="w-full bg-transparent font-mono font-bold text-base focus:outline-none text-emerald-500"
              />
            </label>
            <label className="p-3 rounded-xl bg-slate-100/80 dark:bg-obsidian-950/60 border border-slate-200 dark:border-slate-800">
              <span className="text-slate-500 block mb-1">Undercutting Gain</span>
              <input
                type="number"
                value={lhProfit}
                onChange={(e) => setLhProfit(Number(e.target.value))}
                className="w-full bg-transparent font-mono font-bold text-base focus:outline-none text-amber-500"
              />
            </label>
            <label className="p-3 rounded-xl bg-slate-100/80 dark:bg-obsidian-950/60 border border-slate-200 dark:border-slate-800">
              <span className="text-slate-500 block mb-1">Undercut Loss</span>
              <input
                type="number"
                value={hlProfit}
                onChange={(e) => setHlProfit(Number(e.target.value))}
                className="w-full bg-transparent font-mono font-bold text-base focus:outline-none text-rose-400"
              />
            </label>
            <label className="p-3 rounded-xl bg-slate-100/80 dark:bg-obsidian-950/60 border border-slate-200 dark:border-slate-800">
              <span className="text-slate-500 block mb-1">Price War (Both Low)</span>
              <input
                type="number"
                value={llProfit}
                onChange={(e) => setLlProfit(Number(e.target.value))}
                className="w-full bg-transparent font-mono font-bold text-base focus:outline-none text-rose-500"
              />
            </label>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
            <div className="flex items-center gap-2 text-xs">
              <span className="text-slate-500">Rival AI Strategy:</span>
              {(['tit-for-tat', 'aggressive', 'premium'] as const).map((mode) => (
                <button
                  key={mode}
                  onClick={() => {
                    setRivalBehavior(mode);
                    setLogs([]);
                  }}
                  className={`px-3 py-1 rounded-lg border capitalize ${
                    rivalBehavior === mode
                      ? 'border-sky-500 bg-sky-500/15 text-sky-500 font-semibold'
                      : 'border-slate-300 dark:border-slate-700'
                  }`}
                >
                  {mode.replace('-', ' ')}
                </button>
              ))}
            </div>

            <button
              onClick={() => setLogs([])}
              className="inline-flex items-center gap-1.5 text-xs text-amber-500 hover:underline"
            >
              <RotateCcw className="w-3.5 h-3.5" /> Reset Quarters
            </button>
          </div>
        </div>

        {/* Quarterly Decision Panel */}
        <div className="studio-card rounded-2xl p-6 flex flex-col justify-between space-y-4">
          <div>
            <h4 className="font-semibold text-base mb-1">Set Quarter {logs.length + 1} Price</h4>
            <p className="text-xs text-slate-500 mb-4">
              Choose your pricing tier; Rival Firm B sets its price simultaneously.
            </p>
            <div className="space-y-3">
              <button
                onClick={() => playQuarter('high')}
                className="w-full py-3.5 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-sm transition text-left"
              >
                <div>Maintain High Margin Price</div>
                <div className="text-xs font-normal text-emerald-100">
                  Protects industry profitability (₹{hhProfit} Cr if matched)
                </div>
              </button>
              <button
                onClick={() => playQuarter('low')}
                className="w-full py-3.5 px-4 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-semibold text-sm transition text-left"
              >
                <div>Launch Aggressive Discount</div>
                <div className="text-xs font-normal text-rose-100">
                  Grabs 72% share (₹{lhProfit} Cr) — risks ₹{llProfit} Cr price war
                </div>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 pt-3 border-t border-slate-200 dark:border-slate-800 text-center">
            <div>
              <div className="text-[11px] text-slate-500">Your Cum. Profit</div>
              <div className="text-xl font-bold font-mono text-amber-500">₹{cumProfit} Cr</div>
            </div>
            <div>
              <div className="text-[11px] text-slate-500">Rival Cum. Profit</div>
              <div className="text-xl font-bold font-mono text-sky-500">₹{cumRival} Cr</div>
            </div>
          </div>
        </div>
      </div>

      {/* Live Metrics & Chart */}
      {logs.length > 0 && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 studio-card rounded-2xl p-6">
            <div className="flex items-center justify-between mb-4">
              <h4 className="font-semibold flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-amber-500" /> Quarterly Profit Comparison (₹ Cr)
              </h4>
              {priceWars > 0 && (
                <span className="inline-flex items-center gap-1 text-xs px-2.5 py-1 rounded-full bg-rose-500/15 text-rose-500 font-medium">
                  <AlertTriangle className="w-3.5 h-3.5" /> {priceWars} Price War Quarter{priceWars > 1 ? 's' : ''}
                </span>
              )}
            </div>
            <div className="h-56">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={logs}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.25} />
                  <XAxis dataKey="quarter" stroke="#94a3b8" fontSize={12} />
                  <YAxis stroke="#94a3b8" fontSize={12} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#0f172a',
                      border: '1px solid #334155',
                      borderRadius: '0.75rem',
                      color: '#f8fafc',
                    }}
                  />
                  <Legend />
                  <Bar dataKey="yourProfit" name="Your Profit" fill="#f5b942" radius={[6, 6, 0, 0]} />
                  <Bar dataKey="rivalProfit" name="Rival Profit" fill="#38bdf8" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="studio-card rounded-2xl p-6 space-y-4">
            <h4 className="font-semibold text-sm uppercase tracking-wider text-slate-500">
              Latest Quarter ({latest.quarter}) Snapshot
            </h4>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-slate-500">Your Market Share</span>
                <span className="font-mono font-bold text-amber-500">{latest.yourShare}%</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Estimated Revenue</span>
                <span className="font-mono font-semibold">₹{latest.yourRevenue} Cr</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Competitive Response</span>
                <span className="font-semibold capitalize">
                  Rival chose {latest.rivalAction === 'high' ? 'High Margin' : 'Discount'}
                </span>
              </div>
            </div>
            <div className="p-3.5 rounded-xl bg-slate-100/80 dark:bg-obsidian-950/70 border border-slate-200 dark:border-slate-800 text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
              {latest.priceWar
                ? 'Price War Active: Both firms slashed prices—market share stayed 50/50 while profits collapsed. Notice how unilateral discounting only pays off for one quarter against a Tit-for-Tat rival.'
                : latest.yourAction === 'high' && latest.rivalAction === 'high'
                ? 'Stable Margin Equilibrium: Both firms avoided destructive discounting and captured healthy quarterly profits.'
                : 'Asymmetric Quarter: One firm grabbed 72% market share temporarily—expect swift retaliation next quarter if the rival uses Tit-for-Tat.'}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
