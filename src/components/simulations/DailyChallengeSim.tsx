import React, { useState } from 'react';
import { Calendar, CheckCircle2, Flame, ArrowRight, BookOpen } from 'lucide-react';
import { DAILY_CHALLENGES } from '../../data/challenges';
import { useApp } from '../../context/AppContext';

interface DailyChallengeSimProps {
  onNavigateConcept: (slug: string) => void;
}

export const DailyChallengeSim: React.FC<DailyChallengeSimProps> = ({ onNavigateConcept }) => {
  const { progress, recordChallengeAnswer } = useApp();

  // Deterministic index based on today's date
  const todayIdx = Math.floor(Date.now() / (1000 * 60 * 60 * 24)) % DAILY_CHALLENGES.length;
  const [activeIdx, setActiveIdx] = useState<number>(todayIdx);

  const challenge = DAILY_CHALLENGES[activeIdx];
  const savedAnswer = progress.completedChallenges[challenge.id];
  const answered = savedAnswer !== undefined;
  const isCorrect = savedAnswer === challenge.optimalIndex;

  return (
    <div className="space-y-6">
      {/* Header & Streak */}
      <div className="studio-card rounded-2xl p-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs uppercase tracking-wider text-amber-500 font-semibold">
            <Calendar className="w-4 h-4" /> Daily Strategic Challenge
          </div>
          <h3 className="text-xl font-bold mt-1">
            {activeIdx === todayIdx ? 'Today’s Featured Dilemma' : `Challenge #${activeIdx + 1}`}:{' '}
            {challenge.title}
          </h3>
        </div>
        <div className="flex items-center gap-3">
          <div className="px-4 py-2 rounded-xl bg-amber-500/15 border border-amber-500/30 flex items-center gap-2">
            <Flame className="w-4 h-4 text-amber-500" />
            <span className="text-sm font-mono font-bold text-amber-500">
              {progress.dailyStreak} Day Streak
            </span>
          </div>
          <div className="text-xs text-slate-500 font-mono">
            {Object.keys(progress.completedChallenges).length}/{DAILY_CHALLENGES.length} Solved
          </div>
        </div>
      </div>

      {/* Challenge Selector Pills */}
      <div className="flex flex-wrap gap-2">
        {DAILY_CHALLENGES.map((c, idx) => {
          const solved = progress.completedChallenges[c.id] !== undefined;
          return (
            <button
              key={c.id}
              onClick={() => setActiveIdx(idx)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition inline-flex items-center gap-1.5 ${
                activeIdx === idx
                  ? 'bg-amber-500 text-slate-950 border-amber-500 font-semibold'
                  : solved
                  ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400'
                  : 'studio-card hover:border-amber-500/40'
              }`}
            >
              {solved && <CheckCircle2 className="w-3 h-3" />}#{idx + 1}
              {idx === todayIdx ? ' (Today)' : ''}
            </button>
          );
        })}
      </div>

      {/* Main Dilemma Card */}
      <div className="studio-card rounded-2xl p-6 md:p-8 space-y-6">
        <p className="text-base leading-relaxed text-slate-700 dark:text-slate-200">
          {challenge.scenario}
        </p>

        <div className="font-semibold text-lg text-amber-600 dark:text-amber-400">
          {challenge.question}
        </div>

        <div className="grid grid-cols-1 gap-3">
          {challenge.options.map((opt, idx) => {
            const isPicked = savedAnswer === idx;
            const isOptimal = idx === challenge.optimalIndex;
            let style =
              'border-slate-200 dark:border-slate-800 hover:border-amber-500/60 bg-white/50 dark:bg-obsidian-950/50';
            if (answered) {
              if (isOptimal) {
                style = 'border-emerald-500 bg-emerald-500/15 ring-1 ring-emerald-500/40';
              } else if (isPicked) {
                style = 'border-rose-500 bg-rose-500/15';
              }
            }

            return (
              <button
                key={idx}
                onClick={() => recordChallengeAnswer(challenge.id, idx)}
                className={`text-left p-4 rounded-xl border transition-all ${style}`}
              >
                <div className="font-semibold text-sm flex items-center justify-between gap-2">
                  <span>{opt.label}</span>
                  {answered && isOptimal && (
                    <span className="text-[11px] uppercase tracking-wider px-2 py-0.5 rounded-full bg-emerald-500 text-slate-950 font-bold">
                      Strategic Best
                    </span>
                  )}
                </div>
                <div className="text-xs text-slate-600 dark:text-slate-400 mt-1">
                  {opt.description}
                </div>
              </button>
            );
          })}
        </div>

        {/* Reveal Panel */}
        {answered && (
          <div className="p-6 rounded-2xl bg-slate-100/90 dark:bg-obsidian-950/80 border border-amber-500/30 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div
                className={`text-sm font-bold ${
                  isCorrect ? 'text-emerald-500' : 'text-amber-500'
                }`}
              >
                {isCorrect
                  ? 'Sharp strategic thinking! You identified the equilibrium move.'
                  : 'Interesting instinct—here is why Game Theory points to a different strategy:'}
              </div>
              <span className="text-xs font-mono px-2.5 py-1 rounded-full bg-amber-500/15 text-amber-500">
                Concept: {challenge.conceptName}
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs leading-relaxed">
              <div className="p-3.5 rounded-xl bg-white/70 dark:bg-obsidian-900/80 border border-slate-200 dark:border-slate-800">
                <div className="font-semibold text-amber-500 mb-1">Theoretical Explanation</div>
                {challenge.theoreticalExplanation}
              </div>
              <div className="p-3.5 rounded-xl bg-white/70 dark:bg-obsidian-900/80 border border-slate-200 dark:border-slate-800">
                <div className="font-semibold text-sky-500 mb-1">Possible Outcomes</div>
                {challenge.possibleOutcomes}
              </div>
              <div className="p-3.5 rounded-xl bg-white/70 dark:bg-obsidian-900/80 border border-slate-200 dark:border-slate-800">
                <div className="font-semibold text-emerald-500 mb-1">Strategic Reasoning</div>
                {challenge.strategicReasoning}
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
              <button
                onClick={() => onNavigateConcept(challenge.conceptSlug)}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-500 hover:underline"
              >
                <BookOpen className="w-4 h-4" /> Study {challenge.conceptName} in Full
              </button>
              <button
                onClick={() => setActiveIdx((activeIdx + 1) % DAILY_CHALLENGES.length)}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-semibold text-xs transition"
              >
                Next Challenge <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
