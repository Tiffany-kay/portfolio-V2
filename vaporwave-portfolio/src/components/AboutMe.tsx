import WarpText from './WarpText';
import Image from 'next/image';
import { useTheme } from '@/contexts/ThemeContext';
import ArchFrame from './ArchFrame';
import { Reveal } from './Shimmer';
import { DrawOnScroll } from './Motion';
import { Wildflower, Moth, Topo, FourStar } from './Ornaments';

const AboutMe = () => {
  const { isDarkMode } = useTheme();
  return (
    <section className={`section-pad relative shadow-[0_-30px_60px_rgba(0,0,0,0.55)] overflow-hidden soft-edges ${isDarkMode ? 'tone-paper' : 'tone-night'}`} style={{ background: 'var(--bg)' }}>
      <DrawOnScroll className="pointer-events-none absolute -right-20 top-10 w-[560px] opacity-40"><Topo className="w-full" /></DrawOnScroll>
      <div className="wrap relative grid items-center gap-16 md:grid-cols-12">
        <Reveal className="md:col-span-4">
          <div className="relative mx-auto max-w-[280px]">
            <ArchFrame keyhole className="aspect-[3/4.2]" offset={24}>
              <Image src="/assets/inked-rose.jpg" alt="Hand-inked gothic rose" fill sizes="280px" className="object-cover opacity-55 mix-blend-multiply" />
            </ArchFrame>
            <Wildflower className="absolute -bottom-6 -left-12 h-32 w-20" />
            <Moth className="drift absolute -right-12 top-6 h-16 w-20" />
          </div>
        </Reveal>

        <div className="md:col-span-8">
          <Reveal>
            <div className="label-script mb-3">the tale so far</div>
            <h2 className="section-title thorn-title"><WarpText as="span" className="!font-[inherit]" strength={4}>Origin Lore</WarpText></h2>
          </Reveal>
          <Reveal delay={0.15}>
            <div className="mt-10 max-w-2xl space-y-6 text-lg leading-relaxed">
              <p className="first-letter:float-left first-letter:mr-3 first-letter:font-heading first-letter:text-7xl first-letter:leading-[0.8]">
                Dynamic and driven tech sorceress with a passion for building stylish digital experiences. I specialize in frontend development using React, TailwindCSS, and TypeScript&mdash;and I&apos;m slowly mastering backend sorcery with Flask, Node, and Django.
              </p>
              <p>
                I&apos;ve tutored beginners, built eCommerce platforms, and created IoT projects like Smart Waste Detection systems. Currently working on a Gen Z fashion app called Drip Check and obsessed with AI-driven design.
              </p>
              <p className="flex items-start gap-4 border-t pt-6 font-heading text-3xl italic leading-snug" style={{ borderColor: 'var(--line)' }}>
                <FourStar className="mt-2 h-5 w-5 shrink-0" />
                Desperation isn&apos;t weakness. It&apos;s a spark. And I&apos;m here to set the web ablaze.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default AboutMe;
