import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { REAL_WORLD_CASES } from '../data/realWorldCases';
import { CaseCategory } from '../types';

interface CasesPageProps {
  initialCaseId?: string;
  onSelectConcept: (slug: string) => void;
}

const CATEGORIES: { id: CaseCategory | 'all'; label: string }[] = [
  { id: 'all', label: 'All Dossiers (20)' },
  { id: 'everyday', label: 'Everyday' },
  { id: 'business', label: 'Business' },
  { id: 'politics', label: 'Politics & IR' },
  { id: 'sports', label: 'Sports & Cricket' },
  { id: 'technology', label: 'Technology' },
];

export const CasesPage: React.FC<CasesPageProps> = ({ initialCaseId, onSelectConcept }) => {
  const [category, setCategory] = useState<CaseCategory | 'all'>('all');
  const [selectedId, setSelectedId] = useState<string>(initialCaseId || REAL_WORLD_CASES[0].id);

  const filtered =
    category === 'all'
      ? REAL_WORLD_CASES
      : REAL_WORLD_CASES.filter((c) => c.category === category);

  const activeCase = filtered.find((c) => c.id === selectedId) || filtered[0] || REAL_WORLD_CASES[0];

  return (
    <div className="full-bleed-container py-12 lg:py-16 space-y-10 min-h-[calc(100vh-4rem)]">
      {/* Broadsheet Masthead */}
      <div className="flex flex-col xl:flex-row xl:items-end justify-between gap-6 pb-8 border-b ink-rule">
        <div className="space-y-3 max-w-2xl">
          <div className="font-mono text-[11px] uppercase tracking-[0.28em] vermilion-accent">
            Empirical & Historical Dossiers — Five Domains
          </div>
          <h1 className="font-serif text-5xl sm:text-6xl xl:text-7xl leading-[0.96]">
            Strategy in the Wild.
          </h1>
          <p className="text-sm sm:text-base text-stone-600 dark:text-stone-400">
            Twenty structured 8-part case analyses distinguishing documented historical events, empirical studies, and
            theoretical illustrations.
          </p>
        </div>

        <div className="flex flex-wrap gap-6 font-mono text-xs uppercase tracking-[0.16em]">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              onClick={() => {
                setCategory(cat.id);
                const nextList =
                  cat.id === 'all'
                    ? REAL_WORLD_CASES
                    : REAL_WORLD_CASES.filter((c) => c.category === cat.id);
                if (nextList.length > 0) setSelectedId(nextList[0].id);
              }}
              className={`pb-2 border-b-2 transition-colors ${
                category === cat.id
                  ? 'border-[#C83E2B] dark:border-[#E8624A] text-[#12110F] dark:text-[#EDEAE2] font-semibold'
                  : 'border-transparent text-stone-500 hover:text-[#12110F] dark:hover:text-[#EDEAE2]'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* Print-Journal Broadsheet Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 xl:gap-14 items-start">
        {/* Left Hairline Dispatch Index */}
        <div className="lg:col-span-4 divide-y divide-stone-300/50 dark:divide-stone-800 border-y ink-rule lg:max-h-[78vh] lg:overflow-y-auto pr-2">
          {filtered.map((cs, i) => {
            const active = cs.id === activeCase.id;
            return (
              <button
                key={cs.id}
                onClick={() => setSelectedId(cs.id)}
                className={`w-full text-left py-4 px-2 transition-all ${
                  active
                    ? 'border-l-2 border-l-[#C83E2B] dark:border-l-[#E8624A] pl-4 bg-[#12110F]/[0.03] dark:bg-[#EDEAE2]/[0.03]'
                    : 'opacity-70 hover:opacity-100'
                }`}
              >
                <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-stone-500 mb-1">
                  <span className={active ? 'vermilion-accent font-semibold' : ''}>
                    {String(i + 1).padStart(2, '0')} · {cs.category}
                  </span>
                  <span>{cs.yearOrEra}</span>
                </div>
                <div className="font-serif text-xl sm:text-2xl leading-snug">{cs.title}</div>
                <div className="font-mono text-[10px] text-stone-500 mt-1 truncate">{cs.evidenceType}</div>
              </button>
            );
          })}
        </div>

        {/* Right Editorial Dossier Reader */}
        <div className="lg:col-span-8 lg:sticky lg:top-24">
          <AnimatePresence mode="wait">
            <motion.article
              key={activeCase.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="space-y-8"
            >
              <header className="space-y-4 pb-8 border-b ink-rule">
                <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] uppercase tracking-[0.2em] text-stone-500">
                  <span className="vermilion-accent font-semibold">{activeCase.category}</span>
                  <span>/</span>
                  <span>{activeCase.evidenceType}</span>
                  <span>/</span>
                  <span>{activeCase.yearOrEra}</span>
                </div>
                <h2 className="font-serif text-4xl sm:text-5xl xl:text-6xl leading-[1.02]">{activeCase.title}</h2>
                <p className="text-lg text-stone-600 dark:text-stone-300 leading-relaxed max-w-3xl">
                  {activeCase.subtitle}
                </p>
              </header>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-8 text-sm">
                <div className="space-y-2 pb-6 border-b ink-rule">
                  <div className="font-mono text-[10px] uppercase tracking-[0.24em] vermilion-accent">
                    01. What Actually Happened
                  </div>
                  <p className="text-stone-700 dark:text-stone-300 leading-relaxed">{activeCase.whatHappened}</p>
                </div>

                <div className="space-y-2 pb-6 border-b ink-rule">
                  <div className="font-mono text-[10px] uppercase tracking-[0.24em] text-stone-500">
                    02. Who Were the Players
                  </div>
                  <ul className="space-y-1.5 text-stone-700 dark:text-stone-300">
                    {activeCase.players.map((p, i) => (
                      <li key={i}>— {p}</li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-2 pb-6 border-b ink-rule">
                  <div className="font-mono text-[10px] uppercase tracking-[0.24em] text-stone-500">
                    03. Available Choices
                  </div>
                  <ul className="space-y-1.5 text-stone-700 dark:text-stone-300">
                    {activeCase.choicesAvailable.map((c, i) => (
                      <li key={i}>— {c}</li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-2 pb-6 border-b ink-rule">
                  <div className="font-mono text-[10px] uppercase tracking-[0.24em] vermilion-accent">
                    04. Strategic Incentives
                  </div>
                  <p className="text-stone-700 dark:text-stone-300 leading-relaxed">{activeCase.incentives}</p>
                </div>

                <div className="space-y-2 pb-6 border-b ink-rule">
                  <div className="font-mono text-[10px] uppercase tracking-[0.24em] text-stone-500">
                    05. Possible Outcomes
                  </div>
                  <ul className="space-y-1.5 text-stone-700 dark:text-stone-300">
                    {activeCase.possibleOutcomes.map((o, i) => (
                      <li key={i}>— {o}</li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-3 pb-6 border-b ink-rule">
                  <div className="font-mono text-[10px] uppercase tracking-[0.24em] text-stone-500">
                    06. Game Theory Mechanism
                  </div>
                  <p className="font-serif text-xl">{activeCase.gameTheoryConcept}</p>
                  <div className="flex flex-wrap gap-4 pt-1">
                    {activeCase.relatedConceptSlugs.map((slug) => (
                      <button
                        key={slug}
                        onClick={() => onSelectConcept(slug)}
                        className="inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-wider vermilion-accent hover:underline"
                      >
                        {slug.replace(/-/g, ' ')} <ArrowUpRight className="w-3.5 h-3.5" />
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="font-mono text-[10px] uppercase tracking-[0.24em] text-stone-500">
                    07. Counterfactual Strategy
                  </div>
                  <p className="text-stone-700 dark:text-stone-300 leading-relaxed">
                    {activeCase.whatCouldBeDifferent}
                  </p>
                </div>

                <div className="border-l-2 border-[#C83E2B] dark:border-[#E8624A] pl-6 space-y-2">
                  <div className="font-mono text-[10px] uppercase tracking-[0.24em] vermilion-accent">
                    08. Strategic Lesson
                  </div>
                  <p className="font-serif text-xl sm:text-2xl leading-snug">{activeCase.broaderLesson}</p>
                </div>
              </div>
            </motion.article>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};
