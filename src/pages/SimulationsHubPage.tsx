import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SimulatorId } from '../types';
import { PrisonersDilemmaSim } from '../components/simulations/PrisonersDilemmaSim';
import { StrategyLabSim } from '../components/simulations/StrategyLabSim';
import { BusinessStrategySim } from '../components/simulations/BusinessStrategySim';
import { InternationalRelationsSim } from '../components/simulations/InternationalRelationsSim';
import { CricketStrategySim } from '../components/simulations/CricketStrategySim';
import { BuildYourOwnGameSim } from '../components/simulations/BuildYourOwnGameSim';
import { DailyChallengeSim } from '../components/simulations/DailyChallengeSim';
import { PredictOutcomeSim } from '../components/simulations/PredictOutcomeSim';

interface SimulationsHubPageProps {
  activeSim: SimulatorId;
  onChangeSim: (sim: SimulatorId) => void;
  onNavigateConcept: (slug: string) => void;
}

const SIM_TABS: {
  id: SimulatorId;
  num: string;
  label: string;
  shortTag: string;
  desc: string;
}[] = [
  {
    id: 'prisoners-dilemma',
    num: '01',
    label: 'Prisoner’s Dilemma',
    shortTag: '6 AI Personalities',
    desc: 'Multi-round strategic face-off with animated card reveals, payoff trajectories, and behavioral profiling.',
  },
  {
    id: 'cricket-strategy',
    num: '02',
    label: 'Cricket Strategy',
    shortTag: 'Live Field Radar',
    desc: 'Command attacking vs. defensive fields on an interactive stadium radar and optimize death-overs expected value.',
  },
  {
    id: 'strategy-lab',
    num: '03',
    label: 'Strategy Lab',
    shortTag: '7 Classic Games',
    desc: 'Chicken, Stag Hunt, Battle of the Sexes, Matching Pennies, Coordination, Ultimatum & Public Goods.',
  },
  {
    id: 'business-strategy',
    num: '04',
    label: 'Business Pricing',
    shortTag: 'Duopoly Market',
    desc: 'Compete across quarters with configurable profit matrices, market-share dynamics, and price-war retaliation.',
  },
  {
    id: 'international-relations',
    num: '05',
    label: 'Geopolitics & IR',
    shortTag: 'Simplified Model',
    desc: 'Explore deterrence, tariffs, climate collective action, and alliance burden sharing.',
  },
  {
    id: 'build-your-own',
    num: '06',
    label: 'Build Your Own',
    shortTag: 'Live Nash Solver',
    desc: 'Construct custom 2×2 or 3×3 payoff matrices with instant dominant strategy, pure & mixed Nash solutions.',
  },
  {
    id: 'daily-challenge',
    num: '07',
    label: 'Daily Challenge',
    shortTag: '12+ Scenarios',
    desc: 'Make your move on real-world strategic dilemmas before revealing the formal game theory.',
  },
  {
    id: 'predict-outcome',
    num: '08',
    label: 'Predict Outcome',
    shortTag: 'Real History',
    desc: 'Predict what actually happened in famous historical events and behavioral economics experiments.',
  },
];

export const SimulationsHubPage: React.FC<SimulationsHubPageProps> = ({
  activeSim,
  onChangeSim,
  onNavigateConcept,
}) => {
  const current = SIM_TABS.find((t) => t.id === activeSim) || SIM_TABS[0];

  return (
    <div className="full-bleed-container py-10 lg:py-12 min-h-[calc(100vh-4rem)]">
      {/* Mobile/Tablet Horizontal Hairline Switcher */}
      <div className="xl:hidden flex gap-6 overflow-x-auto pb-4 mb-8 border-b ink-rule font-mono text-xs uppercase tracking-wider">
        {SIM_TABS.map((tab) => {
          const active = tab.id === activeSim;
          return (
            <button
              key={tab.id}
              onClick={() => onChangeSim(tab.id)}
              className={`shrink-0 pb-2 border-b-2 transition-colors ${
                active
                  ? 'border-[#C83E2B] dark:border-[#E8624A] text-[#12110F] dark:text-[#EDEAE2] font-semibold'
                  : 'border-transparent text-stone-500'
              }`}
            >
              {tab.num} · {tab.label}
            </button>
          );
        })}
      </div>

      {/* Full-Viewport Architectural Laboratory Layout */}
      <div className="flex flex-col xl:flex-row gap-10 xl:gap-14 items-start">
        {/* Left Vertical Editorial Index (No rounded boxes) */}
        <aside className="hidden xl:block w-64 shrink-0 sticky top-24">
          <div className="pb-3 mb-2 border-b ink-rule font-mono text-[10px] uppercase tracking-[0.26em] text-stone-500">
            Simulation Chambers (08)
          </div>
          <div className="divide-y divide-stone-300/40 dark:divide-stone-800/80">
            {SIM_TABS.map((tab) => {
              const active = tab.id === activeSim;
              return (
                <button
                  key={tab.id}
                  onClick={() => onChangeSim(tab.id)}
                  className={`w-full text-left py-3.5 flex items-baseline gap-3 transition-all ${
                    active
                      ? 'border-l-2 border-[#C83E2B] dark:border-[#E8624A] pl-3.5'
                      : 'opacity-60 hover:opacity-100 pl-1'
                  }`}
                >
                  <span className={`font-mono text-[11px] ${active ? 'vermilion-accent font-semibold' : 'text-stone-500'}`}>
                    {tab.num}
                  </span>
                  <div className="min-w-0">
                    <div className="font-serif text-xl leading-tight">{tab.label}</div>
                    <div className="font-mono text-[10px] uppercase tracking-wider text-stone-500 mt-0.5">
                      {tab.shortTag}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </aside>

        {/* Right Full-Width Active Simulation Arena */}
        <div className="flex-1 min-w-0 w-full space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b ink-rule">
            <div className="space-y-2">
              <div className="font-mono text-[11px] uppercase tracking-[0.28em] vermilion-accent">
                Chamber {current.num} — Interactive Laboratory
              </div>
              <h1 className="font-serif text-4xl sm:text-5xl xl:text-6xl leading-[0.98]">{current.label}</h1>
            </div>
            <p className="text-sm text-stone-600 dark:text-stone-400 max-w-xl leading-relaxed">
              {current.desc}
            </p>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeSim}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            >
              {activeSim === 'prisoners-dilemma' && <PrisonersDilemmaSim />}
              {activeSim === 'strategy-lab' && <StrategyLabSim />}
              {activeSim === 'business-strategy' && <BusinessStrategySim />}
              {activeSim === 'international-relations' && <InternationalRelationsSim />}
              {activeSim === 'cricket-strategy' && <CricketStrategySim />}
              {activeSim === 'build-your-own' && <BuildYourOwnGameSim />}
              {activeSim === 'daily-challenge' && (
                <DailyChallengeSim onNavigateConcept={onNavigateConcept} />
              )}
              {activeSim === 'predict-outcome' && (
                <PredictOutcomeSim onNavigateConcept={onNavigateConcept} />
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};
