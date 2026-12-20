import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { AppProvider } from './context/AppContext';
import { Navbar, PageView } from './components/Navbar';
import { SearchModal } from './components/SearchModal';
import { HomePage } from './pages/HomePage';
import { SimulationsHubPage } from './pages/SimulationsHubPage';
import { CurriculumPage } from './pages/CurriculumPage';
import { ConceptDetailPage } from './pages/ConceptDetailPage';
import { CasesPage } from './pages/CasesPage';
import {
  GlossaryPage,
  ReferencesPage,
  BookmarksProgressPage,
} from './pages/GlossaryAndReferencesPages';
import { LevelId, SimulatorId } from './types';

function AppShell() {
  const [page, setPage] = useState<PageView>('home');
  const [activeSim, setActiveSim] = useState<SimulatorId>('prisoners-dilemma');
  const [activeConceptSlug, setActiveConceptSlug] = useState<string>('prisoners-dilemma');
  const [curriculumLevel, setCurriculumLevel] = useState<LevelId | 'all'>('all');
  const [activeCaseId, setActiveCaseId] = useState<string | undefined>(undefined);
  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const navigate = (next: PageView) => {
    setPage(next);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openSimulator = (simId: SimulatorId) => {
    setActiveSim(simId);
    navigate('simulations');
  };

  const openConcept = (slug: string) => {
    setActiveConceptSlug(slug);
    navigate('concept');
  };

  const openCurriculum = (level?: LevelId) => {
    setCurriculumLevel(level || 'all');
    navigate('curriculum');
  };

  const openCases = (caseId?: string) => {
    setActiveCaseId(caseId);
    navigate('cases');
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F4F1EA] text-[#12110F] dark:bg-[#0D0D0C] dark:text-[#EDEAE2] transition-colors duration-300">
      <Navbar
        currentPage={page}
        onNavigate={navigate}
        onOpenSearch={() => setSearchOpen(true)}
      />

      <main className="flex-1 w-full">
        <AnimatePresence mode="wait">
          <motion.div
            key={`${page}-${activeConceptSlug}`}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.34, ease: [0.16, 1, 0.3, 1] }}
          >
            {page === 'home' && (
              <HomePage
                onOpenSimulator={openSimulator}
                onOpenConcept={openConcept}
                onOpenCurriculum={openCurriculum}
                onOpenCases={openCases}
              />
            )}

            {page === 'simulations' && (
              <SimulationsHubPage
                activeSim={activeSim}
                onChangeSim={(sim) => setActiveSim(sim)}
                onNavigateConcept={openConcept}
              />
            )}

            {page === 'curriculum' && (
              <CurriculumPage
                initialLevel={curriculumLevel}
                onSelectConcept={openConcept}
              />
            )}

            {page === 'concept' && (
              <ConceptDetailPage
                slug={activeConceptSlug}
                onBack={() => navigate('curriculum')}
                onSelectConcept={openConcept}
                onLaunchSimulator={openSimulator}
              />
            )}

            {page === 'cases' && (
              <CasesPage initialCaseId={activeCaseId} onSelectConcept={openConcept} />
            )}

            {page === 'glossary' && <GlossaryPage onSelectConcept={openConcept} />}

            {page === 'references' && <ReferencesPage />}

            {page === 'bookmarks' && <BookmarksProgressPage onSelectConcept={openConcept} />}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Editorial Colophon Footer */}
      <footer className="border-t ink-rule py-12 mt-8">
        <div className="full-bleed-container flex flex-col sm:flex-row items-baseline justify-between gap-6">
          <div className="flex flex-col sm:flex-row sm:items-baseline gap-3">
            <strong className="font-serif text-2xl font-normal">Equilibrium</strong>
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-stone-500">
              Every Decision Is a Game. Understand the Rules.
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-6 font-mono uppercase tracking-[0.18em] text-[11px] text-stone-500">
            <button onClick={() => navigate('simulations')} className="hover:vermilion-accent transition-colors">
              Simulations
            </button>
            <button onClick={() => navigate('curriculum')} className="hover:vermilion-accent transition-colors">
              Curriculum
            </button>
            <button onClick={() => navigate('cases')} className="hover:vermilion-accent transition-colors">
              Cases
            </button>
            <button onClick={() => navigate('glossary')} className="hover:vermilion-accent transition-colors">
              Glossary
            </button>
            <button onClick={() => navigate('references')} className="hover:vermilion-accent transition-colors">
              References
            </button>
          </div>
        </div>
      </footer>

      <SearchModal
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        onSelectConcept={openConcept}
        onSelectCase={(id) => openCases(id)}
        onSelectSimulator={openSimulator}
        onOpenGlossary={() => navigate('glossary')}
      />
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppShell />
    </AppProvider>
  );
}
