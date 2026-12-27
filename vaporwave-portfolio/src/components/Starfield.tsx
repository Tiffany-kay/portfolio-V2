import { useEffect, useRef } from 'react';
import { useTheme } from '@/contexts/ThemeContext';

type Dust = { ox: number; oy: number; x: number; y: number; r: number; vx: number; vy: number; ph: number; sp: number; spark: boolean; z: number };

/** Slow-drifting, twinkling stardust on a fixed canvas. */
const Starfield = () => {
  const ref = useRef<HTMLCanvasElement>(null);
  const { isDarkMode } = useTheme();

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const rgb = isDarkMode ? '236,224,190' : '110,20,35';
    let w = 0, h = 0, raf = 0, dust: Dust[] = [];
    const mouse = { x: -9999, y: -9999 };
    const onMove = (e: PointerEvent) => { mouse.x = e.clientX; mouse.y = e.clientY; };
    const onLeave = () => { mouse.x = mouse.y = -9999; };
    let lastScroll = window.scrollY, streak = 0;
    const onScroll = () => { const y = window.scrollY; streak += (y - lastScroll); lastScroll = y; };
    const onPulse = () => {
      for (const d of dust) {
        const dx = d.x - w / 2, dy = d.y - h * 0.4, dist = Math.hypot(dx, dy) || 1;
        d.ox += (dx / dist) * 2.2 * d.z; d.oy += (dy / dist) * 2.2 * d.z;
      }
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth; h = window.innerHeight;
      canvas.width = w * dpr; canvas.height = h * dpr;
      canvas.style.width = w + 'px'; canvas.style.height = h + 'px';
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.round(Math.min(130, (w * h) / 11000));
      dust = Array.from({ length: count }, () => ({
        ox: 0, oy: 0, x: Math.random() * w, y: Math.random() * h,
        r: Math.random() * 1.1 + 0.3,
        vx: (Math.random() - 0.5) * 0.08, vy: -(Math.random() * 0.12 + 0.02),
        ph: Math.random() * Math.PI * 2, sp: Math.random() * 0.012 + 0.004,
        spark: Math.random() < 0.08, z: 0.4 + Math.random() * 0.9,
      }));
    };

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      streak = Math.max(-60, Math.min(60, streak));
      for (const d of dust) {
        if (!reduce) {
          // soft repel from the cursor with velocity decay
          const dx = d.x - mouse.x, dy = d.y - mouse.y, dist2 = dx * dx + dy * dy;
          if (dist2 < 14000) {
            const dist = Math.sqrt(dist2) || 1, f = (1 - dist / 118) * 0.9;
            d.ox += (dx / dist) * f; d.oy += (dy / dist) * f;
            d.ox += (-dy / dist) * f * 0.35; d.oy += (dx / dist) * f * 0.35; // slight swirl
          }
          d.ox *= 0.94; d.oy *= 0.94;
          d.x += (d.vx + d.ox) * d.z; d.y += (d.vy + d.oy) * d.z - streak * 0.12 * d.z; d.ph += d.sp;
          if (d.y < -4) { d.y = h + 4; d.x = Math.random() * w; } else if (d.y > h + 4) { d.y = -4; d.x = Math.random() * w; }
          if (d.x < -4) d.x = w + 4; else if (d.x > w + 4) d.x = -4;
        }
        const a = 0.15 + 0.55 * (0.5 + 0.5 * Math.sin(d.ph));
        const alpha = isDarkMode ? a : a * 0.55;
        ctx.fillStyle = `rgba(${rgb},${alpha})`;
        if (d.spark) {
          const s = d.r * 5 * (0.6 + 0.4 * Math.sin(d.ph));
          ctx.beginPath();
          ctx.moveTo(d.x, d.y - s); ctx.quadraticCurveTo(d.x, d.y, d.x + s, d.y);
          ctx.quadraticCurveTo(d.x, d.y, d.x, d.y + s); ctx.quadraticCurveTo(d.x, d.y, d.x - s, d.y);
          ctx.quadraticCurveTo(d.x, d.y, d.x, d.y - s); ctx.fill();
        } else {
          ctx.beginPath(); ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2); ctx.fill();
        }
      }
      streak *= 0.85;
      if (!reduce) raf = requestAnimationFrame(draw);
    };

    resize(); draw();
    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', onMove);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('flower:pulse', onPulse);
    document.addEventListener('pointerleave', onLeave);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('flower:pulse', onPulse);
      document.removeEventListener('pointerleave', onLeave);
    };
  }, [isDarkMode]);

  return <canvas ref={ref} aria-hidden="true" className="fixed inset-0 z-0 pointer-events-none" />;
};

export default Starfield;
