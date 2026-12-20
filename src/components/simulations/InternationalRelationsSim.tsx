import React, { useState } from 'react';
import { Globe2, ShieldAlert, Scale, Leaf, Handshake } from 'lucide-react';

interface IRScenario {
  id: string;
  title: string;
  icon: React.ReactNode;
  gameType: string;
  desc: string;
  actionA: string;
  actionB: string;
  coopLabel: string;
  defectLabel: string;
  outcomes: {
    CC: { stability: number; prosperity: number; narrative: string };
    CD: { stability: number; prosperity: number; narrative: string };
    DC: { stability: number; prosperity: number; narrative: string };
    DD: { stability: number; prosperity: number; narrative: string };
  };
}

const SCENARIOS: IRScenario[] = [
  {
    id: 'arms-race',
    title: 'Arms Race & Nuclear Deterrence',
    icon: <ShieldAlert className="w-4 h-4" />,
    gameType: 'Security Dilemma (Prisoner’s Dilemma)',
    desc: 'Two rival powers decide whether to cap missile arsenals via verified treaties or expand weapons programs.',
    actionA: 'Cap & Verify Arsenal',
    actionB: 'Expand Weapons Program',
    coopLabel: 'Disarm / Cap',
    defectLabel: 'Armament Escalation',
    outcomes: {
      CC: {
        stability: 92,
        prosperity: 90,
        narrative:
          'Verified Arms Control: Both nations save billions in defense budgets while maintaining mutual deterrence and low miscalculation risk.',
      },
      CD: {
        stability: 35,
        prosperity: 55,
        narrative:
          'Strategic Vulnerability: Your restraint was exploited by the rival’s buildup—creating intense domestic pressure to rearm rapidly.',
      },
      DC: {
        stability: 42,
        prosperity: 65,
        narrative:
          'Temporary Superiority: Short-term leverage gained, but rival intelligence detects the buildup and prepares a massive counter-escalation.',
      },
      DD: {
        stability: 24,
        prosperity: 38,
        narrative:
          'Mutual Arms Race Trap: Both nations spend fortunes just to stay at the exact same relative balance of power—classic Security Dilemma.',
      },
    },
  },
  {
    id: 'trade-pact',
    title: 'Bilateral Trade & Tariff Negotiations',
    icon: <Scale className="w-4 h-4" />,
    gameType: 'Repeated Prisoner’s Dilemma',
    desc: 'Two major economies choose between open low-tariff trade and protective import tariffs.',
    actionA: 'Keep Open Trade',
    actionB: 'Impose Tariffs',
    coopLabel: 'Open Trade',
    defectLabel: 'Protectionism',
    outcomes: {
      CC: {
        stability: 88,
        prosperity: 94,
        narrative:
          'Mutual Trade Expansion: Consumers enjoy lower prices, export sectors thrive, and supply chains deepen mutual interdependence.',
      },
      CD: {
        stability: 50,
        prosperity: 52,
        narrative:
          'Asymmetric Protection: Your domestic exporters face steep barriers while the rival enjoys open access—politically unsustainable.',
      },
      DC: {
        stability: 54,
        prosperity: 68,
        narrative:
          'Unilateral Tariff Gain: Shielded local industries gain briefly, while domestic consumers pay higher import costs and rival prepares retaliation.',
      },
      DD: {
        stability: 38,
        prosperity: 40,
        narrative:
          'Tit-for-Tat Tariff War: Bilateral trade contracts sharply, inflation rises, and both economies lose comparative-advantage gains.',
      },
    },
  },
  {
    id: 'climate-accord',
    title: 'Global Climate Accord (Collective Action)',
    icon: <Leaf className="w-4 h-4" />,
    gameType: 'Public Goods / Commons Dilemma',
    desc: 'Major industrial blocs weigh costly immediate decarbonization against delaying transition while others cut.',
    actionA: 'Commit & Decarbonize',
    actionB: 'Delay & Free-Ride',
    coopLabel: 'Green Transition',
    defectLabel: 'Free-Ride',
    outcomes: {
      CC: {
        stability: 90,
        prosperity: 88,
        narrative:
          'Coordinated Clean Transition: Shared R&D drives solar/battery costs down rapidly and stabilizes global climate risks.',
      },
      CD: {
        stability: 60,
        prosperity: 58,
        narrative:
          'Asymmetric Burden: You incur upfront transition costs while rival industries gain short-term cost advantage—unless carbon border tariffs equalize incentives.',
      },
      DC: {
        stability: 48,
        prosperity: 66,
        narrative:
          'Short-Term Free-Riding: You avoid near-term transition costs, but face reputational backlash and carbon border adjustments.',
      },
      DD: {
        stability: 22,
        prosperity: 35,
        narrative:
          'Tragedy of the Global Commons: Both delay action, locking in escalating climate damage that far exceeds early mitigation costs.',
      },
    },
  },
  {
    id: 'alliance',
    title: 'Strategic Alliance & Burden Sharing',
    icon: <Handshake className="w-4 h-4" />,
    gameType: 'Stag Hunt / Coalition Game',
    desc: 'Allied nations decide whether to invest fully in joint collective defense or rely on partners to carry the burden.',
    actionA: 'Full Alliance Commitment',
    actionB: 'Minimal Contribution',
    coopLabel: 'Full Commitment',
    defectLabel: 'Buck-Passing',
    outcomes: {
      CC: {
        stability: 95,
        prosperity: 86,
        narrative:
          'Credible Collective Deterrence (Stag Equilibrium): Unified strength deters external aggression and lowers per-country defense costs.',
      },
      CD: {
        stability: 58,
        prosperity: 62,
        narrative:
          'Uneven Alliance Burden: Deterrence holds partially, but alliance trust frays over perceived free-riding.',
      },
      DC: {
        stability: 55,
        prosperity: 70,
        narrative:
          'Buck-Passing: You save domestic funds temporarily, yet risk weakening the alliance’s credibility when a crisis strikes.',
      },
      DD: {
        stability: 28,
        prosperity: 48,
        narrative:
          'Fractured Coalition (Hare Equilibrium): Mutual distrust erodes collective deterrence, inviting external opportunism.',
      },
    },
  },
];

export const InternationalRelationsSim: React.FC = () => {
  const [scenarioId, setScenarioId] = useState<string>('arms-race');
  const [verification, setVerification] = useState<number>(70); // Transparency / Verification %
  const [shadowFuture, setShadowFuture] = useState<number>(75); // Discount factor %
  const [lastOutcome, setLastOutcome] = useState<{
    player: 'C' | 'D';
    other: 'C' | 'D';
    data: IRScenario['outcomes']['CC'];
  } | null>(null);

  const scenario = SCENARIOS.find((s) => s.id === scenarioId) || SCENARIOS[0];

  // Simplified theoretical probability that rival cooperates rises with verification & shadow of the future
  const rivalCoopProb = Math.min(0.95, Math.max(0.1, (verification * 0.55 + shadowFuture * 0.45) / 100));

  const executeDecision = (choice: 'C' | 'D') => {
    const other: 'C' | 'D' = Math.random() < rivalCoopProb ? 'C' : 'D';
    const key = `${choice}${other}` as keyof IRScenario['outcomes'];
    setLastOutcome({
      player: choice,
      other,
      data: scenario.outcomes[key],
    });
  };

  return (
    <div className="space-y-6">
      {/* Explicit Model Disclaimer */}
      <div className="p-3.5 rounded-xl bg-sky-500/10 border border-sky-500/30 text-xs text-sky-700 dark:text-sky-300 flex items-start gap-2.5">
        <Globe2 className="w-4 h-4 shrink-0 mt-0.5" />
        <span>
          <strong>Educational Model Notice:</strong> This simulator is a simplified game-theoretic model designed to
          illustrate strategic incentives (deterrence, verification, collective action). It is not a forecast of real-world
          geopolitical events.
        </span>
      </div>

      {/* Scenario Switcher */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {SCENARIOS.map((sc) => (
          <button
            key={sc.id}
            onClick={() => {
              setScenarioId(sc.id);
              setLastOutcome(null);
            }}
            className={`text-left p-4 rounded-xl border transition ${
              scenarioId === sc.id
                ? 'border-amber-500 bg-amber-500/10 ring-1 ring-amber-500/40'
                : 'studio-card hover:border-amber-500/40'
            }`}
          >
            <div className="flex items-center gap-2 font-semibold text-sm mb-1">
              <span className="text-amber-500">{sc.icon}</span>
              {sc.title}
            </div>
            <div className="text-[11px] text-slate-500">{sc.gameType}</div>
          </button>
        ))}
      </div>

      {/* Policy Controls & Execution */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="studio-card rounded-2xl p-6 space-y-5">
          <div>
            <h3 className="text-xl font-bold">{scenario.title}</h3>
            <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">{scenario.desc}</p>
          </div>

          <div className="space-y-4">
            <div>
              <div className="flex justify-between text-xs font-medium mb-1">
                <span>Verification & Treaty Transparency</span>
                <span className="font-mono text-amber-500">{verification}%</span>
              </div>
              <input
                type="range"
                min={10}
                max={100}
                value={verification}
                onChange={(e) => setVerification(Number(e.target.value))}
                className="w-full accent-amber-500"
              />
            </div>
            <div>
              <div className="flex justify-between text-xs font-medium mb-1">
                <span>Shadow of the Future (Long-Term Interdependence)</span>
                <span className="font-mono text-sky-500">{shadowFuture}%</span>
              </div>
              <input
                type="range"
                min={10}
                max={100}
                value={shadowFuture}
                onChange={(e) => setShadowFuture(Number(e.target.value))}
                className="w-full accent-sky-500"
              />
            </div>
            <div className="text-xs text-slate-500">
              Model-implied counterpart cooperation likelihood:{' '}
              <strong className="font-mono text-emerald-500">{Math.round(rivalCoopProb * 100)}%</strong>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
            <button
              onClick={() => executeDecision('C')}
              className="py-3.5 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-sm transition"
            >
              {scenario.actionA}
            </button>
            <button
              onClick={() => executeDecision('D')}
              className="py-3.5 px-4 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-semibold text-sm transition"
            >
              {scenario.actionB}
            </button>
          </div>
        </div>

        {/* Outcome Display */}
        <div className="studio-card rounded-2xl p-6 flex flex-col justify-center">
          {lastOutcome ? (
            <div className="space-y-5">
              <div className="flex items-center justify-between">
                <span className="text-xs uppercase tracking-wider text-slate-500">Simulation Outcome</span>
                <span className="text-xs font-mono px-2.5 py-1 rounded-full bg-slate-200 dark:bg-slate-800">
                  You: {lastOutcome.player === 'C' ? scenario.coopLabel : scenario.defectLabel} • Counterpart:{' '}
                  {lastOutcome.other === 'C' ? scenario.coopLabel : scenario.defectLabel}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-slate-100/80 dark:bg-obsidian-950/70">
                  <div className="text-xs text-slate-500 mb-1">Geopolitical Stability</div>
                  <div className="text-3xl font-bold font-mono text-emerald-500">
                    {lastOutcome.data.stability}/100
                  </div>
                </div>
                <div className="p-4 rounded-xl bg-slate-100/80 dark:bg-obsidian-950/70">
                  <div className="text-xs text-slate-500 mb-1">Economic Prosperity</div>
                  <div className="text-3xl font-bold font-mono text-amber-500">
                    {lastOutcome.data.prosperity}/100
                  </div>
                </div>
              </div>

              <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed p-4 rounded-xl bg-amber-500/10 border border-amber-500/20">
                {lastOutcome.data.narrative}
              </p>
            </div>
          ) : (
            <div className="text-center py-8 text-slate-500 space-y-2">
              <Globe2 className="w-10 h-10 mx-auto opacity-40" />
              <p className="text-sm font-medium">Adjust transparency & interdependence, then commit to a policy.</p>
              <p className="text-xs">Observe how institutional verification transforms incentives from conflict to stability.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
