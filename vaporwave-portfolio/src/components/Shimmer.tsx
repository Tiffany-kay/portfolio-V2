import WarpText from './WarpText';
import { motion, useReducedMotion } from 'framer-motion';
import { FourStar } from './Ornaments';

/** Stardust shimmer sweep used between sections. */
export const ShimmerDivider = () => {
  const reduce = useReducedMotion();
  return (
    <div className="relative h-px w-full overflow-visible" style={{ background: 'var(--line)' }} aria-hidden="true">
      <motion.div
        className="absolute inset-y-0 left-0 w-full"
        style={{ background: 'linear-gradient(90deg, transparent, var(--gold), transparent)', height: 1 }}
        initial={{ x: '-100%', opacity: 0 }}
        whileInView={reduce ? { x: 0, opacity: 0.6 } : { x: '100%', opacity: [0, 1, 0] }}
        viewport={{ once: true, margin: '-10%' }}
        transition={{ duration: 1.8, ease: 'easeInOut' }}
      />
      <div className="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2 px-3" style={{ background: 'var(--bg)' }}>
        <FourStar className="w-4 h-4 twinkle" />
      </div>
    </div>
  );
};

/** Fade + soft blur reveal, like dust settling. */
export const Reveal = ({
  children, delay = 0, className = '',
}: { children: React.ReactNode; delay?: number; className?: string }) => {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y: 24, filter: 'blur(6px)' }}
      whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      viewport={{ once: true, margin: '-8%' }}
      transition={{ duration: 1, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
};

export const SectionHead = ({
  script, title, note, warp = false,
}: { script: string; title: React.ReactNode; note?: string; warp?: boolean }) => (
  <Reveal className="mb-14 md:mb-20">
    <div className="label-script mb-3">{script}</div>
    <h2 className="section-title thorn-title"><WarpText as="span" className="!font-[inherit]" strength={4}>{title}</WarpText></h2>
    {note && <p className="mt-5 max-w-xl italic font-heading text-xl" style={{ color: 'var(--muted)' }}>{note}</p>}
  </Reveal>
);
