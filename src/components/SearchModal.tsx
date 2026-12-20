import React, { useEffect, useMemo, useState } from 'react';
import { Search, X, BookOpen, Globe, Gamepad2, Sparkles } from 'lucide-react';
import { ALL_CONCEPTS } from '../data/curriculum';
import { REAL_WORLD_CASES } from '../data/realWorldCases';
import { GLOSSARY_TERMS } from '../data/glossary';
import { SimulatorId } from '../types';

interface SearchModalProps {
  open: boolean;
  onClose: () => void;
  onSelectConcept: (slug: string) => void;
  onSelectCase: (id: string) => void;
  onSelectSimulator: (simId: SimulatorId) => void;
  onOpenGlossary: () => void;
}

const SIM_LIST: { id: SimulatorId; title: string; subtitle: string }[] = [
  { id: 'prisoners-dilemma', title: 'Prisoner’s Dilemma Simulator', subtitle: 'Play multi-round vs. 6 AI personalities' },
  { id: 'strategy-lab', title: 'Strategy Lab (7 Classic Games)', subtitle: 'Chicken, Stag Hunt, Ultimatum, Public Goods & more' },
  { id: 'business-strategy', title: 'Business Strategy Simulator', subtitle: 'Duopoly pricing wars, market share & profits' },
  { id: 'international-relations', title: 'International Relations Simulator', subtitle: 'Arms races, trade pacts, climate accords' },
  { id: 'cricket-strategy', title: 'Cricket Strategy Simulator', subtitle: 'Death-overs bowling, field placements & chase EV' },
  { id: 'build-your-own', title: 'Build Your Own Game Studio', subtitle: 'Custom 2×2 & 3×3 payoff matrix Nash solver' },
  { id: 'daily-challenge', title: 'Daily Game Theory Challenge', subtitle: '12+ strategic dilemmas with streak tracking' },
  { id: 'predict-outcome', title: 'Predict the Outcome', subtitle: 'Guess documented historical & experimental outcomes' },
];

export const SearchModal: React.FC<SearchModalProps> = ({
  open,
  onClose,
  onSelectConcept,
  onSelectCase,
  onSelectSimulator,
  onOpenGlossary,
}) => {
  const [query, setQuery] = useState('');

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (open) onClose();
      } else if (e.key === 'Escape' && open) {
        onClose();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) {
      return {
        sims: SIM_LIST.slice(0, 4),
        concepts: ALL_CONCEPTS.slice(0, 5),
        cases: REAL_WORLD_CASES.slice(0, 3),
        glossary: [],
      };
    }
    return {
      sims: SIM_LIST.filter(
        (s) => s.title.toLowerCase().includes(q) || s.subtitle.toLowerCase().includes(q)
      ),
      concepts: ALL_CONCEPTS.filter(
        (c) =>
          c.title.toLowerCase().includes(q) ||
          c.tagline.toLowerCase().includes(q) ||
          c.simpleExplanation.toLowerCase().includes(q)
      ).slice(0, 8),
      cases: REAL_WORLD_CASES.filter(
        (c) =>
          c.title.toLowerCase().includes(q) ||
          c.subtitle.toLowerCase().includes(q) ||
          c.gameTheoryConcept.toLowerCase().includes(q)
      ).slice(0, 6),
      glossary: GLOSSARY_TERMS.filter(
        (g) => g.term.toLowerCase().includes(q) || g.shortDef.toLowerCase().includes(q)
      ).slice(0, 5),
    };
  }, [query]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-sm flex items-start justify-center pt-16 px-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl studio-card rounded-2xl shadow-2xl overflow-hidden border border-slate-300 dark:border-slate-700"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-slate-200 dark:border-slate-800">
          <Search className="w-5 h-5 text-amber-500" />
          <input
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search concepts, simulations, cricket, OPEC, Nash equilibrium..."
            className="flex-1 bg-transparent text-sm focus:outline-none"
          />
          <button onClick={onClose} className="p-1 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-800">
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="max-h-[65vh] overflow-y-auto p-4 space-y-5">
          {results.sims.length > 0 && (
            <div>
              <div className="text-[11px] uppercase tracking-wider text-slate-500 font-semibold mb-2 px-2">
                Interactive Simulators
              </div>
              <div className="space-y-1">
                {results.sims.map((s) => (
                  <button
                    key={s.id}
                    onClick={() => {
                      onSelectSimulator(s.id);
                      onClose();
                    }}
                    className="w-full text-left px-3 py-2.5 rounded-xl hover:bg-amber-500/10 flex items-center gap-3 transition"
                  >
                    <Gamepad2 className="w-4 h-4 text-amber-500 shrink-0" />
                    <div>
                      <div className="text-sm font-semibold">{s.title}</div>
                      <div className="text-xs text-slate-500">{s.subtitle}</div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {results.concepts.length > 0 && (
            <div>
              <div className="text-[11px] uppercase tracking-wider text-slate-500 font-semibold mb-2 px-2">
                Curriculum Concepts
              </div>
              <div className="space-y-1">
                {results.concepts.map((c) => (
                  <button
                    key={c.slug}
                    onClick={() => {
                      onSelectConcept(c.slug);
                      onClose();
                    }}
                    className="w-full text-left px-3 py-2.5 rounded-xl hover:bg-amber-500/10 flex items-center justify-between gap-3 transition"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <BookOpen className="w-4 h-4 text-sky-500 shrink-0" />
                      <div className="truncate">
                        <div className="text-sm font-semibold truncate">{c.title}</div>
                        <div className="text-xs text-slate-500 truncate">{c.tagline}</div>
                      </div>
                    </div>
                    <span className="text-[10px] uppercase px-2 py-0.5 rounded-full bg-slate-200 dark:bg-slate-800 shrink-0">
                      {c.level}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {results.cases.length > 0 && (
            <div>
              <div className="text-[11px] uppercase tracking-wider text-slate-500 font-semibold mb-2 px-2">
                Real-World Case Studies
              </div>
              <div className="space-y-1">
                {results.cases.map((cs) => (
                  <button
                    key={cs.id}
                    onClick={() => {
                      onSelectCase(cs.id);
                      onClose();
                    }}
                    className="w-full text-left px-3 py-2.5 rounded-xl hover:bg-amber-500/10 flex items-center gap-3 transition"
                  >
                    <Globe className="w-4 h-4 text-emerald-500 shrink-0" />
                    <div className="min-w-0">
                      <div className="text-sm font-semibold truncate">{cs.title}</div>
                      <div className="text-xs text-slate-500 truncate">{cs.gameTheoryConcept}</div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {results.glossary.length > 0 && (
            <div>
              <div className="text-[11px] uppercase tracking-wider text-slate-500 font-semibold mb-2 px-2">
                Glossary Terms
              </div>
              <div className="space-y-1">
                {results.glossary.map((g) => (
                  <button
                    key={g.id}
                    onClick={() => {
                      if (g.conceptSlug) onSelectConcept(g.conceptSlug);
                      else onOpenGlossary();
                      onClose();
                    }}
                    className="w-full text-left px-3 py-2.5 rounded-xl hover:bg-amber-500/10 flex items-center gap-3 transition"
                  >
                    <Sparkles className="w-4 h-4 text-amber-400 shrink-0" />
                    <div className="min-w-0">
                      <div className="text-sm font-semibold">{g.term}</div>
                      <div className="text-xs text-slate-500 truncate">{g.shortDef}</div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
