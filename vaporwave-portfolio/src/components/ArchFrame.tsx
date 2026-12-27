import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { useRef } from 'react';

/** Tall arched frame with a gently parallaxing inner layer. */
const ArchFrame = ({
  children, className = '', keyhole = false, offset = 30,
}: { children: React.ReactNode; className?: string; keyhole?: boolean; offset?: number }) => {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], [offset, -offset]);

  return (
    <div ref={ref} className={`relative ${className}`}>
      {/* outer hairline arch */}
      <div className={`absolute -inset-3 border ${keyhole ? 'keyhole' : 'arch'}`} style={{ borderColor: 'var(--line)' }} />
      <div className={`relative w-full h-full overflow-hidden border ${keyhole ? 'keyhole' : 'arch'}`} style={{ borderColor: 'var(--line-strong)' }}>
        <motion.div className="absolute inset-[-8%]" style={reduce ? undefined : { y }}>
          {children}
        </motion.div>
      </div>
    </div>
  );
};

export default ArchFrame;
