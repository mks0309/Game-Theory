import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { SimulatorId } from '../../types';

interface StrategicVisualsProps {
  onOpenConcept: (slug: string) => void;
  onOpenSimulator: (simId: SimulatorId) => void;
}

type ExhibitId = 'equilibrium' | 'tension' | 'tree' | 'asymmetry';

const EXHIBITS: {
  id: ExhibitId;
  roman: string;
  title: string;
  conceptSlug: string;
  caption: string;
}[] = [
  {
    id: 'equilibrium',
    roman: 'I',
    title: 'Nash Equilibrium',
    conceptSlug: 'nash-equilibrium',
    caption: 'A strategic system naturally settles where no player can gain by moving alone.',
  },
  {
    id: 'tension',
    roman: 'II',
    title: 'Prisoner’s Dilemma',
    conceptSlug: 'prisoners-dilemma',
    caption: 'Watch how individual self-interest pulls against mutual harmony until the cord snaps.',
  },
  {
    id: 'tree',
    roman: 'III',
    title: 'Backward Induction',
    conceptSlug: 'backward-induction',
    caption: 'Trace an extensive-form decision tree from the final payoff back to the opening move.',
  },
  {
    id: 'asymmetry',
    roman: 'IV',
    title: 'Information Asymmetry',
    conceptSlug: 'information-asymmetry',
    caption: 'When one side holds hidden knowledge, only a costly, credible signal parts the veil.',
  },
];

const NashPhaseExhibit: React.FC<{ theme: 'dark' | 'light' }> = ({ theme }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [regime, setRegime] = useState<'stag' | 'pennies' | 'pd'>('stag');
  const particlesRef = useRef<{ x: number; y: number; trail: { x: number; y: number }[] }[]>([]);

  useEffect(() => {
    const seeds: { x: number; y: number; trail: { x: number; y: number }[] }[] = [];
    for (let i = 0; i < 14; i++) {
      const x = 0.1 + ((i * 0.19) % 0.82);
      const y = 0.12 + ((i * 0.27) % 0.78);
      seeds.push({ x, y, trail: [{ x, y }] });
    }
    particlesRef.current = seeds;
  }, [regime]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      const r = canvas.getBoundingClientRect();
      canvas.width = Math.max(1, Math.floor(r.width * dpr));
      canvas.height = Math.max(1, Math.floor(r.height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    const field = (x: number, y: number): [number, number] => {
      if (regime === 'stag') {
        const dx = x * (1 - x) * (2 * y - 1);
        const dy = y * (1 - y) * (2 * x - 1);
        return [dx, dy];
      }
      if (regime === 'pennies') {
        const dx = x * (1 - x) * (2 * y - 1) - (x - 0.5) * 0.08;
        const dy = y * (1 - y) * (1 - 2 * x) - (y - 0.5) * 0.08;
        return [dx, dy];
      }
      const dx = -x * (1 - x) * 0.9 - x * 0.15;
      const dy = -y * (1 - y) * 0.9 - y * 0.15;
      return [dx, dy];
    };

    const tick = () => {
      const w = canvas.getBoundingClientRect().width;
      const h = canvas.getBoundingClientRect().height;
      const pad = 42;
      const plotW = w - pad * 2;
      const plotH = h - pad * 2;

      ctx.clearRect(0, 0, w, h);

      const isDark = theme === 'dark';
      const ink = isDark ? '#EDEAE2' : '#12110F';
      const faint = isDark ? 'rgba(237,234,226,0.12)' : 'rgba(18,17,15,0.12)';
      const vermilion = isDark ? '#E8624A' : '#C83E2B';
      const cobalt = isDark ? '#6495ED' : '#214E8A';

      ctx.strokeStyle = faint;
      ctx.lineWidth = 1;
      ctx.strokeRect(pad, pad, plotW, plotH);

      const cols = 11;
      const rows = 8;
      for (let i = 1; i < cols; i++) {
        for (let j = 1; j < rows; j++) {
          const ux = i / cols;
          const uy = j / rows;
          const [vx, vy] = field(ux, uy);
          const mag = Math.hypot(vx, vy) || 1;
          const len = Math.min(14, mag * 28);
          const px = pad + ux * plotW;
          const py = pad + (1 - uy) * plotH;
          ctx.beginPath();
          ctx.moveTo(px, py);
          ctx.lineTo(px + (vx / mag) * len, py - (vy / mag) * len);
          ctx.strokeStyle = faint;
          ctx.stroke();
        }
      }

      particlesRef.current.forEach((p, idx) => {
        const [vx, vy] = field(p.x, p.y);
        p.x = Math.min(0.99, Math.max(0.01, p.x + vx * 0.018));
        p.y = Math.min(0.99, Math.max(0.01, p.y + vy * 0.018));
        p.trail.push({ x: p.x, y: p.y });
        if (p.trail.length > 52) p.trail.shift();

        ctx.beginPath();
        p.trail.forEach((pt, tIdx) => {
          const sx = pad + pt.x * plotW;
          const sy = pad + (1 - pt.y) * plotH;
          if (tIdx === 0) ctx.moveTo(sx, sy);
          else ctx.lineTo(sx, sy);
        });
        ctx.strokeStyle = idx % 2 === 0 ? vermilion : cobalt;
        ctx.globalAlpha = 0.65;
        ctx.lineWidth = 1.4;
        ctx.stroke();
        ctx.globalAlpha = 1;

        const hx = pad + p.x * plotW;
        const hy = pad + (1 - p.y) * plotH;
        ctx.beginPath();
        ctx.arc(hx, hy, 3.2, 0, Math.PI * 2);
        ctx.fillStyle = idx % 2 === 0 ? vermilion : cobalt;
        ctx.fill();
      });

      const eqs =
        regime === 'stag'
          ? [
              { x: 0.02, y: 0.02, label: 'SAFE EQ (0,0)' },
              { x: 0.98, y: 0.98, label: 'STAG EQ (1,1)' },
            ]
          : regime === 'pennies'
          ? [{ x: 0.5, y: 0.5, label: 'MIXED EQ (0.5, 0.5)' }]
          : [{ x: 0.02, y: 0.02, label: 'DOMINANT EQ (DEFECT, DEFECT)' }];

      eqs.forEach((eq) => {
        const ex = pad + eq.x * plotW;
        const ey = pad + (1 - eq.y) * plotH;
        ctx.beginPath();
        ctx.arc(ex, ey, 8, 0, Math.PI * 2);
        ctx.strokeStyle = vermilion;
        ctx.lineWidth = 1.5;
        ctx.stroke();
        ctx.font = '10px "JetBrains Mono", monospace';
        ctx.fillStyle = ink;
        ctx.fillText(eq.label, eq.x > 0.7 ? ex - 104 : ex + 12, eq.y > 0.7 ? ey + 18 : ey - 10);
      });

      ctx.font = '10px "JetBrains Mono", monospace';
      ctx.fillStyle = isDark ? 'rgba(237,234,226,0.5)' : 'rgba(18,17,15,0.5)';
      ctx.fillText('PLAYER I COOPERATION PROBABILITY (p) →', pad, h - 14);
      ctx.fillText('CLICK ANYWHERE TO DROP A STRATEGY STATE', pad, 24);

      animId = requestAnimationFrame(tick);
    };

    tick();
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, [regime, theme]);

  const handleDrop = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const pad = 42;
    const ux = Math.min(0.98, Math.max(0.02, (e.clientX - rect.left - pad) / (rect.width - pad * 2)));
    const uy = Math.min(0.98, Math.max(0.02, 1 - (e.clientY - rect.top - pad) / (rect.height - pad * 2)));
    particlesRef.current.push({ x: ux, y: uy, trail: [{ x: ux, y: uy }] });
    if (particlesRef.current.length > 26) particlesRef.current.shift();
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-5 text-xs font-mono uppercase tracking-wider">
        {[
          { id: 'stag' as const, label: 'Stag Hunt (Two Attractors)' },
          { id: 'pennies' as const, label: 'Matching Pennies (Orbital)' },
          { id: 'pd' as const, label: 'Prisoner’s Dilemma (Collapse)' },
        ].map((item) => (
          <button
            key={item.id}
            onClick={() => setRegime(item.id)}
            className={`pb-1 border-b transition-colors ${
              regime === item.id
                ? 'border-[#C83E2B] dark:border-[#E8624A] text-[#C83E2B] dark:text-[#E8624A] font-semibold'
                : 'border-transparent text-stone-500 hover:text-stone-900 dark:hover:text-stone-200'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      <canvas
        ref={canvasRef}
        onClick={handleDrop}
        className="w-full h-[360px] sm:h-[400px] cursor-crosshair border ink-rule bg-[#F8F6F1] dark:bg-[#11110F]"
      />
    </div>
  );
};

const PrisonersTensionExhibit: React.FC = () => {
  const [pA, setPA] = useState<'C' | 'D'>('C');
  const [pB, setPB] = useState<'C' | 'D'>('C');

  const outcome =
    pA === 'C' && pB === 'C'
      ? { a: 3, b: 3, state: 'MUTUAL HARMONY', desc: 'Both restrain self-interest. The system achieves maximum collective payoff (3, 3), yet both feel the pull to betray.' }
      : pA === 'D' && pB === 'C'
      ? { a: 5, b: 0, state: 'ASYMMETRIC EXPLOITATION', desc: 'Player I captures the temptation payoff (5) while Player II absorbs the sucker loss (0). Trust immediately fractures.' }
      : pA === 'C' && pB === 'D'
      ? { a: 0, b: 5, state: 'ASYMMETRIC EXPLOITATION', desc: 'Player II defects against a trusting Player I (0, 5). Unilateral cooperation cannot survive repeated exploitation.' }
      : { a: 1, b: 1, state: 'EQUILIBRIUM COLLAPSE', desc: 'Both defect to protect themselves (1, 1). Neither regrets their move alone—yet both are trapped far below mutual cooperation.' };

  const cordPath =
    pA === 'C' && pB === 'C'
      ? 'M 140 130 Q 320 90 500 130'
      : pA === 'D' && pB === 'D'
      ? 'M 140 130 L 295 130 M 345 130 L 500 130'
      : pA === 'D'
      ? 'M 140 130 Q 250 185 500 130'
      : 'M 140 130 Q 390 185 500 130';

  return (
    <div className="space-y-6">
      <div className="border ink-rule bg-[#F8F6F1] dark:bg-[#11110F] p-6 sm:p-8">
        <svg viewBox="0 0 640 250" className="w-full h-56 sm:h-64 overflow-visible">
          <line x1="320" y1="20" x2="320" y2="230" stroke="currentColor" strokeOpacity="0.12" strokeDasharray="3 5" />

          <motion.path
            d={cordPath}
            fill="none"
            stroke={pA === 'C' && pB === 'C' ? '#1F6E52' : '#C83E2B'}
            strokeWidth={pA === 'D' && pB === 'D' ? 1.5 : 2.5}
            strokeDasharray={pA === 'D' && pB === 'D' ? '4 4' : '0'}
            animate={{ d: cordPath }}
            transition={{ type: 'spring', stiffness: 180, damping: 22 }}
          />

          <motion.g animate={{ x: pA === 'C' ? 16 : -28 }} transition={{ type: 'spring', stiffness: 220, damping: 24 }}>
            <rect
              x="76"
              y="72"
              width="64"
              height="116"
              fill={pA === 'C' ? '#1F6E52' : '#C83E2B'}
              fillOpacity="0.14"
              stroke={pA === 'C' ? '#1F6E52' : '#C83E2B'}
              strokeWidth="1.5"
            />
            <text x="108" y="122" textAnchor="middle" className="fill-current font-mono text-[10px] tracking-widest">
              PLAYER I
            </text>
            <text x="108" y="148" textAnchor="middle" className="fill-current font-serif text-3xl">
              +{outcome.a}
            </text>
          </motion.g>

          <motion.g animate={{ x: pB === 'C' ? -16 : 28 }} transition={{ type: 'spring', stiffness: 220, damping: 24 }}>
            <rect
              x="500"
              y="72"
              width="64"
              height="116"
              fill={pB === 'C' ? '#214E8A' : '#C83E2B'}
              fillOpacity="0.14"
              stroke={pB === 'C' ? '#214E8A' : '#C83E2B'}
              strokeWidth="1.5"
            />
            <text x="532" y="122" textAnchor="middle" className="fill-current font-mono text-[10px] tracking-widest">
              PLAYER II
            </text>
            <text x="532" y="148" textAnchor="middle" className="fill-current font-serif text-3xl">
              +{outcome.b}
            </text>
          </motion.g>

          <text x="320" y="42" textAnchor="middle" className="fill-current font-mono text-[11px] tracking-[0.2em]" opacity="0.7">
            {outcome.state}
          </text>
        </svg>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-6 border-t ink-rule">
          <div className="flex items-center justify-between gap-3">
            <span className="font-mono text-xs uppercase tracking-widest text-stone-500">Player I Move</span>
            <div className="flex gap-2">
              {(['C', 'D'] as const).map((m) => (
                <button
                  key={m}
                  onClick={() => setPA(m)}
                  className={`px-4 py-1.5 text-xs font-mono uppercase tracking-wider border transition ${
                    pA === m
                      ? 'bg-[#12110F] text-[#F4F1EA] dark:bg-[#EDEAE2] dark:text-[#0D0D0C] border-transparent'
                      : 'ink-rule hover:border-[#C83E2B]'
                  }`}
                >
                  {m === 'C' ? 'Cooperate' : 'Defect'}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-between gap-3">
            <span className="font-mono text-xs uppercase tracking-widest text-stone-500">Player II Move</span>
            <div className="flex gap-2">
              {(['C', 'D'] as const).map((m) => (
                <button
                  key={m}
                  onClick={() => setPB(m)}
                  className={`px-4 py-1.5 text-xs font-mono uppercase tracking-wider border transition ${
                    pB === m
                      ? 'bg-[#12110F] text-[#F4F1EA] dark:bg-[#EDEAE2] dark:text-[#0D0D0C] border-transparent'
                      : 'ink-rule hover:border-[#C83E2B]'
                  }`}
                >
                  {m === 'C' ? 'Cooperate' : 'Defect'}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      <p className="text-sm text-stone-600 dark:text-stone-400 leading-relaxed max-w-2xl">{outcome.desc}</p>
    </div>
  );
};

const GameTreeExhibit: React.FC = () => {
  const [solved, setSolved] = useState(true);

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between gap-4">
        <span className="font-mono text-xs uppercase tracking-widest text-stone-500">
          Market Entry Deterrence — Sequential Game
        </span>
        <button
          onClick={() => setSolved((s) => !s)}
          className="px-4 py-1.5 text-xs font-mono uppercase tracking-wider border border-[#C83E2B] text-[#C83E2B] dark:text-[#E8624A] dark:border-[#E8624A] hover:bg-[#C83E2B] hover:text-white transition"
        >
          {solved ? 'Show Unpruned Tree' : 'Run Backward Induction'}
        </button>
      </div>

      <div className="border ink-rule bg-[#F8F6F1] dark:bg-[#11110F] p-6 sm:p-8">
        <svg viewBox="0 0 640 260" className="w-full h-60 sm:h-64 overflow-visible">
          <motion.path
            d="M 80 130 L 290 55"
            fill="none"
            stroke="currentColor"
            strokeWidth={solved ? 1 : 2}
            strokeOpacity={solved ? 0.2 : 0.7}
            strokeDasharray={260}
            initial={{ strokeDashoffset: 260 }}
            animate={{ strokeDashoffset: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          />
          <motion.path
            d="M 80 130 L 290 190"
            fill="none"
            stroke={solved ? '#C83E2B' : 'currentColor'}
            strokeWidth={solved ? 2.5 : 2}
            strokeOpacity={solved ? 1 : 0.7}
            strokeDasharray={260}
            initial={{ strokeDashoffset: 260 }}
            animate={{ strokeDashoffset: 0 }}
            transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          />
          <motion.path
            d="M 290 190 L 520 135"
            fill="none"
            stroke={solved ? '#C83E2B' : 'currentColor'}
            strokeWidth={solved ? 2.5 : 2}
            strokeOpacity={solved ? 1 : 0.7}
            strokeDasharray={260}
            initial={{ strokeDashoffset: 260 }}
            animate={{ strokeDashoffset: 0 }}
            transition={{ duration: 0.7, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          />
          <motion.path
            d="M 290 190 L 520 235"
            fill="none"
            stroke="currentColor"
            strokeWidth={solved ? 1 : 2}
            strokeDasharray={solved ? '4 4' : '260'}
            strokeOpacity={solved ? 0.22 : 0.7}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
          />

          <circle cx="80" cy="130" r="7" fill="#C83E2B" />
          <text x="80" y="108" textAnchor="middle" className="fill-current font-mono text-[10px]">
            ENTRANT
          </text>

          <circle cx="290" cy="190" r="7" fill="#214E8A" />
          <text x="290" y="168" textAnchor="middle" className="fill-current font-mono text-[10px]">
            INCUMBENT
          </text>

          <text x="175" y="78" className="fill-current font-mono text-[10px]" opacity={solved ? 0.35 : 0.8}>
            STAY OUT
          </text>
          <text x="175" y="178" className="fill-current font-mono text-[10px] font-semibold">
            ENTER
          </text>
          <text x="395" y="150" className="fill-current font-mono text-[10px] font-semibold">
            ACCOMMODATE
          </text>
          <text x="395" y="226" className="fill-current font-mono text-[10px]" opacity={solved ? 0.35 : 0.8}>
            PRICE WAR (NON-CREDIBLE)
          </text>

          <text x="305" y="59" className="fill-current font-mono text-xs" opacity={solved ? 0.35 : 0.85}>
            (0, 10)
          </text>
          <text x="535" y="139" fill="#C83E2B" className="font-mono text-xs font-bold">
            (4, 4) ★ SPE
          </text>
          <text x="535" y="239" className="fill-current font-mono text-xs" opacity={solved ? 0.35 : 0.85}>
            (-2, -2)
          </text>
        </svg>
      </div>

      <p className="text-sm text-stone-600 dark:text-stone-400 leading-relaxed max-w-2xl">
        {solved
          ? 'Working backward from the final node: once the Entrant enters, the Incumbent prefers Accommodate (+4) over a Price War (-2). Knowing the threat is empty, the Entrant rationally enters.'
          : 'Looking forward, the Incumbent threatens a ruinous Price War (-2, -2) to scare off the Entrant. Run Backward Induction to test whether that threat is actually credible.'}
      </p>
    </div>
  );
};

const InformationAsymmetryExhibit: React.FC = () => {
  const [signalStrength, setSignalStrength] = useState(25);

  const blurPx = Math.max(0, Math.round((100 - signalStrength) * 0.14));
  const uncertaintyBand = Math.round(100 - signalStrength * 0.88);

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 md:grid-cols-2 border ink-rule bg-[#F8F6F1] dark:bg-[#11110F] divide-y md:divide-y-0 md:divide-x divide-stone-300/40 dark:divide-stone-700/40">
        <div className="p-8 space-y-5">
          <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-widest text-stone-500">
            <span>SELLER / INFORMED AGENT</span>
            <span className="text-emerald-600 dark:text-emerald-400">FULL INFORMATION</span>
          </div>
          <div className="h-40 flex items-center justify-center border ink-rule">
            <div className="text-center space-y-1">
              <div className="font-serif text-5xl">₹8.4L</div>
              <div className="font-mono text-[11px] uppercase tracking-widest text-emerald-600 dark:text-emerald-400">
                VERIFIED HIGH-QUALITY ASSET
              </div>
            </div>
          </div>
          <p className="text-xs text-stone-500 leading-relaxed">
            Knows the exact true quality. Without a credible, costly signal (warranty, audit, credential), buyers fear
            receiving a low-quality “lemon.”
          </p>
        </div>

        <div className="p-8 space-y-5">
          <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-widest text-stone-500">
            <span>BUYER / UNINFORMED AGENT</span>
            <span className="vermilion-accent">UNCERTAINTY ±{uncertaintyBand}%</span>
          </div>
          <div className="h-40 flex items-center justify-center border ink-rule relative overflow-hidden">
            <div
              className="text-center space-y-1 transition-all duration-300"
              style={{ filter: `blur(${blurPx}px)`, opacity: 0.35 + (signalStrength / 100) * 0.65 }}
            >
              <div className="font-serif text-5xl">₹8.4L</div>
              <div className="font-mono text-[11px] uppercase tracking-widest text-emerald-600 dark:text-emerald-400">
                VERIFIED HIGH-QUALITY ASSET
              </div>
            </div>
            <motion.div
              className="absolute inset-y-0 right-0 bg-[#12110F]/10 dark:bg-[#EDEAE2]/10 border-l border-[#C83E2B]/50 pointer-events-none"
              animate={{ width: `${Math.max(0, 100 - signalStrength)}%` }}
              transition={{ type: 'spring', stiffness: 180, damping: 26 }}
            />
          </div>
          <div className="space-y-2">
            <div className="flex justify-between font-mono text-[11px]">
              <span className="uppercase tracking-wider text-stone-500">Credible Signal Strength</span>
              <span className="vermilion-accent font-semibold">{signalStrength}%</span>
            </div>
            <input
              type="range"
              min={0}
              max={100}
              value={signalStrength}
              onChange={(e) => setSignalStrength(Number(e.target.value))}
              className="w-full accent-[#C83E2B]"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export const StrategicVisuals: React.FC<StrategicVisualsProps> = ({
  onOpenConcept,
  onOpenSimulator,
}) => {
  const { theme } = useApp();
  const [active, setActive] = useState<ExhibitId>('equilibrium');
  const current = EXHIBITS.find((e) => e.id === active) || EXHIBITS[0];

  return (
    <section id="visual-exhibits" className="w-full border-y ink-rule py-20 lg:py-28">
      <div className="full-bleed-container grid grid-cols-1 lg:grid-cols-12 gap-12 xl:gap-16 items-start">
        <div className="lg:col-span-4 space-y-8">
          <div className="space-y-3">
            <div className="font-mono text-[11px] uppercase tracking-[0.28em] vermilion-accent">
              Visual Essays — Motion as Theory
            </div>
            <h2 className="font-serif text-4xl sm:text-5xl leading-[1.03]">
              Four Forces Behind Every Strategic Choice.
            </h2>
            <p className="text-sm text-stone-600 dark:text-stone-400 leading-relaxed">
              Abstract equations become unmistakable when you watch incentives move. Interact with each exhibit directly.
            </p>
          </div>

          <div className="divide-y divide-stone-300/40 dark:divide-stone-800 border-y ink-rule">
            {EXHIBITS.map((ex) => {
              const isSelected = ex.id === active;
              return (
                <button
                  key={ex.id}
                  onClick={() => setActive(ex.id)}
                  className={`w-full text-left py-4 flex items-baseline justify-between gap-4 transition-all ${
                    isSelected ? 'pl-2' : 'opacity-55 hover:opacity-100'
                  }`}
                >
                  <div className="flex items-baseline gap-4">
                    <span className={`font-serif italic text-xl ${isSelected ? 'vermilion-accent' : ''}`}>
                      {ex.roman}.
                    </span>
                    <span className="font-serif text-2xl sm:text-[1.65rem]">{ex.title}</span>
                  </div>
                  <span
                    className={`w-2 h-2 transition-transform ${
                      isSelected ? 'bg-[#C83E2B] dark:bg-[#E8624A] rotate-45 scale-100' : 'scale-0'
                    }`}
                  />
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-6 pt-1 font-mono text-xs uppercase tracking-wider">
            <button
              onClick={() => onOpenConcept(current.conceptSlug)}
              className="inline-flex items-center gap-1.5 vermilion-accent hover:underline"
            >
              Read Full Theory <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => onOpenSimulator('prisoners-dilemma')}
              className="inline-flex items-center gap-1.5 text-stone-600 dark:text-stone-300 hover:underline"
            >
              Launch Full Lab <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        <div className="lg:col-span-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="space-y-4"
            >
              <div className="flex items-baseline justify-between gap-4 pb-3 border-b ink-rule">
                <span className="font-serif text-2xl sm:text-3xl italic">
                  Exhibit {current.roman} — {current.title}
                </span>
                <span className="hidden sm:inline font-mono text-[11px] uppercase tracking-widest text-stone-500">
                  Interactive
                </span>
              </div>

              {active === 'equilibrium' && <NashPhaseExhibit theme={theme} />}
              {active === 'tension' && <PrisonersTensionExhibit />}
              {active === 'tree' && <GameTreeExhibit />}
              {active === 'asymmetry' && <InformationAsymmetryExhibit />}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};
