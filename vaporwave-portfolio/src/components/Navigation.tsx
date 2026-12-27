import { useCallback, useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useTheme } from '@/contexts/ThemeContext';
import ThemeToggle from './ThemeToggle';
import { FourStar, SunburstSeal } from './Ornaments';

const GOLD = '#C8A97E';
const PARCH = '#EAE3D2';
const INK = '#0A0A0A';
const OX = '#5A1A22';

const LINKS = [
  { n: 'I', name: 'Origin Lore', href: '#about', chapter: 'I · LORE', art: '/assets/inked-rose.jpg' },
  { n: 'II', name: 'Spells I Cast', href: '#skills', chapter: 'II · SPELLS', art: '/assets/flower-state-1.webp' },
  { n: 'III', name: 'Digital Artifacts', href: '#projects', chapter: 'III · ARTIFACTS', art: '/assets/tarot-card-frame.jpg' },
  { n: 'IV', name: 'Summoning Circle', href: '#contact', chapter: 'IV · SUMMON', art: null },
];

const scrollTo = (target: string | number) => {
  if (window.__lenis) window.__lenis.scrollTo(target as never, { duration: 1.4 });
  else if (typeof target === 'number') window.scrollTo({ top: target, behavior: 'smooth' });
  else document.querySelector(target)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
};

/** Pulls its child toward the cursor (max `strength` px). */
const Magnetic = ({ children, strength = 5 }: { children: React.ReactNode; strength?: number }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const onMove = (e: React.MouseEvent) => {
    const el = ref.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const r = el.getBoundingClientRect();
    const dx = Math.max(-1, Math.min(1, (e.clientX - (r.left + r.width / 2)) / (r.width / 2)));
    const dy = Math.max(-1, Math.min(1, (e.clientY - (r.top + r.height / 2)) / (r.height / 2)));
    gsap.to(el, { x: dx * strength, y: dy * strength, duration: 0.4, ease: 'power3.out' });
  };
  const onLeave = () => { gsap.to(ref.current, { x: 0, y: 0, duration: 0.6, ease: 'elastic.out(1, 0.5)' }); };
  return <span ref={ref} className="inline-block" onMouseMove={onMove} onMouseLeave={onLeave}>{children}</span>;
};

const Navigation = () => {
  const { isDarkMode } = useTheme();
  const [open, setOpen] = useState(false);
  const [hover, setHover] = useState<number | null>(null);
  const [chapter, setChapter] = useState('');
  const [overPaper, setOverPaper] = useState(false);
  const thread = useRef<HTMLDivElement>(null);
  const curtain = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const echo = useRef<HTMLDivElement>(null);
  const tl = useRef<gsap.core.Timeline | null>(null);
  const reduce = useRef(false);

  // scroll thread, chapter label, adaptive ink
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    reduce.current = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const ctx = gsap.context(() => {
      gsap.fromTo(thread.current, { scaleX: 0 }, { scaleX: 1, ease: 'none', scrollTrigger: { trigger: document.documentElement, start: 'top top', end: 'bottom bottom', scrub: true } });
      LINKS.forEach((l) => {
        ScrollTrigger.create({ trigger: l.href, start: 'top 45%', end: 'bottom 45%', onToggle: (self) => { if (self.isActive) setChapter(l.chapter); else setChapter((c) => (c === l.chapter ? '' : c)); } });
      });
      ['#about', '#blog'].forEach((id) => {
        ScrollTrigger.create({ trigger: id, start: 'top 40px', end: 'bottom 40px', onToggle: (self) => setOverPaper(self.isActive) });
      });
    });
    return () => ctx.revert();
  }, []);

  // curtain timeline
  useEffect(() => {
    const el = curtain.current!;
    const items = el.querySelectorAll('[data-line]');
    const foot = el.querySelectorAll('[data-foot]');
    gsap.set(el, { clipPath: 'inset(0% 0% 100% 0%)', autoAlpha: 0 });
    gsap.set(items, { yPercent: 110 });
    const t = gsap.timeline({ paused: true });
    if (reduce.current) {
      t.to(el, { autoAlpha: 1, clipPath: 'inset(0% 0% 0% 0%)', duration: 0.01 }).fromTo(el, { opacity: 0 }, { opacity: 1, duration: 0.25 }, 0).set(items, { yPercent: 0 }).set(foot, { opacity: 1 });
    } else {
      t.set(el, { autoAlpha: 1 })
        .to(el, { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.85, ease: 'power4.inOut' })
        .to(items, { yPercent: 0, duration: 0.9, stagger: 0.07, ease: 'power4.out' }, '-=0.25')
        .fromTo(foot, { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.6, stagger: 0.08, ease: 'power3.out' }, '-=0.6');
    }
    tl.current = t;
    return () => { t.kill(); };
  }, []);

  const toggle = useCallback((next: boolean, then?: () => void) => {
    const t = tl.current; const el = curtain.current;
    if (!t || !el) return;
    setOpen(next);
    if (next) {
      window.__lenis?.stop();
      document.documentElement.style.overflow = 'hidden';
      t.timeScale(1).play();
      el.removeAttribute('inert');
      window.setTimeout(() => el.querySelector<HTMLElement>('a')?.focus({ preventScroll: true }), 500);
    } else {
      el.setAttribute('inert', '');
      const items = el.querySelectorAll('[data-line]');
      if (reduce.current) { t.timeScale(3).reverse(); }
      else {
        gsap.to(items, { yPercent: -40, opacity: 0, duration: 0.25, stagger: 0.03, ease: 'power2.in', onComplete: () => {
          t.timeScale(1.2).reverse();
          gsap.set(items, { opacity: 1 });
        } });
      }
      const done = reduce.current ? 300 : 1000;
      window.setTimeout(() => {
        document.documentElement.style.overflow = '';
        window.__lenis?.start();
        then?.();
        trigger.current?.focus({ preventScroll: true });
      }, done);
    }
  }, []);

  useEffect(() => { curtain.current?.setAttribute('inert', ''); }, []);

  // Escape + focus trap
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') { toggle(false); return; }
      if (e.key !== 'Tab') return;
      const nodes = [trigger.current, ...Array.from(curtain.current?.querySelectorAll<HTMLElement>('a[href]') ?? [])].filter(Boolean) as HTMLElement[];
      const i = nodes.indexOf(document.activeElement as HTMLElement);
      e.preventDefault();
      nodes[(i + (e.shiftKey ? -1 : 1) + nodes.length) % nodes.length]?.focus();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, toggle]);

  const jump = (e: React.MouseEvent, href: string) => {
    e.preventDefault();
    toggle(false, () => scrollTo(href));
  };

  // background echo parallax
  const onMove = (e: React.MouseEvent) => {
    if (reduce.current || !echo.current) return;
    gsap.to(echo.current, { x: (e.clientX / window.innerWidth - 0.5) * -40, y: (e.clientY / window.innerHeight - 0.5) * -30, duration: 1, ease: 'power3.out' });
  };

  // adaptive ink
  const paperInk = isDarkMode ? overPaper : !overPaper; // true => dark ink on a light ground
  const dark = !open && paperInk;
  const text = dark ? INK : PARCH;
  const accent = dark ? OX : GOLD;
  const hasHover = hover !== null;

  return (
    <>
      <header className="pointer-events-none fixed inset-x-0 top-0 z-50" style={{ color: text }}>
        <div ref={thread} className="absolute left-0 top-0 h-px w-full origin-left" style={{ background: GOLD, transform: 'scaleX(0)' }} />
        <div className="pointer-events-auto mx-auto flex max-w-[1600px] items-center justify-between px-6 py-5 transition-colors duration-300 md:px-10">
          <a
            href="#hero"
            aria-label="Back to top"
            onClick={(e) => { e.preventDefault(); if (open) toggle(false, () => scrollTo(0)); else scrollTo(0); }}
            className="group flex items-center gap-2 transition-colors duration-300"
          >
            <span className="font-heading text-[1.7rem] leading-none">T</span>
            <span className="inline-block transition-transform duration-500 group-hover:rotate-90" style={{ color: accent }}><FourStar className="h-[14px] w-[14px]" /></span>
          </a>

          <div
            aria-live="polite"
            className="absolute left-1/2 hidden -translate-x-1/2 text-[11px] uppercase tracking-[0.34em] transition-opacity duration-500 md:block"
            style={{ opacity: chapter && !open ? 0.85 : 0, color: accent }}
          >
            {chapter || ' '}
          </div>

          <div className="flex items-center gap-5">
            <ThemeToggle />
            <Magnetic strength={5}>
              <button
                ref={trigger}
                type="button"
                aria-expanded={open}
                aria-controls="site-index"
                onClick={() => toggle(!open)}
                className="flex items-center gap-2 text-[12px] uppercase tracking-[0.24em] transition-colors duration-300"
              >
                <span>{open ? 'Close' : 'Index'}</span>
                <span aria-hidden="true" className="inline-block transition-transform duration-500" style={{ transform: open ? 'rotate(45deg)' : 'none', color: accent }}>{open ? '✕' : '✦'}</span>
              </button>
            </Magnetic>
          </div>
        </div>
      </header>

      <div
        id="site-index"
        ref={curtain}
        role="dialog"
        aria-modal="true"
        aria-label="Site index"
        className="fixed inset-0 z-40 flex flex-col overflow-hidden"
        style={{ background: '#050505', color: PARCH, visibility: 'hidden' }}
        onMouseMove={onMove}
      >
        {/* atmosphere */}
        <div className="pointer-events-none absolute inset-0" style={{ background: `radial-gradient(ellipse at 100% 100%, ${OX}99, transparent 55%), radial-gradient(ellipse at 0% 0%, ${OX}55, transparent 45%)` }} />
        <svg className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.08] mix-blend-screen" aria-hidden="true">
          <filter id="curtain-grain"><feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="2" stitchTiles="stitch" /><feColorMatrix values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 0.9 0" /></filter>
          <rect width="100%" height="100%" filter="url(#curtain-grain)" />
        </svg>
        <Cobweb className="pointer-events-none absolute left-0 top-0 h-56 w-56 opacity-[0.12] md:h-80 md:w-80" />
        <Cobweb className="pointer-events-none absolute bottom-0 right-0 h-56 w-56 rotate-180 opacity-[0.12] md:h-80 md:w-80" />

        {/* background echo */}
        <div ref={echo} className="pointer-events-none absolute right-[4%] top-1/2 hidden h-[70vh] w-[34vw] -translate-y-1/2 md:block" aria-hidden="true">
          {LINKS.map((l, i) => (
            <div key={l.n} className="absolute inset-0 transition-opacity duration-700" style={{ opacity: hover === i ? 0.14 : 0 }}>
              {l.art ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={l.art} alt="" className="h-full w-full object-contain" style={{ filter: i === 0 || i === 2 ? 'invert(1) grayscale(0.4)' : undefined, mixBlendMode: 'screen' }} />
              ) : (
                <SunburstSeal className="h-full w-full" />
              )}
            </div>
          ))}
        </div>

        <nav className="relative z-10 flex flex-1 flex-col justify-center px-6 pt-20 md:px-16" aria-label="Sections">
          <ul className="border-t" style={{ borderColor: `${GOLD}40` }}>
            {LINKS.map((l, i) => {
              const active = hover === i;
              return (
                <li key={l.n} className="border-b" style={{ borderColor: `${GOLD}40` }}>
                  <a
                    href={l.href}
                    onClick={(e) => jump(e, l.href)}
                    onMouseEnter={() => setHover(i)}
                    onMouseLeave={() => setHover(null)}
                    onFocus={() => setHover(i)}
                    onBlur={() => setHover(null)}
                    className="flex items-baseline gap-5 py-3 transition-[opacity,transform,color] duration-500 md:gap-8 md:py-4"
                    style={{ opacity: hasHover && !active ? 0.25 : 1, transform: active ? 'translateX(14px)' : 'none', color: active ? GOLD : PARCH }}
                  >
                    <span className="w-10 text-[12px] uppercase tracking-[0.3em] transition-opacity duration-500 md:w-14" style={{ color: GOLD, opacity: active ? 1 : 0.4 }}>{l.n}</span>
                    <span className="block overflow-hidden pb-1">
                      <span data-line className="block font-heading uppercase leading-[1.05] tracking-tight" style={{ fontSize: 'clamp(2.5rem, 6vw, 5.5rem)' }}>{l.name}</span>
                    </span>
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="relative z-10 flex flex-col gap-3 px-6 pb-8 pt-4 text-[11px] uppercase tracking-[0.24em] md:flex-row md:items-center md:justify-between md:px-16" style={{ color: `${PARCH}CC` }}>
          <div data-foot className="flex flex-wrap items-center gap-x-3">
            <a className="hover:text-[#C8A97E]" href="https://github.com/Tiffany-kay" target="_blank" rel="noopener noreferrer">GitHub</a><span style={{ color: GOLD }}>✦</span>
            <a className="hover:text-[#C8A97E]" href="https://linkedin.com/in/tiffany-gathoni-51358b352" target="_blank" rel="noopener noreferrer">LinkedIn</a><span style={{ color: GOLD }}>✦</span>
            <a className="hover:text-[#C8A97E]" href="mailto:tiffanywanjiku69@gmail.com">Email</a>
          </div>
          <div data-foot style={{ color: GOLD }}>Open for commissions &amp; roles</div>
        </div>
      </div>
    </>
  );
};

const Cobweb = ({ className = '' }: { className?: string }) => (
  <svg viewBox="0 0 200 200" fill="none" stroke={GOLD} strokeWidth="0.6" className={className} aria-hidden="true">
    {[0, 15, 30, 45, 60, 75, 90].map((a) => {
      const r = (a * Math.PI) / 180;
      return <line key={a} x1="0" y1="0" x2={(Math.cos(r) * 200).toFixed(1)} y2={(Math.sin(r) * 200).toFixed(1)} />;
    })}
    {[30, 55, 85, 120, 160].map((r, k) => (
      <path key={r} d={`M${r} 0 ${[15, 30, 45, 60, 75, 90].map((a, j) => { const rad = (a * Math.PI) / 180; const rr = r * (j % 2 ? 0.93 : 0.99); return `Q${(Math.cos(rad - 0.13) * rr * 1.04).toFixed(1)} ${(Math.sin(rad - 0.13) * rr * 1.04).toFixed(1)} ${(Math.cos(rad) * rr).toFixed(1)} ${(Math.sin(rad) * rr).toFixed(1)}`; }).join(' ')}`} opacity={1 - k * 0.1} />
    ))}
  </svg>
);

export default Navigation;
