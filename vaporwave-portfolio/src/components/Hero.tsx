import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { useTheme } from '@/contexts/ThemeContext';
import { motion, useScroll, useTransform, useMotionValueEvent } from 'framer-motion';
import WarpText from './WarpText';
import { Magnetic } from './Motion';
import { FourStar, Moth, MoonPhases, OrbitalRings, SunburstSeal } from './Ornaments';

const ease = [0.16, 1, 0.3, 1] as const;

/** Masked line reveal: text slides up out of an overflow-hidden slot */
const MaskLine = ({ children, delay = 0, className = '', onDone }: { children: React.ReactNode; delay?: number; className?: string; onDone?: () => void }) => (
  <span className={`line-mask ${className}`}>
    <motion.span className="block" initial={{ y: '110%' }} animate={{ y: '0%' }} transition={{ duration: 1.1, delay, ease }} onAnimationComplete={onDone}>
      {children}
    </motion.span>
  </span>
);

const Hero = () => {
  const { isDarkMode } = useTheme();
  const slot = useRef<HTMLDivElement>(null);
  const veil = useRef<HTMLDivElement>(null);
  const [box, setBox] = useState<{ l: number; t: number; w: number } | null>(null);
  const ref = useRef<HTMLElement>(null);
  // The hero is pinned while the parchment slides over it, so track page scroll, not the section's own position.
  const { scrollY } = useScroll();
  const scrollYProgress = useTransform(scrollY, (v) => Math.min(1, v / (typeof window !== 'undefined' ? window.innerHeight : 900)));
  const [, setTitleIn] = useState(false);
  const [gone, setGone] = useState(false);
  // melt: 0..1 over the first ~60% of the parchment's rise
  const melt = useTransform(scrollYProgress, [0, 0.6], [0, 1]);
  const meltY = useTransform(scrollYProgress, [0, 0.5], [0, 140]);
  const meltScaleY = useTransform(scrollYProgress, [0, 0.5], [1, 1.28]);
  // the ink copy (drawn over the parchment) lingers, then soaks away
  const inkOpacity = useTransform(scrollYProgress, [0.42, 0.7], [1, 0]);
  const bioFade = useTransform(scrollYProgress, [0, 0.22], [1, 0]);
  const webFade = useTransform(scrollYProgress, [0, 0.35], [1, 0]);
  const sealRotate = useTransform(scrollYProgress, [0, 1], [0, 180]);
  const ringsY = useTransform(scrollYProgress, [0, 1], [0, -140]);
  const mothY = useTransform(scrollYProgress, [0, 1], [0, -90]);
  const [lit, setLit] = useState(0);
  // where the parchment's top edge is, in viewport px: the ink copy only shows below it
  const placeEdge = () => {
    const el = document.getElementById('about');
    if (el && veil.current) veil.current.style.setProperty('--edge', `${Math.max(0, el.getBoundingClientRect().top)}px`);
  };
  useMotionValueEvent(scrollY, 'change', placeEdge);
  useEffect(() => {
    const measure = () => {
      if (!slot.current) return;
      const r = slot.current.getBoundingClientRect();
      // hero is pinned, so its slot sits in the same place for the whole melt
      setBox({ l: r.left, t: r.top, w: r.width });
      placeEdge();
    };
    const id = window.setTimeout(measure, 1600);
    window.addEventListener('resize', measure);
    return () => { window.clearTimeout(id); window.removeEventListener('resize', measure); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  useMotionValueEvent(scrollYProgress, 'change', (p) => {
    setLit(Math.min(5, Math.floor(p * 7)));
    setGone(p >= 1);
  });

  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  /* eslint-disable @next/next/no-img-element */
  const wordmark = 'pointer-events-none block h-auto w-full select-none';

  // bio, quote, buttons and links: rendered once in flow on phones, once in a layer above the flower on desktop
  const bio = (
    <div className="relative flex w-full flex-col items-center">
      <div aria-hidden="true" className="pointer-events-none absolute -inset-x-[20%] -inset-y-10 bg-[radial-gradient(ellipse_at_center,rgba(0,0,0,0.75)_0%,transparent_70%)]" />
      <div className="relative mx-auto max-w-2xl">
        <MaskLine delay={0.55}>
          <p className="font-heading text-lg leading-snug md:text-xl">
            Frontend Developer &middot; AI enthusiast and developer &middot; Cloud Professional under Training &middot; Tech Alchemist &middot; Digital Dreamer
          </p>
        </MaskLine>
        <MaskLine delay={0.7} className="mt-3"><p className="italic" style={{ color: 'var(--muted)' }}>&ldquo;Code like a rebel, dream like a poet.&rdquo;</p></MaskLine>

        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.0, duration: 0.9, ease }}>
          <div className="pointer-events-auto mt-6 flex flex-wrap justify-center gap-4">
            <Magnetic><a href="mailto:tiffanywanjiku69@gmail.com" className="btn btn-solid glint">Hire Me</a></Magnetic>
            <Magnetic><a href="/Tiffany-Gathoni-Resume.pdf" target="_blank" rel="noopener noreferrer" className="btn glint">View Resume</a></Magnetic>
            <Magnetic><a href="#projects" className="btn glint">View Projects</a></Magnetic>
          </div>
          <div className="pointer-events-auto mt-6 flex flex-wrap items-center justify-center gap-x-8 gap-y-2">
            {[
              ['GitHub', 'https://github.com/Tiffany-kay'],
              ['LinkedIn', 'https://linkedin.com/in/tiffany-gathoni-51358b352'],
              ['Twitter', 'https://twitter.com/tifkayq'],
            ].map(([name, href]) => (
              <a key={name} href={href} target="_blank" rel="noopener noreferrer" className="link-line label-caps !text-[var(--ink)] pb-1">{name}</a>
            ))}
          </div>
        </motion.div>
        <MoonPhases lit={lit} className="mx-auto mt-8 h-6 w-56" />
      </div>
    </div>
  );

  return (
  <>
  <section ref={ref} style={{ visibility: gone ? 'hidden' : 'visible' }} className="relative flex min-h-screen flex-col items-center justify-end overflow-hidden px-6 pb-16 pt-28 text-center md:px-12">
    <motion.div style={{ y: ringsY, opacity: webFade }} className="pointer-events-none absolute -right-48 top-10 h-[640px] w-[640px]">
      <OrbitalRings className="spin-slow h-full w-full opacity-20" />
    </motion.div>
    <motion.div style={{ y: mothY }} className="pointer-events-none absolute left-[8%] top-[22%] hidden h-20 w-24 md:block">
      <Moth className="drift h-full w-full" />
    </motion.div>
    <FourStar className="twinkle pointer-events-none absolute right-[14%] top-[30%] h-7 w-7" />
    <motion.div style={{ rotate: sealRotate }} className="pointer-events-none absolute bottom-10 right-6 hidden h-28 w-28 opacity-80 md:block">
      <SunburstSeal className="h-full w-full" />
    </motion.div>

    {/* wordmark layer: sits behind the flower */}
    <div className="relative z-10 flex w-full flex-col items-center md:absolute md:inset-x-0 md:top-[5vh] md:-translate-y-6 md:px-12">
      <motion.div style={{ opacity: bioFade }}><MaskLine className="mb-1"><span className="label-script block">a frontend sorceress &amp; cloud apprentice</span></MaskLine></motion.div>
      <div ref={slot} className="w-[94vw] max-w-[1500px]">
        <motion.h1 className="origin-top" style={{ y: meltY, scaleY: meltScaleY }}>
          <span className="sr-only">Tiffany Gathoni</span>
          <motion.span initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.3, delay: 0.1, ease }} className="block" onAnimationComplete={() => setTitleIn(true)}>
            <WarpText as="span" className={`${wordmark} !block`} strength={7} melt={melt}>
              <img src="/assets/tiffany-wordmark.webp" alt="" aria-hidden="true" className={wordmark} draggable={false} />
            </WarpText>
          </motion.span>
        </motion.h1>
      </div>
      <MaskLine delay={0.35} className="-mt-8"><span className="label-caps block !tracking-[0.5em]" aria-hidden="true">Gathoni</span></MaskLine>
    </div>

    <div className="relative z-10 mt-8 w-full md:hidden">{bio}</div>
  </section>
  {/* desktop: bio layer sits in front of the flower, below the bloom */}
  {mounted && createPortal(
    <motion.div
      aria-hidden={gone}
      className="pointer-events-none fixed inset-x-0 bottom-0 z-[2] hidden justify-center px-12 pb-12 md:flex"
      style={{ visibility: gone ? 'hidden' : 'visible', opacity: bioFade }}
    >
      {bio}
    </motion.div>,
    document.body,
  )}
  {isDarkMode && box && typeof document !== 'undefined' && createPortal(
    <div
      ref={veil}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[30] hidden md:block"
      style={{
        ['--edge' as string]: '100vh',
        WebkitMaskImage: 'linear-gradient(to bottom, transparent var(--edge), #000 calc(var(--edge) + 80px))',
        maskImage: 'linear-gradient(to bottom, transparent var(--edge), #000 calc(var(--edge) + 80px))',
      }}
    >
      <div className="absolute text-center" style={{ left: box.l, top: box.t, width: box.w }}>
        <motion.div className="origin-top" style={{ y: meltY, scaleY: meltScaleY, opacity: inkOpacity }}>
          <WarpText as="span" className={`${wordmark} !block`} strength={7} melt={melt}>
            <img src="/assets/tiffany-wordmark.webp" alt="" className={wordmark} style={{ filter: 'invert(1)', mixBlendMode: 'multiply' }} draggable={false} />
          </WarpText>
        </motion.div>
      </div>
    </div>,
    document.body,
  )}
  </>
  );
};

export default Hero;
