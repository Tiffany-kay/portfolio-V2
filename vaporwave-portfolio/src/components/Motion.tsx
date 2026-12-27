import { useEffect, useRef } from 'react';
import { motion, useMotionValue, useScroll, useSpring, useMotionValueEvent, useReducedMotion } from 'framer-motion';

/** Pulls its child slightly toward the cursor (max `strength` px). */
export const Magnetic = ({
  children, strength = 8, className = '',
}: { children: React.ReactNode; strength?: number; className?: string }) => {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLSpanElement>(null);
  const x = useSpring(useMotionValue(0), { stiffness: 220, damping: 16, mass: 0.4 });
  const y = useSpring(useMotionValue(0), { stiffness: 220, damping: 16, mass: 0.4 });

  const move = (e: React.MouseEvent) => {
    if (reduce || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    const dx = (e.clientX - (r.left + r.width / 2)) / (r.width / 2);
    const dy = (e.clientY - (r.top + r.height / 2)) / (r.height / 2);
    x.set(Math.max(-1, Math.min(1, dx)) * strength);
    y.set(Math.max(-1, Math.min(1, dy)) * strength);
  };
  const leave = () => { x.set(0); y.set(0); };

  return (
    <motion.span ref={ref} className={`inline-block ${className}`} style={{ x, y }} onMouseMove={move} onMouseLeave={leave}>
      {children}
    </motion.span>
  );
};

/** Card whose 1px hairline catches a warm glint where the cursor is. */
export const GlintCard = ({
  children, className = '', style,
}: { children: React.ReactNode; className?: string; style?: React.CSSProperties }) => {
  const onMove = (e: React.MouseEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`);
  };
  return (
    <article className={`card-glint ${className}`} style={style} onMouseMove={onMove}>
      {children}
    </article>
  );
};

/** Strokes of any inline SVG inside sketch themselves onto the page as it scrolls into view. */
export const DrawOnScroll = ({
  children, className = '', strokeWidth = 1.2,
}: { children: React.ReactNode; className?: string; strokeWidth?: number }) => {
  const ref = useRef<HTMLDivElement>(null);
  const els = useRef<SVGGeometryElement[]>([]);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 95%', 'center 45%'] });

  const apply = (p: number) => els.current.forEach((el) => { el.style.strokeDashoffset = String(1 - p); });

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    els.current = Array.from(ref.current?.querySelectorAll<SVGGeometryElement>('path,ellipse,circle,line') ?? []);
    els.current.forEach((el) => {
      el.setAttribute('pathLength', '1');
      el.style.strokeDasharray = '1';
      el.style.vectorEffect = 'none';
      el.style.strokeWidth = String(strokeWidth);
    });
    apply(reduce ? 1 : scrollYProgress.get());
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useMotionValueEvent(scrollYProgress, 'change', (p) => {
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) apply(p);
  });

  return <div ref={ref} className={className}>{children}</div>;
};
