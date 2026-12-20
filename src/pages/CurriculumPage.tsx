import React, { useState } from 'react';
import { CheckCircle2, Bookmark, Heart, ArrowUpRight } from 'lucide-react';
import { ALL_CONCEPTS, CONCEPTS_BY_LEVEL } from '../data/curriculum';
import { useApp } from '../context/AppContext';
import { LevelId } from '../types';

interface CurriculumPageProps {
  initialLevel?: LevelId | 'all';
  onSelectConcept: (slug: string) => void;
}

export const CurriculumPage: React.FC<CurriculumPageProps> = ({
  initialLevel = 'all',
  onSelectConcept,
}) => {
  const { progress } = useApp();
  const [levelFilter, setLevelFilter] = useState<LevelId | 'all'>(initialLevel);
  const [search, setSearch] = useState('');

  const concepts = (levelFilter === 'all' ? ALL_CONCEPTS : CONCEPTS_BY_LEVEL[levelFilter]).filter(
    (c) =>
      c.title.toLowerCase().includes(search.toLowerCase()) ||
      c.tagline.toLowerCase().includes(search.toLowerCase())
  );

  const levels: { id: LevelId | 'all'; label: string; count: number }[] = [
    { id: 'all', label: 'Complete Syllabus', count: ALL_CONCEPTS.length },
    { id: 'beginner', label: 'Act I — Beginner', count: CONCEPTS_BY_LEVEL.beginner.length },
    { id: 'intermediate', label: 'Act II — Intermediate', count: CONCEPTS_BY_LEVEL.intermediate.length },
    { id: 'advanced', label: 'Act III — Advanced', count: CONCEPTS_BY_LEVEL.advanced.length },
  ];

  const completedCount = progress.completedConcepts.length;
  const pct = Math.round((completedCount / ALL_CONCEPTS.length) * 100);

  return (
    <div className="full-bleed-container py-12 lg:py-16 space-y-12 min-h-[calc(100vh-4rem)]">
      {/* Monograph Masthead */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end pb-10 border-b ink-rule">
        <div className="lg:col-span-8 space-y-3">
          <div className="font-mono text-[11px] uppercase tracking-[0.28em] vermilion-accent">
            Curriculum Monograph — 43 Chapters × 6 Pedagogical Layers
          </div>
          <h1 className="font-serif text-5xl sm:text-6xl xl:text-7xl leading-[0.96]">
            The Strategic Syllabus.
          </h1>
          <p className="text-base text-stone-600 dark:text-stone-400 max-w-2xl leading-relaxed">
            Every chapter unfolds across six depths: plain-language intuition, everyday explanation, formal notation,
            real-world arenas, interactive demonstrations, and mastery checks.
          </p>
        </div>

        <div className="lg:col-span-4 space-y-2.5 lg:text-right">
          <div className="font-mono text-xs uppercase tracking-widest text-stone-500">
            Progress — {completedCount} of {ALL_CONCEPTS.length} Completed ({pct}%)
          </div>
          <div className="h-[2px] bg-stone-300/60 dark:bg-stone-800 overflow-hidden">
            <div
              className="h-full bg-[#C83E2B] dark:bg-[#E8624A] transition-all duration-500"
              style={{ width: `${pct}%` }}
            />
          </div>
        </div>
      </div>

      {/* Editorial Underline Filter & Minimal Search */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="flex flex-wrap gap-7 font-mono text-xs uppercase tracking-[0.16em]">
          {levels.map((l) => (
            <button
              key={l.id}
              onClick={() => setLevelFilter(l.id)}
              className={`pb-2 border-b-2 transition-colors ${
                levelFilter === l.id
                  ? 'border-[#C83E2B] dark:border-[#E8624A] text-[#12110F] dark:text-[#EDEAE2] font-semibold'
                  : 'border-transparent text-stone-500 hover:text-[#12110F] dark:hover:text-[#EDEAE2]'
              }`}
            >
              {l.label} <span className="opacity-60">({l.count})</span>
            </button>
          ))}
        </div>

        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Filter chapters..."
          className="px-0 py-2 bg-transparent border-b ink-rule text-sm font-mono w-full md:w-72 focus:outline-none focus:border-[#C83E2B]"
        />
      </div>

      {/* University Monograph Table of Contents (No repetitive rounded cards) */}
      <div className="divide-y divide-stone-300/50 dark:divide-stone-800 border-y ink-rule">
        {concepts.map((concept, idx) => {
          const isDone = progress.completedConcepts.includes(concept.slug);
          const isBookmarked = progress.bookmarkedConcepts.includes(concept.slug);
          const isFav = progress.favoriteConcepts.includes(concept.slug);

          return (
            <button
              key={concept.slug}
              onClick={() => onSelectConcept(concept.slug)}
              className="w-full text-left py-5 px-2 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-6 items-baseline group hover:bg-[#12110F]/[0.03] dark:hover:bg-[#EDEAE2]/[0.03] transition-colors"
            >
              <div className="md:col-span-1 flex items-center gap-2 font-mono text-xs text-stone-500">
                <span>{String(idx + 1).padStart(2, '0')}</span>
                {isDone && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />}
              </div>

              <div className="md:col-span-4 flex items-baseline gap-3">
                <h2 className="font-serif text-2xl sm:text-[1.75rem] leading-snug group-hover:vermilion-accent transition-colors">
                  {concept.title}
                </h2>
              </div>

              <div className="md:col-span-4 text-sm text-stone-600 dark:text-stone-400 leading-relaxed">
                {concept.tagline}
              </div>

              <div className="md:col-span-2 flex items-center gap-3 font-mono text-[11px] uppercase tracking-widest text-stone-500">
                <span>{concept.level}</span>
                <span>·</span>
                <span>{concept.readingMinutes}m</span>
              </div>

              <div className="md:col-span-1 flex items-center md:justify-end gap-2">
                {isBookmarked && <Bookmark className="w-3.5 h-3.5 vermilion-accent fill-current" />}
                {isFav && <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" />}
                <ArrowUpRight className="w-4 h-4 text-stone-400 group-hover:text-[#C83E2B] dark:group-hover:text-[#E8624A] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
              </div>
            </button>
          );
        })}
      </div>

      {concepts.length === 0 && (
        <div className="py-16 text-center font-mono text-xs uppercase tracking-widest text-stone-500">
          No chapters matched your query.
        </div>
      )}
    </div>
  );
};
