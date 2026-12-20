import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { ALL_CONCEPTS } from '../data/curriculum';

export type PageView =
  | 'home'
  | 'simulations'
  | 'curriculum'
  | 'concept'
  | 'cases'
  | 'glossary'
  | 'references'
  | 'bookmarks';

interface NavbarProps {
  currentPage: PageView;
  onNavigate: (page: PageView) => void;
  onOpenSearch: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ currentPage, onNavigate, onOpenSearch }) => {
  const { theme, toggleTheme, progress } = useApp();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems: { id: PageView; label: string }[] = [
    { id: 'simulations', label: 'Simulations' },
    { id: 'curriculum', label: 'Curriculum' },
    { id: 'cases', label: 'Cases' },
    { id: 'glossary', label: 'Glossary' },
    { id: 'references', label: 'References' },
  ];

  const completed = String(progress.completedConcepts.length).padStart(2, '0');
  const total = String(ALL_CONCEPTS.length).padStart(2, '0');

  return (
    <header className="sticky top-0 z-40 bg-[#F4F1EA]/95 dark:bg-[#0D0D0C]/95 backdrop-blur-md border-b ink-rule">
      <div className="full-bleed-container h-16 flex items-center justify-between gap-6">
        <button
          onClick={() => {
            onNavigate('home');
            setMobileOpen(false);
          }}
          className="flex items-baseline gap-3 group text-left"
        >
          <span className="font-serif text-2xl sm:text-[1.7rem] tracking-tight leading-none">
            Equilibrium
          </span>
          <span className="hidden sm:inline font-mono text-[10px] uppercase tracking-[0.26em] text-stone-500">
            No. 01 — Strategy
          </span>
        </button>

        <nav className="hidden lg:flex items-center gap-8" aria-label="Main navigation">
          {navItems.map((item) => {
            const active =
              currentPage === item.id || (item.id === 'curriculum' && currentPage === 'concept');
            return (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className={`relative py-1.5 text-xs font-mono uppercase tracking-[0.18em] transition-colors ${
                  active
                    ? 'text-[#12110F] dark:text-[#EDEAE2] font-semibold'
                    : 'text-stone-500 hover:text-[#12110F] dark:hover:text-[#EDEAE2]'
                }`}
              >
                {item.label}
                {active && (
                  <motion.span
                    layoutId="nav-ink-underline"
                    transition={{ type: 'spring', stiffness: 420, damping: 36 }}
                    className="absolute left-0 right-0 -bottom-[2px] h-[1.5px] bg-[#C83E2B] dark:bg-[#E8624A]"
                  />
                )}
              </button>
            );
          })}
        </nav>

        <div className="flex items-center gap-5 font-mono text-[11px] uppercase tracking-[0.16em]">
          <button
            onClick={onOpenSearch}
            className="text-stone-600 dark:text-stone-400 hover:text-[#C83E2B] dark:hover:text-[#E8624A] transition-colors"
            aria-label="Search platform"
          >
            Index <span className="hidden md:inline opacity-60">[⌘K]</span>
          </button>

          <button
            onClick={() => onNavigate('bookmarks')}
            className={`transition-colors ${
              currentPage === 'bookmarks'
                ? 'vermilion-accent font-semibold'
                : 'text-stone-600 dark:text-stone-400 hover:text-[#12110F] dark:hover:text-[#EDEAE2]'
            }`}
            title="Learning Progress & Saved Library"
          >
            {completed}/{total}
          </button>

          <button
            onClick={toggleTheme}
            className="text-stone-600 dark:text-stone-400 hover:text-[#12110F] dark:hover:text-[#EDEAE2] transition-colors border-l ink-rule pl-5"
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
          >
            {theme === 'dark' ? 'Paper' : 'Charcoal'}
          </button>

          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden p-1 text-stone-600 dark:text-stone-300"
            aria-label="Toggle mobile menu"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="lg:hidden border-t ink-rule px-6 py-6 space-y-4 bg-[#F4F1EA] dark:bg-[#0D0D0C]">
          {navItems.map((item, idx) => (
            <button
              key={item.id}
              onClick={() => {
                onNavigate(item.id);
                setMobileOpen(false);
              }}
              className={`w-full text-left py-2 border-b ink-rule flex items-baseline justify-between ${
                currentPage === item.id ? 'vermilion-accent' : ''
              }`}
            >
              <span className="font-serif text-2xl">{item.label}</span>
              <span className="font-mono text-xs text-stone-500">0{idx + 1}</span>
            </button>
          ))}
        </div>
      )}
    </header>
  );
};
