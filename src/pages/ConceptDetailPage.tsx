import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft,
  Bookmark,
  Heart,
  CheckCircle2,
  Gamepad2,
  ExternalLink,
  Baby,
  Lightbulb,
  GraduationCap,
  Globe,
  HelpCircle,
  ArrowRight,
} from 'lucide-react';
import { getConceptBySlug } from '../data/curriculum';
import { REFERENCES } from '../data/references';
import { useApp } from '../context/AppContext';
import { SimulatorId } from '../types';

type LayerTab = 'eli5' | 'simple' | 'detailed' | 'apps' | 'demo' | 'quiz';

interface ConceptDetailPageProps {
  slug: string;
  onBack: () => void;
  onSelectConcept: (slug: string) => void;
  onLaunchSimulator: (simId: SimulatorId) => void;
}

export const ConceptDetailPage: React.FC<ConceptDetailPageProps> = ({
  slug,
  onBack,
  onSelectConcept,
  onLaunchSimulator,
}) => {
  const { progress, toggleBookmark, toggleFavorite, toggleCompleteConcept, recordQuizResult } = useApp();
  const [activeLayer, setActiveLayer] = useState<LayerTab>('simple');
  const [selectedQuizOpt, setSelectedQuizOpt] = useState<number | null>(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  const concept = getConceptBySlug(slug);

  useEffect(() => {
    setActiveLayer('simple');
    setSelectedQuizOpt(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [slug]);

  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement;
      const total = h.scrollHeight - h.clientHeight;
      setScrollProgress(total > 0 ? Math.min(100, Math.round((h.scrollTop / total) * 100)) : 100);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!concept) {
    return (
      <div className="full-bleed-container py-20 text-center space-y-4">
        <p className="text-slate-500">Concept not found.</p>
        <button onClick={onBack} className="text-amber-500 font-semibold hover:underline">
          Back to Curriculum
        </button>
      </div>
    );
  }

  const isDone = progress.completedConcepts.includes(concept.slug);
  const isBookmarked = progress.bookmarkedConcepts.includes(concept.slug);
  const isFav = progress.favoriteConcepts.includes(concept.slug);

  const linkedRefs = REFERENCES.filter((r) => concept.referenceIds.includes(r.id));
  const relatedConcepts = concept.relatedSlugs
    .map((s) => getConceptBySlug(s))
    .filter((c): c is NonNullable<typeof c> => Boolean(c));

  const layers: { id: LayerTab; num: string; label: string; sub: string; icon: React.ReactNode }[] = [
    { id: 'eli5', num: '01', label: 'Explain Like I’m 5', sub: 'Playful analogy', icon: <Baby className="w-4 h-4" /> },
    { id: 'simple', num: '02', label: 'Simple Intuition', sub: 'Zero jargon', icon: <Lightbulb className="w-4 h-4" /> },
    { id: 'detailed', num: '03', label: 'Deep Theory & Math', sub: 'Formal structure', icon: <GraduationCap className="w-4 h-4" /> },
    { id: 'apps', num: '04', label: 'Real-World Uses', sub: 'Practical arenas', icon: <Globe className="w-4 h-4" /> },
    { id: 'demo', num: '05', label: 'Interactive Demo', sub: 'Live simulation', icon: <Gamepad2 className="w-4 h-4" /> },
    { id: 'quiz', num: '06', label: 'Test Understanding', sub: 'Mastery check', icon: <HelpCircle className="w-4 h-4" /> },
  ];

  const handleQuizClick = (idx: number) => {
    setSelectedQuizOpt(idx);
    recordQuizResult(concept.slug, idx === concept.quiz.correctIndex);
  };

  return (
    <div className="relative pb-20">
      {/* Reading Progress Hairline */}
      <div className="fixed top-16 left-0 right-0 h-[2px] bg-slate-900/10 dark:bg-white/10 z-30">
        <div
          className="h-full bg-gradient-to-r from-amber-400 via-amber-500 to-emerald-500 transition-all duration-150"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      <div className="full-bleed-container py-10 space-y-10">
        {/* Top Navigation & Mastery Actions */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-slate-900/10 dark:border-white/[0.08]">
          <button
            onClick={onBack}
            className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-slate-600 dark:text-slate-400 hover:text-amber-500 transition"
          >
            <ArrowLeft className="w-4 h-4" /> Back to Curriculum
          </button>

          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => toggleBookmark(concept.slug)}
              className={`px-3.5 py-1.5 rounded-full border text-xs font-medium inline-flex items-center gap-1.5 transition ${
                isBookmarked
                  ? 'border-amber-500 bg-amber-500/15 text-amber-500'
                  : 'border-slate-900/15 dark:border-white/15 hover:border-amber-500'
              }`}
            >
              <Bookmark className={`w-3.5 h-3.5 ${isBookmarked ? 'fill-amber-500' : ''}`} />
              {isBookmarked ? 'Bookmarked' : 'Bookmark'}
            </button>

            <button
              onClick={() => toggleFavorite(concept.slug)}
              className={`px-3.5 py-1.5 rounded-full border text-xs font-medium inline-flex items-center gap-1.5 transition ${
                isFav
                  ? 'border-rose-500 bg-rose-500/15 text-rose-500'
                  : 'border-slate-900/15 dark:border-white/15 hover:border-rose-500'
              }`}
            >
              <Heart className={`w-3.5 h-3.5 ${isFav ? 'fill-rose-500' : ''}`} />
              {isFav ? 'Favorited' : 'Favorite'}
            </button>

            <button
              onClick={() => toggleCompleteConcept(concept.slug)}
              className={`px-4 py-1.5 rounded-full border text-xs font-semibold inline-flex items-center gap-1.5 transition ${
                isDone
                  ? 'bg-emerald-500 text-slate-950 border-emerald-500'
                  : 'border-slate-900/15 dark:border-white/15 hover:border-emerald-500'
              }`}
            >
              <CheckCircle2 className="w-3.5 h-3.5" />
              {isDone ? 'Mastered' : 'Mark Complete'}
            </button>
          </div>
        </div>

        {/* Full-Width Split Studio: Sticky 6-Layer Rail (Left) + Spacious Editorial Stage (Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Sticky Layer Navigator (3 cols) */}
          <aside className="lg:col-span-3 lg:sticky lg:top-24 space-y-5">
            <div className="space-y-2">
              <div className="text-[11px] font-mono uppercase tracking-[0.2em] text-amber-500">
                {concept.level} level • {concept.readingMinutes} min
              </div>
              <h1 className="font-serif text-4xl xl:text-5xl leading-[1.05]">{concept.title}</h1>
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">{concept.tagline}</p>
            </div>

            <div className="space-y-1.5 pt-2">
              <div className="text-[10px] font-mono uppercase tracking-[0.22em] text-slate-500 pb-1">
                6 Explanation Layers
              </div>
              {layers.map((layer) => {
                const active = activeLayer === layer.id;
                return (
                  <button
                    key={layer.id}
                    onClick={() => setActiveLayer(layer.id)}
                    className={`w-full text-left px-4 py-3 rounded-2xl border transition-all flex items-center gap-3 ${
                      active
                        ? 'bg-amber-400 text-slate-950 border-amber-400 shadow-lg shadow-amber-500/20 font-semibold'
                        : 'border-slate-900/[0.07] dark:border-white/[0.07] hover:border-amber-500/50 text-slate-700 dark:text-slate-300'
                    }`}
                  >
                    <span className={`font-mono text-xs ${active ? 'text-slate-900' : 'text-amber-500'}`}>
                      {layer.num}
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="text-xs font-bold truncate">{layer.label}</div>
                      <div className={`text-[10px] truncate ${active ? 'text-slate-800' : 'text-slate-500'}`}>
                        {layer.sub}
                      </div>
                    </div>
                    {layer.icon}
                  </button>
                );
              })}
            </div>
          </aside>

          {/* Right Spacious Editorial Content Stage (9 cols) */}
          <div className="lg:col-span-9 space-y-8">
            <div className="studio-card rounded-3xl p-8 sm:p-10 xl:p-12 min-h-[420px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeLayer}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                >
                  {activeLayer === 'eli5' && (
                    <div className="space-y-6">
                      <div className="text-xs font-mono uppercase tracking-[0.2em] text-emerald-500">
                        Layer 01 — Explain Like I’m 5
                      </div>
                      <p className="font-serif text-2xl sm:text-3xl leading-relaxed text-slate-800 dark:text-slate-100">
                        {concept.eli5}
                      </p>
                      <button
                        onClick={() => setActiveLayer('simple')}
                        className="inline-flex items-center gap-2 text-sm font-semibold text-amber-500 hover:underline pt-2"
                      >
                        Next: Layer 02 Simple Intuition <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  )}

                  {activeLayer === 'simple' && (
                    <div className="space-y-6">
                      <div className="text-xs font-mono uppercase tracking-[0.2em] text-amber-500">
                        Layer 02 — Simple, Jargon-Free Intuition
                      </div>
                      <p className="text-lg sm:text-xl leading-relaxed text-slate-700 dark:text-slate-200 font-light">
                        {concept.simpleExplanation}
                      </p>
                      <button
                        onClick={() => setActiveLayer('detailed')}
                        className="inline-flex items-center gap-2 text-sm font-semibold text-amber-500 hover:underline pt-2"
                      >
                        Next: Layer 03 Deep Theory & Mathematical Structure <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  )}

                  {activeLayer === 'detailed' && (
                    <div className="space-y-7">
                      <div className="text-xs font-mono uppercase tracking-[0.2em] text-sky-500">
                        Layer 03 — Formal Theory, Math & Model Boundaries
                      </div>
                      <p className="text-base sm:text-lg leading-relaxed text-slate-700 dark:text-slate-200">
                        {concept.detailedExplanation}
                      </p>

                      {concept.mathFormula && (
                        <div className="p-5 rounded-2xl bg-[#05070c] text-amber-300 font-mono text-base sm:text-lg overflow-x-auto border border-amber-500/25">
                          {concept.mathFormula}
                        </div>
                      )}

                      {concept.miniMatrix && (
                        <div className="p-6 rounded-2xl bg-slate-900/[0.03] dark:bg-white/[0.03] border border-slate-900/10 dark:border-white/[0.08] space-y-3">
                          <div className="text-xs font-mono uppercase tracking-wider text-slate-500">
                            Payoff Matrix: {concept.miniMatrix.playerA} vs. {concept.miniMatrix.playerB}
                          </div>
                          <div className="grid grid-cols-3 gap-2.5 text-center text-xs max-w-md">
                            <div />
                            {concept.miniMatrix.strategiesB.map((sb) => (
                              <div key={sb} className="font-semibold text-sky-500 py-1">
                                {sb}
                              </div>
                            ))}
                            {concept.miniMatrix.strategiesA.map((sa, rIdx) => (
                              <React.Fragment key={sa}>
                                <div className="font-semibold text-amber-500 flex items-center justify-end pr-2">
                                  {sa}
                                </div>
                                {concept.miniMatrix!.strategiesB.map((_, cIdx) => (
                                  <div
                                    key={cIdx}
                                    className="p-3 rounded-xl bg-white dark:bg-[#0a0e18] border border-slate-900/10 dark:border-white/10 font-mono font-bold text-sm"
                                  >
                                    {concept.miniMatrix!.payoffs[rIdx][cIdx][0]},{' '}
                                    {concept.miniMatrix!.payoffs[rIdx][cIdx][1]}
                                  </div>
                                ))}
                              </React.Fragment>
                            ))}
                          </div>
                          {concept.miniMatrix.caption && (
                            <p className="text-xs text-slate-500">{concept.miniMatrix.caption}</p>
                          )}
                        </div>
                      )}

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="p-5 rounded-2xl bg-slate-900/[0.03] dark:bg-white/[0.03] border border-slate-900/10 dark:border-white/[0.08]">
                          <div className="text-xs font-mono uppercase tracking-wider text-emerald-500 mb-2">
                            Core Assumptions
                          </div>
                          <ul className="space-y-1.5 text-sm text-slate-600 dark:text-slate-300 list-disc pl-4">
                            {concept.assumptions.map((a, i) => (
                              <li key={i}>{a}</li>
                            ))}
                          </ul>
                        </div>

                        <div className="p-5 rounded-2xl bg-slate-900/[0.03] dark:bg-white/[0.03] border border-slate-900/10 dark:border-white/[0.08]">
                          <div className="text-xs font-mono uppercase tracking-wider text-rose-500 mb-2">
                            Limitations & Real-World Nuance
                          </div>
                          <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                            {concept.limitations}
                          </p>
                        </div>
                      </div>
                    </div>
                  )}

                  {activeLayer === 'apps' && (
                    <div className="space-y-6">
                      <div className="text-xs font-mono uppercase tracking-[0.2em] text-emerald-500">
                        Layer 04 — Where You See This in the Real World
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {concept.realWorldApps.map((app, i) => (
                          <div
                            key={i}
                            className="p-5 rounded-2xl bg-slate-900/[0.03] dark:bg-white/[0.03] border border-slate-900/10 dark:border-white/[0.08] text-base leading-relaxed"
                          >
                            <span className="font-mono text-xs text-amber-500 block mb-1">0{i + 1}</span>
                            {app}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {activeLayer === 'demo' && (
                    <div className="py-10 text-center space-y-5">
                      <div className="w-16 h-16 rounded-3xl bg-amber-400/20 text-amber-500 flex items-center justify-center mx-auto">
                        <Gamepad2 className="w-8 h-8" />
                      </div>
                      <h2 className="font-serif text-3xl sm:text-4xl">
                        Test {concept.title} in the Live Simulator
                      </h2>
                      <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 max-w-xl mx-auto">
                        Jump straight into the interactive laboratory where you can make decisions, alter payoffs, and
                        watch equilibrium behavior unfold in real time.
                      </p>
                      <button
                        onClick={() => onLaunchSimulator(concept.simulatorId || 'strategy-lab')}
                        className="inline-flex items-center gap-2.5 px-7 py-4 rounded-full bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-sm shadow-xl shadow-amber-500/25 transition"
                      >
                        Launch Interactive Simulation <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  )}

                  {activeLayer === 'quiz' && (
                    <div className="space-y-6">
                      <div className="text-xs font-mono uppercase tracking-[0.2em] text-amber-500">
                        Layer 06 — Strategic Mastery Check
                      </div>
                      <p className="font-serif text-2xl sm:text-3xl leading-snug">{concept.quiz.question}</p>
                      <div className="space-y-3">
                        {concept.quiz.options.map((opt, idx) => {
                          const answered = selectedQuizOpt !== null;
                          const isCorrect = idx === concept.quiz.correctIndex;
                          const isPicked = idx === selectedQuizOpt;
                          let cls =
                            'border-slate-900/10 dark:border-white/10 hover:border-amber-500/60 bg-slate-900/[0.02] dark:bg-white/[0.02]';
                          if (answered) {
                            if (isCorrect) cls = 'border-emerald-500 bg-emerald-500/15';
                            else if (isPicked) cls = 'border-rose-500 bg-rose-500/15';
                          }
                          return (
                            <button
                              key={idx}
                              onClick={() => handleQuizClick(idx)}
                              className={`w-full text-left p-5 rounded-2xl border text-sm sm:text-base transition ${cls}`}
                            >
                              {opt}
                            </button>
                          );
                        })}
                      </div>

                      {selectedQuizOpt !== null && (
                        <div className="p-5 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-sm leading-relaxed">
                          <strong
                            className={
                              selectedQuizOpt === concept.quiz.correctIndex
                                ? 'text-emerald-500'
                                : 'text-amber-500'
                            }
                          >
                            {selectedQuizOpt === concept.quiz.correctIndex
                              ? 'Correct — Lesson Mastered! '
                              : 'Strategic Debrief: '}
                          </strong>
                          {concept.quiz.explanation}
                        </div>
                      )}
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Bottom Row: Academic Sources & Related Concepts */}
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
              {linkedRefs.length > 0 && (
                <div className="studio-card rounded-3xl p-6 space-y-3">
                  <h3 className="text-xs font-mono uppercase tracking-wider text-slate-500">
                    Verified Academic Sources
                  </h3>
                  <div className="space-y-2.5">
                    {linkedRefs.map((ref) => (
                      <a
                        key={ref.id}
                        href={ref.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block p-3.5 rounded-2xl bg-slate-900/[0.03] dark:bg-white/[0.03] hover:border-amber-500/50 border border-slate-900/10 dark:border-white/[0.08] transition"
                      >
                        <div className="flex items-start justify-between gap-2 text-sm font-semibold text-amber-600 dark:text-amber-400">
                          <span>{ref.title}</span>
                          <ExternalLink className="w-3.5 h-3.5 shrink-0 mt-1" />
                        </div>
                        <div className="text-xs text-slate-500 mt-0.5">
                          {ref.authors} ({ref.year})
                        </div>
                      </a>
                    ))}
                  </div>
                </div>
              )}

              {relatedConcepts.length > 0 && (
                <div className="studio-card rounded-3xl p-6 space-y-3">
                  <h3 className="text-xs font-mono uppercase tracking-wider text-slate-500">
                    Next Related Concepts
                  </h3>
                  <div className="space-y-2.5">
                    {relatedConcepts.map((rel) => (
                      <button
                        key={rel.slug}
                        onClick={() => onSelectConcept(rel.slug)}
                        className="w-full text-left p-3.5 rounded-2xl bg-slate-900/[0.03] dark:bg-white/[0.03] hover:border-amber-500/50 border border-slate-900/10 dark:border-white/[0.08] transition flex items-center justify-between"
                      >
                        <div>
                          <div className="text-[10px] font-mono uppercase text-amber-500">{rel.level}</div>
                          <div className="font-semibold text-sm">{rel.title}</div>
                        </div>
                        <ArrowRight className="w-4 h-4 text-slate-400" />
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
