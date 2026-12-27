import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useTheme } from '@/contexts/ThemeContext';
import type { FlowerPulse } from './flowerEvents';

/**
 * Fixed, persistent flower. Three keyframes (bloom, peeling, shedding) cross-fade
 * as the page scrolls; the whole bloom tilts toward the cursor and reacts to pulses.
 */
const FlowerBackdrop = () => {
  const outer = useRef<HTMLDivElement>(null);   // scroll-driven
  const tilt = useRef<HTMLDivElement>(null);    // cursor tilt
  const inner = useRef<HTMLDivElement>(null);   // breathing + impulses
  const i1 = useRef<HTMLImageElement>(null);
  const i2 = useRef<HTMLImageElement>(null);
  const i3 = useRef<HTMLImageElement>(null);
  const { isDarkMode } = useTheme();

  useEffect(() => {
    // the flower is only rendered in dark mode; (re)build its animation whenever it mounts
    if (!outer.current) return;
    gsap.registerPlugin(ScrollTrigger);
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const mobile = window.innerWidth < 768;
    const ctx = gsap.context(() => {
      gsap.set(outer.current, { opacity: 0 });
      gsap.to(outer.current, { opacity: 1, duration: 2.4, ease: 'power2.out', delay: 0.2 });

      // scroll story: scale / drift / rotate / dim, plus the 3-state cross-fade
      const tl = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: { trigger: document.documentElement, start: 'top top', end: 'bottom bottom', scrub: reduce ? true : 1 },
      });
      tl.to(outer.current, { scale: mobile ? 1.05 : 1.15, rotation: 6, x: () => (mobile ? 0 : window.innerWidth * 0.2), duration: 0.35 }, 0)
        .to(outer.current, { scale: mobile ? 1.1 : 1.3, rotation: -8, x: () => (mobile ? 0 : -window.innerWidth * 0.22), y: () => window.innerHeight * 0.06, duration: 0.35 }, 0.35)
        .to(outer.current, { scale: mobile ? 1 : 1.1, rotation: 14, x: 0, y: () => window.innerHeight * 0.1, duration: 0.3 }, 0.7)
        .to(outer.current, { '--dim': 0.3, duration: 0.2 }, 0.05)
        .to(i2.current, { opacity: 1, duration: 0.1 }, 0.3)
        .set(i1.current, { opacity: 0 }, 0.4)
        .to(i3.current, { opacity: 1, duration: 0.1 }, 0.65)
        .set(i2.current, { opacity: 0 }, 0.75);

      if (!reduce) {
        gsap.to(inner.current, { y: -14, scale: 1.025, duration: 4.2, yoyo: true, repeat: -1, ease: 'sine.inOut' });
      }
    });

    // cursor tilt
    const qx = gsap.quickTo(tilt.current, 'rotationY', { duration: 1.2, ease: 'power3.out' });
    const qy = gsap.quickTo(tilt.current, 'rotationX', { duration: 1.2, ease: 'power3.out' });
    const onMove = (e: PointerEvent) => {
      if (reduce) return;
      qx(((e.clientX / window.innerWidth) - 0.5) * 18);
      qy(-((e.clientY / window.innerHeight) - 0.5) * 12);
    };
    window.addEventListener('pointermove', onMove);

    // reactions
    const spin = { v: 0 };
    const onPulse = (e: Event) => {
      if (reduce) return;
      const { type, direction = 1 } = (e as CustomEvent<FlowerPulse>).detail;
      if (type === 'hover') {
        gsap.fromTo(inner.current, { rotation: 0 }, { rotation: 5 * direction, duration: 0.5, ease: 'power2.out', yoyo: true, repeat: 1, overwrite: 'auto' });
        gsap.fromTo(tilt.current, { '--glow': 1.35 }, { '--glow': 1, duration: 1.2, ease: 'power2.out' });
      } else if (type === 'flip') {
        const turn = (25 + Math.random() * 15) * direction;
        gsap.to(spin, { v: spin.v + turn, duration: 1.6, ease: 'power3.out', onUpdate: () => { gsap.set(tilt.current, { rotation: spin.v }); } });
        gsap.fromTo(tilt.current, { '--glow': 1.6 }, { '--glow': 1, duration: 1.6, ease: 'power2.out' });
      }
    };
    window.addEventListener('flower:pulse', onPulse);

    return () => {
      ctx.revert();
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('flower:pulse', onPulse);
    };
  }, []);

  /* eslint-disable @next/next/no-img-element */
  const img = 'absolute inset-0 h-full w-full object-contain select-none';
  return (
    <div
      ref={outer}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[1] flex items-center justify-center"
      style={{ opacity: 0, mixBlendMode: isDarkMode ? 'normal' : 'multiply', filter: isDarkMode ? undefined : 'invert(1) hue-rotate(180deg) saturate(1.1)', ['--dim' as string]: 1 }}
    >
      <div ref={tilt} className="relative" style={{ perspective: 1400, transformStyle: 'preserve-3d', width: 'min(115vh, 135vw)', height: 'min(115vh, 135vw)', marginTop: '-12vh', opacity: 'var(--dim)' as unknown as number, filter: 'brightness(var(--glow, 1))' }}>
        <div ref={inner} className="absolute inset-0">
          <img ref={i1} src={`/assets/flower-${isDarkMode ? 'alpha' : 'state'}-1.webp`} alt="" className={img} style={{ opacity: 1 }} draggable={false} />
          <img ref={i2} src={`/assets/flower-${isDarkMode ? 'alpha' : 'state'}-2.webp`} alt="" className={img} style={{ opacity: 0 }} draggable={false} />
          <img ref={i3} src={`/assets/flower-${isDarkMode ? 'alpha' : 'state'}-3.webp`} alt="" className={img} style={{ opacity: 0 }} draggable={false} />
        </div>
      </div>
    </div>
  );
};

export default FlowerBackdrop;
