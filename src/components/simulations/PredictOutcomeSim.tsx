import React, { useState } from 'react';
import { Eye, CheckCircle2, ArrowRight, BookOpen } from 'lucide-react';
import { PREDICT_SCENARIOS } from '../../data/challenges';
import { useApp } from '../../context/AppContext';

interface PredictOutcomeSimProps {
  onNavigateConcept: (slug: string) => void;
}

export const PredictOutcomeSim: React.FC<PredictOutcomeSimProps> = ({ onNavigateConcept }) => {
  const { progress, recordPredictionAnswer } = useApp();
  const [idx, setIdx] = useState(0);

  const scenario = PREDICT_SCENARIOS[idx];
  const picked = progress.completedPredictions[scenario.id];
  const revealed = picked !== undefined;

  const totalAnswered = Object.keys(progress.completedPredictions).length;
  const totalCorrect = PREDICT_SCENARIOS.filter(
    (s) => progress.completedPredictions[s.id] === s.correctIndex
  ).length;

  return (
    <div className="space-y-6">
      <div className="studio-card rounded-2xl p-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs uppercase tracking-wider text-sky-500 font-semibold">
            <Eye className="w-4 h-4" /> Predict the Real-World Outcome
          </div>
          <h3 className="text-xl font-bold mt-1">{scenario.title}</h3>
          <span className="text-xs text-slate-500">{scenario.domain}</span>
        </div>
        <div className="px-4 py-2 rounded-xl bg-sky-500/15 border border-sky-500/30 font-mono text-sm font-bold text-sky-500">
          Accuracy: {totalCorrect}/{totalAnswered || 0} ({PREDICT_SCENARIOS.length} Cases)
        </div>
      </div>

      {/* Selector */}
      <div className="flex flex-wrap gap-2">
        {PREDICT_SCENARIOS.map((s, i) => {
          const done = progress.completedPredictions[s.id] !== undefined;
          return (
            <button
              key={s.id}
              onClick={() => setIdx(i)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition inline-flex items-center gap-1.5 ${
                idx === i
                  ? 'bg-sky-500 text-slate-950 border-sky-500 font-semibold'
                  : done
                  ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-500'
                  : 'studio-card hover:border-sky-500/40'
              }`}
            >
              {done && <CheckCircle2 className="w-3 h-3" />} Case {i + 1}
            </button>
          );
        })}
      </div>

      <div className="studio-card rounded-2xl p-6 md:p-8 space-y-6">
        <p className="text-base leading-relaxed text-slate-700 dark:text-slate-200">{scenario.setup}</p>

        <div className="space-y-3">
          {scenario.options.map((opt, oIdx) => {
            const isPicked = picked === oIdx;
            const isCorrect = oIdx === scenario.correctIndex;
            let cls =
              'border-slate-200 dark:border-slate-800 hover:border-sky-500/60 bg-white/50 dark:bg-obsidian-950/50';
            if (revealed) {
              if (isCorrect) cls = 'border-emerald-500 bg-emerald-500/15';
              else if (isPicked) cls = 'border-rose-500 bg-rose-500/15';
            }
            return (
              <button
                key={oIdx}
                onClick={() => recordPredictionAnswer(scenario.id, oIdx)}
                className={`w-full text-left p-4 rounded-xl border text-sm font-medium transition ${cls}`}
              >
                {opt}
              </button>
            );
          })}
        </div>

        {revealed && (
          <div className="p-6 rounded-2xl bg-slate-100/90 dark:bg-obsidian-950/80 border border-sky-500/30 space-y-4">
            <div className="text-sm font-bold text-emerald-500">
              {picked === scenario.correctIndex
                ? 'Spot-on prediction!'
                : 'Surprising outcome—that is the power of strategic incentives!'}
            </div>
            <div className="space-y-3 text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
              <p>
                <strong className="text-amber-500">What Actually Happened:</strong>{' '}
                {scenario.whatActuallyHappened}
              </p>
              <p>
                <strong className="text-sky-500">Underlying Game Theory Mechanism:</strong>{' '}
                {scenario.strategicMechanism}
              </p>
              <p>
                <strong className="text-emerald-500">Strategic Lesson:</strong> {scenario.lesson}
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
              <button
                onClick={() => onNavigateConcept(scenario.conceptSlug)}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-500 hover:underline"
              >
                <BookOpen className="w-4 h-4" /> Explore Underlying Concept
              </button>
              <button
                onClick={() => setIdx((idx + 1) % PREDICT_SCENARIOS.length)}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-sky-500 hover:bg-sky-400 text-slate-950 font-semibold text-xs transition"
              >
                Next Real-World Case <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
