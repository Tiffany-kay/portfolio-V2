import { useEffect, useRef } from 'react';

/** Ultra-low-opacity undulating contour lines that slowly breathe. */
const ContourWave = ({ opacity = 0.09 }: { opacity?: number }) => {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const c = ref.current; if (!c) return;
    const ctx = c.getContext('2d'); if (!ctx) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let w = 0, h = 0, raf = 0, t = 0;
    const resize = () => {
      const r = c.getBoundingClientRect(); w = r.width; h = r.height;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      c.width = w * dpr; c.height = h * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      ctx.strokeStyle = '#f1e8d5'; ctx.lineWidth = 1;
      const lines = 16;
      for (let i = 0; i < lines; i++) {
        ctx.beginPath();
        for (let x = 0; x <= w; x += 12) {
          const y = (h / lines) * (i + 0.5)
            + Math.sin(x * 0.006 + t + i * 0.5) * 22
            + Math.sin(x * 0.013 - t * 0.7 + i * 0.3) * 10;
          if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }
      t += 0.004;
      if (!reduce) raf = requestAnimationFrame(draw);
    };
    resize(); draw();
    window.addEventListener('resize', resize);
    return () => { cancelAnimationFrame(raf); window.removeEventListener('resize', resize); };
  }, []);
  return <canvas ref={ref} aria-hidden="true" className="pointer-events-none absolute inset-0 h-full w-full" style={{ opacity }} />;
};

export default ContourWave;
