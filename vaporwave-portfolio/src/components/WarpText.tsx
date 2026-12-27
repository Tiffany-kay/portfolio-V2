import { useEffect, useId, useRef } from 'react';
import type { MotionValue } from 'framer-motion';

/**
 * Bold display type with a kinetic warp. The distortion drifts slowly at rest
 * and surges while hovered. Use sparingly: hero + a few key titles.
 */
const WarpText = ({
  children, as: Tag = 'span', className = '', strength = 5, idle = true, melt,
}: {
  children: React.ReactNode;
  as?: 'span' | 'h1' | 'h2' | 'h3';
  className?: string;
  strength?: number;
  idle?: boolean;
  /** 0 = rest/hover wobble, 1 = fully melted. Ramps the SAME filter node (rest 0 -> hover ~12 -> melt 95). */
  melt?: MotionValue<number>;
}) => {
  const id = useId().replace(/:/g, '');
  const turb = useRef<SVGFETurbulenceElement>(null);
  const disp = useRef<SVGFEDisplacementMapElement>(null);
  const blur = useRef<SVGFEGaussianBlurElement>(null);
  const hover = useRef(false);

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let raf = 0, t = 0, cur = idle ? strength * 0.5 : 0;
    const loop = () => {
      t += 0.012;
      const target = hover.current ? strength * 3.2 : idle ? strength * 0.5 : 0;
      cur += (target - cur) * 0.08;
      const m = melt ? Math.min(1, Math.max(0, melt.get())) : 0;
      const bf = 0.008 + Math.sin(t) * 0.002;
      // melt pulls the noise toward tall drip streaks (0.015 x 0.04)
      const fx = bf + (0.015 - bf) * m, fy = bf * 3.4 + (0.04 - bf * 3.4) * m;
      turb.current?.setAttribute('baseFrequency', `${fx} ${fy}`);
      disp.current?.setAttribute('scale', String(cur * (1 - m) + 95 * m));
      blur.current?.setAttribute('stdDeviation', String(m * m * 2.5));
      if (!reduce || melt) raf = requestAnimationFrame(loop);
    };
    loop();
    return () => cancelAnimationFrame(raf);
  }, [strength, idle, melt]);

  return (
    <Tag
      className={`font-display inline-block ${className}`}
      style={{ filter: `url(#warp-${id})` }}
      onMouseEnter={() => (hover.current = true)}
      onMouseLeave={() => (hover.current = false)}
    >
      <svg width="0" height="0" className="absolute" aria-hidden="true">
        <filter id={`warp-${id}`} x="-10%" y="-10%" width="120%" height="180%">
          <feTurbulence ref={turb} type="fractalNoise" baseFrequency="0.008 0.027" numOctaves="2" seed="3" result="n" />
          <feDisplacementMap ref={disp} in="SourceGraphic" in2="n" scale={strength * 0.5} xChannelSelector="R" yChannelSelector="G" result="d" />
          <feGaussianBlur ref={blur} in="d" stdDeviation="0" />
        </filter>
      </svg>
      {children}
    </Tag>
  );
};

export default WarpText;
