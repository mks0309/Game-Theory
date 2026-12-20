import React, { useState } from 'react';
import { ExternalLink, ArrowUpRight, Trash2 } from 'lucide-react';
import { GLOSSARY_TERMS } from '../data/glossary';
import { REFERENCES } from '../data/references';
import { ALL_CONCEPTS, getConceptBySlug } from '../data/curriculum';
import { useApp } from '../context/AppContext';

export const GlossaryPage: React.FC<{ onSelectConcept: (slug: string) => void }> = ({
  onSelectConcept,
}) => {
  const [search, setSearch] = useState('');
  const [cat, setCat] = useState<'all' | 'beginner' | 'intermediate' | 'advanced'>('all');

  const terms = GLOSSARY_TERMS.filter((t) => {
    const matchesCat = cat === 'all' || t.category === cat;
    const q = search.toLowerCase();
    const matchesQ =
      t.term.toLowerCase().includes(q) ||
      t.shortDef.toLowerCase().includes(q) ||
      t.formalDef.toLowerCase().includes(q);
    return matchesCat && matchesQ;
  }).sort((a, b) => a.term.localeCompare(b.term));

  // Group alphabetically like a true reference dictionary
  const grouped = terms.reduce<Record<string, typeof terms>>((acc, item) => {
    const letter = item.term[0].toUpperCase();
    if (!acc[letter]) acc[letter] = [];
    acc[letter].push(item);
    return acc;
  }, {});

  return (
    <div className="full-bleed-container py-12 lg:py-16 space-y-12 min-h-[calc(100vh-4rem)]">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b ink-rule">
        <div className="space-y-3 max-w-2xl">
          <div className="font-mono text-[11px] uppercase tracking-[0.28em] vermilion-accent">
            Reference Lexicon — {GLOSSARY_TERMS.length} Entries
          </div>
          <h1 className="font-serif text-5xl sm:text-6xl xl:text-7xl leading-[0.96]">
            Glossary of Strategy.
          </h1>
          <p className="text-sm sm:text-base text-stone-600 dark:text-stone-400">
            Plain-language intuition paired with formal definitions and concrete illustrations.
          </p>
        </div>

        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search lexicon..."
          className="px-0 py-2 bg-transparent border-b ink-rule text-sm font-mono w-full sm:w-80 focus:outline-none focus:border-[#C83E2B]"
        />
      </div>

      <div className="flex flex-wrap gap-6 font-mono text-xs uppercase tracking-[0.18em]">
        {(['all', 'beginner', 'intermediate', 'advanced'] as const).map((c) => (
          <button
            key={c}
            onClick={() => setCat(c)}
            className={`pb-2 border-b-2 transition-colors ${
              cat === c
                ? 'border-[#C83E2B] dark:border-[#E8624A] text-[#12110F] dark:text-[#EDEAE2] font-semibold'
                : 'border-transparent text-stone-500 hover:text-[#12110F] dark:hover:text-[#EDEAE2]'
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      {/* Dictionary Layout: Sticky Giant Letter (2 cols) + Hanging Entries (10 cols) */}
      <div className="divide-y divide-stone-300/50 dark:divide-stone-800 border-t ink-rule">
        {Object.entries(grouped).map(([letter, list]) => (
          <div key={letter} className="py-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-2 lg:sticky lg:top-24">
              <span className="font-serif text-6xl sm:text-7xl italic vermilion-accent leading-none">
                {letter}
              </span>
            </div>
            <div className="lg:col-span-10 divide-y divide-stone-300/40 dark:divide-stone-800/80">
              {list.map((t) => (
                <div key={t.id} className="py-6 first:pt-0 grid grid-cols-1 md:grid-cols-12 gap-6 items-baseline">
                  <div className="md:col-span-4 space-y-1">
                    <h2 className="font-serif text-2xl sm:text-3xl">{t.term}</h2>
                    <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-stone-500">
                      {t.category}
                    </div>
                  </div>
                  <div className="md:col-span-8 space-y-3">
                    <p className="text-base leading-relaxed">{t.shortDef}</p>
                    <p className="font-mono text-xs text-stone-500 leading-relaxed border-l ink-rule pl-4">
                      {t.formalDef}
                    </p>
                    <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                      <p className="text-xs text-stone-600 dark:text-stone-400">
                        <strong className="font-mono uppercase tracking-wider text-[10px] vermilion-accent mr-2">
                          Example:
                        </strong>
                        {t.example}
                      </p>
                      {t.conceptSlug && (
                        <button
                          onClick={() => onSelectConcept(t.conceptSlug!)}
                          className="inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-wider vermilion-accent hover:underline shrink-0"
                        >
                          Chapter <ArrowUpRight className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export const ReferencesPage: React.FC = () => {
  const [cat, setCat] = useState<string>('All');
  const categories = ['All', 'Nobel Prize', 'University Course', 'Encyclopedia', 'Seminal Paper', 'Book'];

  const list = cat === 'All' ? REFERENCES : REFERENCES.filter((r) => r.category === cat);

  return (
    <div className="full-bleed-container py-12 lg:py-16 space-y-12 min-h-[calc(100vh-4rem)]">
      <div className="space-y-3 pb-8 border-b ink-rule max-w-3xl">
        <div className="font-mono text-[11px] uppercase tracking-[0.28em] vermilion-accent">
          Academic Bibliography & Primary Attribution
        </div>
        <h1 className="font-serif text-5xl sm:text-6xl xl:text-7xl leading-[0.96]">
          References & Further Reading.
        </h1>
        <p className="text-sm sm:text-base text-stone-600 dark:text-stone-400 leading-relaxed">
          Every conceptual framework on this platform is grounded in official Nobel Prize scientific backgrounds, Open
          Yale Courses, MIT OpenCourseWare, the Stanford Encyclopedia of Philosophy, and foundational peer-reviewed
          literature.
        </p>
      </div>

      <div className="flex flex-wrap gap-6 font-mono text-xs uppercase tracking-[0.16em]">
        {categories.map((c) => (
          <button
            key={c}
            onClick={() => setCat(c)}
            className={`pb-2 border-b-2 transition-colors ${
              cat === c
                ? 'border-[#C83E2B] dark:border-[#E8624A] text-[#12110F] dark:text-[#EDEAE2] font-semibold'
                : 'border-transparent text-stone-500 hover:text-[#12110F] dark:hover:text-[#EDEAE2]'
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      {/* Publication-Style Hanging Bibliography (Zero Cards) */}
      <ol className="divide-y divide-stone-300/50 dark:divide-stone-800 border-y ink-rule">
        {list.map((ref, idx) => (
          <li key={ref.id} className="py-7">
            <a
              href={ref.url}
              target="_blank"
              rel="noopener noreferrer"
              className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8 items-baseline group"
            >
              <div className="lg:col-span-1 font-mono text-xs text-stone-500">
                [{String(idx + 1).padStart(2, '0')}]
              </div>
              <div className="lg:col-span-2 font-mono text-[11px] uppercase tracking-widest text-stone-500">
                <div className="vermilion-accent">{ref.category}</div>
                <div className="mt-1">{ref.year}</div>
              </div>
              <div className="lg:col-span-8 space-y-2">
                <h2 className="font-serif text-2xl sm:text-3xl leading-snug group-hover:vermilion-accent transition-colors">
                  {ref.title}
                </h2>
                <div className="text-xs font-mono text-stone-500">
                  {ref.authors} — <em className="font-serif text-sm not-italic">{ref.publication}</em>
                </div>
                <p className="text-sm text-stone-600 dark:text-stone-400 leading-relaxed max-w-3xl">
                  {ref.summary}
                </p>
              </div>
              <div className="lg:col-span-1 flex lg:justify-end">
                <ExternalLink className="w-4 h-4 text-stone-400 group-hover:text-[#C83E2B] dark:group-hover:text-[#E8624A] transition-colors" />
              </div>
            </a>
          </li>
        ))}
      </ol>
    </div>
  );
};

export const BookmarksProgressPage: React.FC<{ onSelectConcept: (slug: string) => void }> = ({
  onSelectConcept,
}) => {
  const { progress, resetProgress } = useApp();

  const bookmarked = progress.bookmarkedConcepts
    .map((s) => getConceptBySlug(s))
    .filter((c): c is NonNullable<typeof c> => Boolean(c));
  const favorites = progress.favoriteConcepts
    .map((s) => getConceptBySlug(s))
    .filter((c): c is NonNullable<typeof c> => Boolean(c));

  const pct = Math.round((progress.completedConcepts.length / ALL_CONCEPTS.length) * 100);
  const quizzesPassed = Object.values(progress.quizScores).filter(Boolean).length;

  return (
    <div className="full-bleed-container py-12 lg:py-16 space-y-12 min-h-[calc(100vh-4rem)]">
      <div className="flex flex-wrap items-end justify-between gap-4 pb-8 border-b ink-rule">
        <div className="space-y-2">
          <div className="font-mono text-[11px] uppercase tracking-[0.28em] vermilion-accent">
            Local Study Ledger
          </div>
          <h1 className="font-serif text-5xl sm:text-6xl leading-[0.96]">Progress & Saved Library.</h1>
        </div>
        <button
          onClick={() => {
            if (window.confirm('Reset all local progress, bookmarks, and saved custom games?')) {
              resetProgress();
            }
          }}
          className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-rose-600 dark:text-rose-400 hover:underline"
        >
          <Trash2 className="w-3.5 h-3.5" /> Reset Local Data
        </button>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 border-y ink-rule divide-y lg:divide-y-0 lg:divide-x divide-stone-300/50 dark:divide-stone-800">
        <div className="py-8 lg:pr-8">
          <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-stone-500">Chapters Read</div>
          <div className="font-serif text-5xl mt-2">
            {progress.completedConcepts.length}
            <span className="text-2xl text-stone-500">/{ALL_CONCEPTS.length}</span>
          </div>
          <div className="font-mono text-xs vermilion-accent mt-1">{pct}% Complete</div>
        </div>
        <div className="py-8 lg:px-8">
          <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-stone-500">Quizzes Passed</div>
          <div className="font-serif text-5xl mt-2">{quizzesPassed}</div>
        </div>
        <div className="py-8 lg:px-8">
          <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-stone-500">Bookmarked</div>
          <div className="font-serif text-5xl mt-2">{bookmarked.length}</div>
        </div>
        <div className="py-8 lg:pl-8">
          <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-stone-500">Daily Streak</div>
          <div className="font-serif text-5xl mt-2">{progress.dailyStreak}</div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        <div className="space-y-4">
          <h2 className="font-serif text-3xl pb-3 border-b ink-rule">Bookmarked Chapters</h2>
          {bookmarked.length === 0 ? (
            <p className="text-sm text-stone-500">Bookmark any concept from its chapter page to keep it here.</p>
          ) : (
            <div className="divide-y divide-stone-300/40 dark:divide-stone-800">
              {bookmarked.map((c) => (
                <button
                  key={c.slug}
                  onClick={() => onSelectConcept(c.slug)}
                  className="w-full text-left py-4 flex items-center justify-between group"
                >
                  <span className="font-serif text-2xl group-hover:vermilion-accent transition-colors">{c.title}</span>
                  <ArrowUpRight className="w-4 h-4 text-stone-400 group-hover:vermilion-accent" />
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="space-y-4">
          <h2 className="font-serif text-3xl pb-3 border-b ink-rule">Favorite Chapters</h2>
          {favorites.length === 0 ? (
            <p className="text-sm text-stone-500">Mark your favorite concepts to build a personal reference list.</p>
          ) : (
            <div className="divide-y divide-stone-300/40 dark:divide-stone-800">
              {favorites.map((c) => (
                <button
                  key={c.slug}
                  onClick={() => onSelectConcept(c.slug)}
                  className="w-full text-left py-4 flex items-center justify-between group"
                >
                  <span className="font-serif text-2xl group-hover:vermilion-accent transition-colors">{c.title}</span>
                  <ArrowUpRight className="w-4 h-4 text-stone-400 group-hover:vermilion-accent" />
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
