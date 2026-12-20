import React, { useEffect, useRef } from 'react';

interface HeroCanvas3DProps {
  theme: 'dark' | 'light';
}

export const HeroCanvas3D: React.FC<HeroCanvas3DProps> = ({ theme }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let animId = 0;
    let width = 0;
    let height = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const mouse = { x: 0.65, y: 0.45, tx: 0.65, ty: 0.45 };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const onMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouse.tx = (e.clientX - rect.left) / Math.max(1, rect.width);
      mouse.ty = (e.clientY - rect.top) / Math.max(1, rect.height);
    };

    const onLeave = () => {
      mouse.tx = 0.68;
      mouse.ty = 0.46;
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    window.addEventListener('mouseleave', onLeave);

    let time = 0;

    const draw = () => {
      if (!prefersReduced) time += 0.0055;

      mouse.x += (mouse.tx - mouse.x) * 0.045;
      mouse.y += (mouse.ty - mouse.y) * 0.045;

      ctx.clearRect(0, 0, width, height);

      const isDark = theme === 'dark';
      const inkHairline = isDark ? 'rgba(237, 234, 226, 0.09)' : 'rgba(18, 17, 15, 0.08)';
      const inkSubtle = isDark ? 'rgba(237, 234, 226, 0.22)' : 'rgba(18, 17, 15, 0.18)';
      const vermilion = isDark ? '#E8624A' : '#C83E2B';
      const vermilionSoft = isDark ? 'rgba(232, 98, 74, 0.22)' : 'rgba(200, 62, 43, 0.18)';
      const cobalt = isDark ? '#6495ED' : '#214E8A';
      const cobaltSoft = isDark ? 'rgba(100, 149, 237, 0.22)' : 'rgba(33, 78, 138, 0.18)';

      const cx = width * (width > 960 ? 0.68 : 0.52) + (mouse.x - 0.5) * 38;
      const cy = height * 0.48 + (mouse.y - 0.5) * 28;
      const baseR = Math.min(width, height) * (width > 960 ? 0.34 : 0.38);

      const curveCount = 15;
      ctx.lineWidth = 1;
      for (let i = 0; i < curveCount; i++) {
        const norm = (i / (curveCount - 1)) * 2 - 1;
        const yBase = cy + norm * baseR * 1.35;

        ctx.beginPath();
        const steps = 64;
        for (let s = 0; s <= steps; s++) {
          const t = s / steps;
          const x = t * width;
          const dx = (x - cx) / Math.max(180, baseR);
          const distSq = dx * dx + norm * norm;
          const wave =
            Math.sin(dx * 2.1 + time * 1.4 + norm * 1.2) * 18 * Math.exp(-distSq * 0.45) +
            Math.cos(dx * 1.1 - time * 0.9) * 9 * norm;
          const cursorPull =
            Math.exp(-Math.pow((x - mouse.x * width) / 260, 2)) *
            ((mouse.y * height - yBase) * 0.08);
          const y = yBase + wave + cursorPull;
          if (s === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = i === Math.floor(curveCount / 2) ? vermilionSoft : inkHairline;
        ctx.stroke();
      }

      [0.36, 0.64, 0.96, 1.25].forEach((mult, idx) => {
        ctx.beginPath();
        ctx.setLineDash(idx % 2 === 1 ? [4, 7] : []);
        ctx.arc(cx, cy, baseR * mult, 0, Math.PI * 2);
        ctx.strokeStyle = idx === 1 ? inkSubtle : inkHairline;
        ctx.lineWidth = 1;
        ctx.stroke();
      });
      ctx.setLineDash([]);

      ctx.beginPath();
      ctx.moveTo(cx - baseR * 1.45, cy);
      ctx.lineTo(cx + baseR * 1.45, cy);
      ctx.moveTo(cx, cy - baseR * 1.45);
      ctx.lineTo(cx, cy + baseR * 1.45);
      ctx.strokeStyle = inkHairline;
      ctx.lineWidth = 1;
      ctx.stroke();

      const angleA = time * 0.85 + Math.sin(time * 0.5) * 0.35;
      const angleB = angleA + Math.PI * 0.88 + Math.cos(time * 0.6) * 0.28;

      const pAx = cx + Math.cos(angleA) * baseR * 0.64;
      const pAy = cy + Math.sin(angleA) * baseR * 0.48;
      const pBx = cx + Math.cos(angleB) * baseR * 0.96;
      const pBy = cy + Math.sin(angleB) * baseR * 0.68;

      ctx.beginPath();
      ctx.moveTo(pAx, pAy);
      ctx.quadraticCurveTo(cx, cy, pBx, pBy);
      ctx.strokeStyle = inkSubtle;
      ctx.lineWidth = 1.25;
      ctx.stroke();

      ctx.beginPath();
      ctx.setLineDash([2, 4]);
      ctx.moveTo(pAx, pAy);
      ctx.lineTo(pAx, cy);
      ctx.moveTo(pBx, pBy);
      ctx.lineTo(cx, pBy);
      ctx.strokeStyle = inkHairline;
      ctx.stroke();
      ctx.setLineDash([]);

      ctx.beginPath();
      ctx.arc(pAx, pAy, 22, 0, Math.PI * 2);
      ctx.strokeStyle = vermilionSoft;
      ctx.lineWidth = 1;
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(pAx, pAy, 7, 0, Math.PI * 2);
      ctx.fillStyle = vermilion;
      ctx.fill();

      ctx.beginPath();
      ctx.arc(pBx, pBy, 26, 0, Math.PI * 2);
      ctx.strokeStyle = cobaltSoft;
      ctx.lineWidth = 1;
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(pBx, pBy, 7, 0, Math.PI * 2);
      ctx.fillStyle = cobalt;
      ctx.fill();

      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(Math.PI / 4);
      ctx.strokeStyle = vermilion;
      ctx.lineWidth = 1.5;
      ctx.strokeRect(-5, -5, 10, 10);
      ctx.restore();

      ctx.font = '10px "JetBrains Mono", monospace';
      ctx.fillStyle = isDark ? 'rgba(237,234,226,0.45)' : 'rgba(18,17,15,0.45)';
      ctx.fillText('PLAYER I  (s₁)', pAx + 14, pAy - 12);
      ctx.fillText('PLAYER II (s₂)', pBx + 14, pBy - 12);
      ctx.fillText('EQ*', cx + 10, cy - 10);

      if (!prefersReduced) animId = requestAnimationFrame(draw);
    };

    draw();
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseleave', onLeave);
    };
  }, [theme]);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none"
      aria-hidden="true"
    />
  );
};
