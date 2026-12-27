import { useEffect, useRef } from 'react';
import { Reveal } from './Shimmer';
import WarpText from './WarpText';
import ContourWave from './ContourWave';
import { Magnetic } from './Motion';
import { SunburstSeal, FourStar, Sprig } from './Ornaments';

const BASE = 12; // deg/sec  (30s per turn)
const FAST = 150;

const Contact = () => {
  const seal = useRef<HTMLDivElement>(null);
  const target = useRef(BASE);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let raf = 0, last = performance.now(), speed = BASE, deg = 0;
    const loop = (now: number) => {
      const dt = (now - last) / 1000; last = now;
      speed += (target.current - speed) * Math.min(1, dt * 3);
      deg = (deg + speed * dt) % 360;
      if (seal.current) seal.current.style.transform = `rotate(${deg}deg)`;
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <section className="tone-oxblood soft-edges section-pad relative overflow-hidden text-center">
      <ContourWave />
      <Sprig className="pointer-events-none absolute -left-6 bottom-0 hidden h-72 opacity-25 md:block" />
      <Sprig className="pointer-events-none absolute -right-6 bottom-0 hidden h-72 scale-x-[-1] opacity-25 md:block" />
      <div className="wrap relative flex flex-col items-center">
        <div ref={seal} className="mb-10 h-28 w-28"><SunburstSeal className="h-full w-full" label="SUMMONING CIRCLE · " /></div>
        <Reveal>
          <div className="label-script mb-3">send word</div>
          <h2 className="thorn-title text-[clamp(3rem,9vw,7rem)]">
            <WarpText as="span" className="!font-[inherit]" strength={6}>Summoning Circle</WarpText>
          </h2>
          <p className="mx-auto mt-8 max-w-lg font-heading text-2xl leading-snug">
            Need a pixel witch for your next spell? Whether it&apos;s a website, a collab, or just a vibe check &mdash; I&apos;m one incantation away.
          </p>
        </Reveal>
        <Reveal delay={0.2} className="mt-12 flex flex-wrap items-center justify-center gap-4">
          <Magnetic>
            <a
              href="mailto:tiffanywanjiku69@gmail.com"
              className="btn btn-solid glint"
              onMouseEnter={() => (target.current = FAST)}
              onMouseLeave={() => (target.current = BASE)}
              onFocus={() => (target.current = FAST)}
              onBlur={() => (target.current = BASE)}
            >
              Send an Email
            </a>
          </Magnetic>
          <Magnetic><a href="https://github.com/Tiffany-kay" target="_blank" rel="noopener noreferrer" className="btn glint">GitHub</a></Magnetic>
          <Magnetic><a href="https://www.linkedin.com/in/tiffany-gathoni-51358b352" target="_blank" rel="noopener noreferrer" className="btn glint">LinkedIn</a></Magnetic>
        </Reveal>
        <FourStar className="twinkle mt-14 h-6 w-6" />
      </div>
    </section>
  );
};

export default Contact;
