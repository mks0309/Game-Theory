import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { HeroCanvas3D } from '../components/HeroCanvas3D';
import { StrategicVisuals } from '../components/art/StrategicVisuals';
import { useApp } from '../context/AppContext';
import { CONCEPTS_BY_LEVEL } from '../data/curriculum';
import { REAL_WORLD_CASES } from '../data/realWorldCases';
import { LevelId, SimulatorId } from '../types';

gsap.registerPlugin(ScrollTrigger);

interface HomePageProps {
  onOpenSimulator: (simId: SimulatorId) => void;
  onOpenConcept: (slug: string) => void;
  onOpenCurriculum: (level?: LevelId) => void;
  onOpenCases: (caseId?: string) => void;
}

const BIG_QUESTIONS = [
  {
    num: '01',
    q: 'Why do rational individuals make choices that leave everyone worse off?',
    slug: 'prisoners-dilemma',
    tag: 'Prisoner’s Dilemma',
  },
  {
    num: '02',
    q: 'Why do competing airlines and brands get trapped in destructive price wars?',
    slug: 'repeated-games',
    tag: 'Oligopoly & Repeated Games',
  },
  {
    num: '03',
    q: 'Why do nations enter costly arms races that neither side actually wants?',
    slug: 'chicken-game',
    tag: 'Security Dilemma',
  },
  {
    num: '04',
    q: 'Why is trust mathematically rewarded in repeated human interactions?',
    slug: 'tit-for-tat',
    tag: 'Tit-for-Tat',
  },
  {
    num: '05',
    q: 'Why do people routinely reject free money when an offer feels unfair?',
    slug: 'ultimatum-game',
    tag: 'Behavioral Economics',
  },
  {
    num: '06',
    q: 'Why must elite cricket bowlers and penalty kickers stay unpredictable?',
    slug: 'mixed-strategies',
    tag: 'Mixed Strategies',
  },
];

const SIMULATOR_INDEX: {
  num: string;
  id: SimulatorId;
  title: string;
  domain: string;
  summary: string;
}[] = [
  {
    num: '01',
    id: 'prisoners-dilemma',
    title: 'Prisoner’s Dilemma Arena',
    domain: 'Repeated Cooperation',
    summary: 'Play 5–20 rounds against six distinct strategic personalities and profile your own behavioral instinct.',
  },
  {
    num: '02',
    id: 'cricket-strategy',
    title: 'Cricket Death-Overs Stadium',
    domain: 'Sports & Mixed Strategy',
    summary: 'Command attacking or defensive fields on a live stadium radar and optimize expected runs against wickets.',
  },
  {
    num: '03',
    id: 'strategy-lab',
    title: 'Classic Strategy Laboratory',
    domain: '7 Canonical Games',
    summary: 'Chicken, Stag Hunt, Battle of the Sexes, Matching Pennies, Coordination, Ultimatum & Public Goods.',
  },
  {
    num: '04',
    id: 'business-strategy',
    title: 'Duopoly Pricing War',
    domain: 'Industrial Economics',
    summary: 'Configure quarterly profit matrices and watch market share collide with retaliatory discounting.',
  },
  {
    num: '05',
    id: 'international-relations',
    title: 'Geopolitics & Treaties',
    domain: 'Simplified IR Models',
    summary: 'Test how verification and long-term interdependence transform arms races, tariffs, and climate accords.',
  },
  {
    num: '06',
    id: 'build-your-own',
    title: 'Build Your Own Game',
    domain: 'Live Nash Solver',
    summary: 'Author any 2×2 or 3×3 payoff matrix and compute dominant strategies, pure and mixed equilibria live.',
  },
  {
    num: '07',
    id: 'daily-challenge',
    title: 'Daily Strategic Dilemma',
    domain: 'Applied Reasoning',
    summary: 'Make your call on curated everyday dilemmas before revealing the formal equilibrium mechanism.',
  },
  {
    num: '08',
    id: 'predict-outcome',
    title: 'Predict the Outcome',
    domain: 'Historical Evidence',
    summary: 'Test your intuition against documented historical crises and landmark behavioral experiments.',
  },
];

export const HomePage: React.FC<HomePageProps> = ({
  onOpenSimulator,
  onOpenConcept,
  onOpenCurriculum,
  onOpenCases,
}) => {
  const { theme, progress } = useApp();
  const pageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !pageRef.current) return;

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.editorial-reveal').forEach((el) => {
        gsap.fromTo(
          el,
          { y: 28, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.9,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 86%',
              once: true,
            },
          }
        );
      });
    }, pageRef);

    return () => ctx.revert();
  }, []);

  const featuredCases = REAL_WORLD_CASES.filter((c) => c.featured).slice(0, 4);
  const leadCase = featuredCases[0];
  const secondaryCases = featuredCases.slice(1, 4);

  const levelTracks: {
    id: LevelId;
    roman: string;
    title: string;
    subtitle: string;
    sampleTopics: string[];
  }[] = [
    {
      id: 'beginner',
      roman: 'Act I',
      title: 'Foundations of Strategy',
      subtitle: 'Zero prerequisites. Build intuitive mastery over payoff matrices, dominance, and equilibrium.',
      sampleTopics: ['Prisoner’s Dilemma', 'Nash Equilibrium', 'Chicken Game', 'Stag Hunt'],
    },
    {
      id: 'intermediate',
      roman: 'Act II',
      title: 'Dynamics, Trust & Timing',
      subtitle: 'Repeated interactions, randomization, backward induction, and information asymmetry.',
      sampleTopics: ['Tit-for-Tat', 'Mixed Strategies', 'Signaling', 'Ultimatum Game'],
    },
    {
      id: 'advanced',
      roman: 'Act III',
      title: 'Frontier & Mechanism Design',
      subtitle: 'Nobel-winning Bayesian games, evolutionary stability, auction design, and coalitions.',
      sampleTopics: ['Mechanism Design', 'Auction Theory', 'Evolutionary ESS', 'Shapley Value'],
    },
  ];

  return (
    <div ref={pageRef} className="w-full overflow-x-hidden">
      {/* =====================================================================
          ACT I — 100VH CINEMATIC EDITORIAL OPENING
      ====================================================================== */}
      <section className="relative min-h-[calc(100vh-4rem)] w-full flex flex-col justify-between overflow-hidden paper-grain">
        <HeroCanvas3D theme={theme} />

        {/* Quiet Top Architectural Metadata Line */}
        <div className="relative z-10 full-bleed-container pt-8 flex items-center justify-between font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.26em] text-stone-500">
          <span>EQUILIBRIUM — AN INTERACTIVE MONOGRAPH</span>
          <span className="hidden sm:inline">43 CONCEPTS • 08 LABORATORIES • 20 DOSSIERS</span>
        </div>

        {/* Center Monumental Masked Kinetic Typography */}
        <div className="relative z-10 full-bleed-container my-auto py-16">
          <div className="max-w-5xl space-y-8">
            <h1 className="font-serif text-[3.5rem] sm:text-[5.5rem] lg:text-[7.2rem] xl:text-[8.4rem] leading-[0.92] tracking-[-0.02em] font-normal">
              <span className="block overflow-hidden">
                <motion.span
                  className="block"
                  initial={{ y: '105%' }}
                  animate={{ y: '0%' }}
                  transition={{ duration: 0.95, ease: [0.16, 1, 0.3, 1] }}
                >
                  EVERY DECISION
                </motion.span>
              </span>
              <span className="block overflow-hidden">
                <motion.span
                  className="block"
                  initial={{ y: '105%' }}
                  animate={{ y: '0%' }}
                  transition={{ duration: 0.95, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
                >
                  IS A <em className="italic vermilion-accent font-normal">GAME.</em>
                </motion.span>
              </span>
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.34, ease: [0.16, 1, 0.3, 1] }}
              className="text-lg sm:text-2xl text-stone-600 dark:text-stone-300/90 max-w-xl leading-relaxed font-light"
            >
              Understand the hidden logic behind human behaviour.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.48, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-wrap items-center gap-8 pt-2 font-mono text-xs uppercase tracking-[0.2em]"
            >
              <button
                onClick={() => onOpenSimulator('prisoners-dilemma')}
                className="group inline-flex items-center gap-3 pb-2 border-b-2 border-[#C83E2B] dark:border-[#E8624A] text-[#12110F] dark:text-[#EDEAE2] font-semibold hover:vermilion-accent transition-colors"
              >
                Enter the Arena
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform duration-300" />
              </button>

              <button
                onClick={() => onOpenCurriculum('beginner')}
                className="group inline-flex items-center gap-2 pb-2 border-b border-stone-400/50 text-stone-600 dark:text-stone-400 hover:text-[#12110F] dark:hover:text-[#EDEAE2] hover:border-current transition-colors"
              >
                Begin Reading
                <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-300" />
              </button>
            </motion.div>
          </div>
        </div>

        {/* Quiet Bottom Hairline Index */}
        <div className="relative z-10 w-full border-t ink-rule">
          <div className="full-bleed-container py-4 flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.22em] text-stone-500">
            <span>PLAYER I (VERMILION) ⇄ PLAYER II (COBALT) — MOVE CURSOR TO PERTURB EQUILIBRIUM</span>
            <a
              href="#visual-exhibits"
              className="hidden sm:inline-flex items-center gap-2 vermilion-accent hover:underline"
            >
              Interactive Exhibits ↓
            </a>
          </div>
        </div>
      </section>

      {/* =====================================================================
          ACT II — FOUR LIVING VISUAL EXHIBITS (MOTION AS THEORY)
      ====================================================================== */}
      <StrategicVisuals onOpenConcept={onOpenConcept} onOpenSimulator={onOpenSimulator} />

      {/* =====================================================================
          ACT III — THE SIX INQUIRIES (TYPOGRAPHIC EDITORIAL LIST)
      ====================================================================== */}
      <section className="full-bleed-container py-24 lg:py-32 editorial-reveal">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-4 lg:sticky lg:top-28 space-y-4">
            <div className="font-mono text-[11px] uppercase tracking-[0.28em] vermilion-accent">
              Inquiry Index
            </div>
            <h2 className="font-serif text-4xl sm:text-5xl xl:text-[3.5rem] leading-[1.02]">
              Why Rational People Create Irrational Worlds.
            </h2>
            <p className="text-sm text-stone-600 dark:text-stone-400 leading-relaxed max-w-sm">
              Every puzzle below looks paradoxical on the surface—and becomes transparent once you see the payoff
              structure underneath.
            </p>
          </div>

          <div className="lg:col-span-8 divide-y divide-stone-300/50 dark:divide-stone-800 border-y ink-rule">
            {BIG_QUESTIONS.map((item) => (
              <button
                key={item.num}
                onClick={() => onOpenConcept(item.slug)}
                className="w-full text-left py-7 flex items-baseline justify-between gap-6 group hover:pl-4 transition-all duration-300"
              >
                <div className="flex items-baseline gap-6 sm:gap-10">
                  <span className="font-serif italic text-2xl sm:text-3xl vermilion-accent shrink-0">
                    {item.num}
                  </span>
                  <div className="space-y-1.5">
                    <div className="font-serif text-2xl sm:text-3xl leading-snug group-hover:vermilion-accent transition-colors">
                      {item.q}
                    </div>
                    <span className="inline-block font-mono text-[10px] uppercase tracking-[0.22em] text-stone-500">
                      {item.tag}
                    </span>
                  </div>
                </div>
                <ArrowUpRight className="w-5 h-5 shrink-0 text-stone-400 group-hover:text-[#C83E2B] dark:group-hover:text-[#E8624A] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          ACT IV — THE SIMULATION CHAMBERS (FULL-WIDTH ARCHITECTURAL INDEX)
      ====================================================================== */}
      <section className="w-full border-y ink-rule bg-[#ECE7DC]/60 dark:bg-[#121210] py-24 lg:py-32 editorial-reveal">
        <div className="full-bleed-container space-y-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-3">
              <div className="font-mono text-[11px] uppercase tracking-[0.28em] vermilion-accent">
                Interactive Laboratories — 08 Chambers
              </div>
              <h2 className="font-serif text-4xl sm:text-6xl leading-[0.98]">
                Play the Equilibrium Yourself.
              </h2>
            </div>
            <button
              onClick={() => onOpenSimulator('prisoners-dilemma')}
              className="font-mono text-xs uppercase tracking-[0.2em] inline-flex items-center gap-2 pb-1 border-b border-current hover:vermilion-accent transition-colors"
            >
              Open Full Studio <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>

          <div className="divide-y divide-stone-400/30 dark:divide-stone-800 border-y ink-rule">
            {SIMULATOR_INDEX.map((sim) => (
              <button
                key={sim.id}
                onClick={() => onOpenSimulator(sim.id)}
                className="w-full text-left py-6 grid grid-cols-1 md:grid-cols-12 gap-4 items-baseline group hover:bg-[#12110F]/[0.03] dark:hover:bg-[#EDEAE2]/[0.03] px-3 transition-colors"
              >
                <span className="md:col-span-1 font-mono text-xs text-stone-500">{sim.num}</span>
                <span className="md:col-span-4 font-serif text-2xl sm:text-3xl group-hover:vermilion-accent transition-colors">
                  {sim.title}
                </span>
                <span className="md:col-span-2 font-mono text-[11px] uppercase tracking-widest text-stone-500">
                  {sim.domain}
                </span>
                <span className="md:col-span-4 text-sm text-stone-600 dark:text-stone-400 leading-relaxed">
                  {sim.summary}
                </span>
                <span className="md:col-span-1 flex md:justify-end">
                  <ArrowRight className="w-4 h-4 text-stone-400 group-hover:text-[#C83E2B] dark:group-hover:text-[#E8624A] group-hover:translate-x-1 transition-all" />
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          ACT V — THREE ACTS OF MASTERY (ASYMMETRIC EDITORIAL PROGRESSION)
      ====================================================================== */}
      <section className="full-bleed-container py-24 lg:py-32 space-y-14 editorial-reveal">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3">
            <div className="font-mono text-[11px] uppercase tracking-[0.28em] vermilion-accent">
              Progressive Syllabus — 43 Monographs
            </div>
            <h2 className="font-serif text-4xl sm:text-6xl leading-[0.98]">
              From First Intuition to Nobel Frontier.
            </h2>
          </div>
          <button
            onClick={() => onOpenCurriculum()}
            className="font-mono text-xs uppercase tracking-[0.2em] inline-flex items-center gap-2 pb-1 border-b border-current hover:vermilion-accent transition-colors"
          >
            View Complete Syllabus <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 border-y ink-rule divide-y lg:divide-y-0 lg:divide-x divide-stone-300/50 dark:divide-stone-800">
          {levelTracks.map((lvl) => {
            const list = CONCEPTS_BY_LEVEL[lvl.id];
            const done = list.filter((c) => progress.completedConcepts.includes(c.slug)).length;
            const pct = Math.round((done / list.length) * 100);
            return (
              <div
                key={lvl.id}
                onClick={() => onOpenCurriculum(lvl.id)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => e.key === 'Enter' && onOpenCurriculum(lvl.id)}
                className="py-10 lg:px-10 first:lg:pl-0 last:lg:pr-0 cursor-pointer group flex flex-col justify-between gap-10"
              >
                <div className="space-y-5">
                  <div className="flex items-baseline justify-between font-mono text-xs uppercase tracking-widest">
                    <span className="vermilion-accent font-semibold">{lvl.roman}</span>
                    <span className="text-stone-500">{list.length} Lessons</span>
                  </div>
                  <h3 className="font-serif text-3xl sm:text-4xl group-hover:vermilion-accent transition-colors">
                    {lvl.title}
                  </h3>
                  <p className="text-sm text-stone-600 dark:text-stone-400 leading-relaxed">{lvl.subtitle}</p>
                  <div className="font-mono text-[11px] text-stone-500 leading-loose">
                    {lvl.sampleTopics.join('  ·  ')}
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between font-mono text-[11px] uppercase tracking-wider text-stone-500">
                    <span>Mastery</span>
                    <span>
                      {done}/{list.length} ({pct}%)
                    </span>
                  </div>
                  <div className="h-[2px] bg-stone-300/60 dark:bg-stone-800 overflow-hidden">
                    <div
                      className="h-full bg-[#C83E2B] dark:bg-[#E8624A] transition-all duration-500"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* =====================================================================
          ACT VI — REAL-WORLD BROADSHEET DOSSIERS (MAGAZINE FEATURE SPREAD)
      ====================================================================== */}
      <section className="w-full border-t ink-rule py-24 lg:py-32 editorial-reveal">
        <div className="full-bleed-container space-y-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-3">
              <div className="font-mono text-[11px] uppercase tracking-[0.28em] vermilion-accent">
                Empirical & Historical Dossiers
              </div>
              <h2 className="font-serif text-4xl sm:text-6xl leading-[0.98]">
                Strategy in the Real World.
              </h2>
            </div>
            <button
              onClick={() => onOpenCases()}
              className="font-mono text-xs uppercase tracking-[0.2em] inline-flex items-center gap-2 pb-1 border-b border-current hover:vermilion-accent transition-colors"
            >
              Read All 20 Dossiers <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>

          {/* Broadsheet Split: 1 Monumental Lead Feature (7 cols) + 3 Stacked Dispatch Rows (5 cols) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 border-y ink-rule divide-y lg:divide-y-0 lg:divide-x divide-stone-300/50 dark:divide-stone-800">
            {leadCase && (
              <button
                onClick={() => onOpenCases(leadCase.id)}
                className="lg:col-span-7 text-left py-10 lg:pr-12 group flex flex-col justify-between gap-10"
              >
                <div className="space-y-5">
                  <div className="flex items-center gap-4 font-mono text-[11px] uppercase tracking-[0.2em] text-stone-500">
                    <span className="vermilion-accent font-semibold">Lead Dossier</span>
                    <span>/</span>
                    <span>{leadCase.category}</span>
                    <span>/</span>
                    <span>{leadCase.yearOrEra}</span>
                  </div>
                  <h3 className="font-serif text-4xl sm:text-5xl xl:text-6xl leading-[1.02] group-hover:vermilion-accent transition-colors">
                    {leadCase.title}
                  </h3>
                  <p className="text-base sm:text-lg text-stone-600 dark:text-stone-300 leading-relaxed max-w-2xl">
                    {leadCase.subtitle}
                  </p>
                  <p className="text-sm text-stone-500 leading-relaxed max-w-2xl line-clamp-3">
                    {leadCase.whatHappened}
                  </p>
                </div>
                <div className="flex items-center justify-between pt-6 border-t ink-rule font-mono text-xs uppercase tracking-widest">
                  <span className="text-stone-500">{leadCase.evidenceType}</span>
                  <span className="inline-flex items-center gap-2 vermilion-accent">
                    Open Full 8-Part Analysis <ArrowUpRight className="w-4 h-4" />
                  </span>
                </div>
              </button>
            )}

            <div className="lg:col-span-5 lg:pl-12 divide-y divide-stone-300/50 dark:divide-stone-800">
              {secondaryCases.map((cs) => (
                <button
                  key={cs.id}
                  onClick={() => onOpenCases(cs.id)}
                  className="w-full text-left py-8 group space-y-2.5"
                >
                  <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-stone-500">
                    <span className="vermilion-accent">{cs.category}</span>
                    <span>{cs.yearOrEra}</span>
                  </div>
                  <h4 className="font-serif text-2xl sm:text-3xl leading-snug group-hover:vermilion-accent transition-colors">
                    {cs.title}
                  </h4>
                  <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-400 leading-relaxed">
                    {cs.subtitle}
                  </p>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
