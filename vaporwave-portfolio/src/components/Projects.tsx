import WarpText from './WarpText';
import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Magnetic } from './Motion';
import { pulseFlower } from './flowerEvents';
import { FourStar, Moth, Wildflower, SunburstSeal, MoonPhases } from './Ornaments';

const projects = [
	{
		title: 'Drip Check',
		description: 'Gen Z fashion rating app using AI and vibes.',
		tech: ['Next.js', 'TailwindCSS', 'Firebase', 'AI/ML'],
		confession: 'Nearly cried building this. Worth it.',
		github: 'https://github.com/PrudenceGikundi/DripCheck',
		demo: '#',
		status: 'In Progress',
	},
	{
		title: 'AkiliNgori',
		description: 'Mental health platform for digital sorceresses.',
		tech: ['React', 'Typeform', 'Framer Motion'],
		confession: 'Built in a coffee-fueled trance.',
		github: 'https://github.com/MentalBaddie/mental-baddie-web',
		demo: 'https://mental-baddie.web.app/',
		status: 'Live',
	},
	{
		title: 'Smart Waste Detection',
		description: 'IoT system for intelligent waste management.',
		tech: ['Arduino', 'Python', 'Flask', 'IoT'],
		confession: 'Sensors and code living in harmony.',
		github: 'https://github.com/Tiffany-kay/smart-waste-detection',
		demo: '#',
		status: 'Completed',
	},
	{
		title: 'Portfolio V2',
		description: 'This very portfolio, built with React and Framer Motion.',
		tech: ['React', 'Framer Motion', 'TailwindCSS'],
		confession: 'Built this to procrastinate on real work.',
		github: 'https://github.com/Tiffany-kay/portfolio-V2.git',
		demo: 'https://portfolio-v2-kzqx.vercel.app/',
		status: 'Live',
	},
	{
		title: 'E-Commerce Platform',
		description: 'Full-stack e-commerce site.',
		tech: ['React', '(Javascript, CSS)'],
		confession: 'Spent more time styling than coding.',
		github: 'https://github.com/Tiffany-kay/commerce1.git',
		demo: 'https://commerce-orcin-three-89.vercel.app/',
		status: 'Completed',
	},
];

const motifs = [FourStar, Moth, Wildflower, SunburstSeal, MoonPhases];
const roman = ['I', 'II', 'III', 'IV', 'V'];
const GOLD = '#C8A97E';
const IVORY = '#EAE3D2';
const GRAIN = "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 1  0 0 0 0 0.9  0 0 0 0 0.75  0 0 0 0.5 0'/></filter><rect width='160' height='160' filter='url(%23n)'/></svg>\")";

const slotY = [34, 10, 0, 10, 34];
const slotRot = [-5, -1.5, 0, 1.5, 5];
const stackRot = [-2, 1.2, -0.8, 2, 0];

const Projects = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const rowRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const dealt = useRef(false);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const section = sectionRef.current;
    const row = rowRef.current;
    const stage = stageRef.current;
    if (!section || !row || !stage) return;
    const q = gsap.utils.selector(section);
    const cards = q('.tcard') as HTMLElement[];

    const mm = gsap.matchMedia();

    mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
      gsap.set(cards, { transformOrigin: '50% 50%' });
      const tl = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: {
          trigger: section, start: 'top top', end: '+=2200', pin: true, scrub: 1.2,
          anticipatePin: 1, invalidateOnRefresh: true,
          onUpdate: (self) => { dealt.current = self.progress > 0.86; },
        },
      });
      // initial: face-down deck at the centre of the table
      gsap.set(q('.tflip'), { rotateY: 180 });
      tl.fromTo(stage, { rotateX: 12 }, { rotateX: 0, duration: 45, ease: 'power2.out' }, 0);
      // Beat 1 — the deal
      cards.forEach((el, i) => {
        tl.fromTo(el, {
          x: () => row.clientWidth / 2 - (el.offsetLeft + el.offsetWidth / 2),
          y: i * 2, rotateZ: stackRot[i], scale: 1,
        }, {
          x: 0, y: slotY[i], rotateZ: slotRot[i], duration: 28, ease: 'power3.out',
        }, i * 3.6);
      });
      // Beat 2 — staggered flip
      cards.forEach((el, i) => {
        const at = 46 + i * 6;
        const tilt = el.querySelector('.ttilt');
        const flip = el.querySelector('.tflip');
        const sheen = el.querySelector('.tsheen');
        tl.to(tilt, { y: -24, scale: 1.04, duration: 6, ease: 'power2.out' }, at);
        tl.to(flip, { rotateY: 0, duration: 14, ease: 'power2.inOut' }, at);
        tl.fromTo(sheen, { xPercent: -140, opacity: 1 }, { xPercent: 140, duration: 9, ease: 'power1.inOut' }, at + 6);
        tl.set(sheen, { opacity: 0 }, at + 15.5);
        tl.to(tilt, { y: 0, scale: 1, duration: 7, ease: 'power2.in' }, at + 8);
        tl.call(() => pulseFlower({ type: 'flip', direction: 1 }), undefined, at + 7);
      });
      // Beat 3 — hold
      tl.to({}, { duration: 15 }, 85);
      return () => { dealt.current = false; };
    });

    mm.add('(max-width: 1023px) and (prefers-reduced-motion: no-preference)', () => {
      cards.forEach((el) => {
        const flip = el.querySelector('.tflip');
        const sheen = el.querySelector('.tsheen');
        gsap.set(flip, { rotateY: 180 });
        const t = gsap.timeline({
          scrollTrigger: { trigger: el, start: 'top 92%', end: 'top 38%', scrub: 0.8 },
        });
        t.fromTo(el, { y: 90, opacity: 0.2 }, { y: 0, opacity: 1, duration: 0.5, ease: 'power3.out' }, 0);
        t.to(flip, { rotateY: 0, duration: 0.7, ease: 'power2.inOut' }, 0.3);
        t.fromTo(sheen, { xPercent: -140, opacity: 1 }, { xPercent: 140, duration: 0.4 }, 0.55);
        t.set(sheen, { opacity: 0 }, 1.02);
      });
    });

    mm.add('(prefers-reduced-motion: reduce)', () => {
      gsap.set(q('.tflip'), { rotateY: 0 });
      gsap.set(q('.tsheen'), { opacity: 0 });
      dealt.current = true;
    });

    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener('load', refresh);
    return () => { window.removeEventListener('load', refresh); mm.revert(); };
  }, []);

  const enter = (i: number) => {
    if (!dealt.current || !sectionRef.current) return;
    const all = sectionRef.current.querySelectorAll<HTMLElement>('.tcard');
    all.forEach((el, k) => {
      const hov = el.querySelector('.thover');
      if (k === i) {
        el.style.zIndex = '30';
        gsap.to(hov, { y: -18, scale: 1.18, rotateZ: -slotRot[k], opacity: 1, duration: 0.5, ease: 'power3.out', overwrite: 'auto' });
      } else {
        el.style.zIndex = String(k);
        gsap.to(hov, { y: 0, scale: 1, rotateZ: 0, opacity: 0.65, duration: 0.5, ease: 'power3.out', overwrite: 'auto' });
      }
    });
    pulseFlower({ type: 'hover' });
  };
  const leave = () => {
    if (!sectionRef.current) return;
    sectionRef.current.querySelectorAll<HTMLElement>('.tcard').forEach((el, k) => {
      el.style.zIndex = String(k);
      gsap.to(el.querySelector('.thover'), { y: 0, scale: 1, rotateZ: 0, opacity: 1, duration: 0.6, ease: 'power3.out', overwrite: 'auto' });
      gsap.to(el.querySelector('.ttilt'), { rotateX: 0, rotateY: 0, duration: 0.6, ease: 'power3.out' });
    });
  };
  const move = (e: React.MouseEvent<HTMLElement>, i: number) => {
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    el.style.setProperty('--sx', `${(px + 0.5) * 100}%`);
    if (!dealt.current) return;
    gsap.to(el.querySelector('.ttilt'), { rotateY: px * 12, rotateX: -py * 12, duration: 0.4, ease: 'power2.out', overwrite: 'auto' });
    void i;
  };

  return (
    <section ref={sectionRef} className="tone-forest bg-clear relative h-auto overflow-hidden px-6 py-20 lg:flex lg:h-[100svh] lg:flex-col lg:py-0">
      <div className="wrap w-full lg:flex lg:h-full lg:flex-col lg:justify-center">
        <div className="mb-10 lg:mb-[3svh]">
          <div className="label-script mb-2">curiosities &amp; relics</div>
          <h2 className="section-title thorn-title"><WarpText as="span" className="!font-[inherit]" strength={4}>Digital Artifacts</WarpText></h2>
        </div>
        <div className="lg:[perspective:1400px]">
          <div ref={stageRef} className="[transform-origin:50%_100%]">
            <div ref={rowRef} className="relative flex flex-col items-center gap-14 lg:flex-row lg:justify-center lg:gap-[1.2vw]" onMouseLeave={leave}>
              {projects.map((project, i) => {
                const Motif = motifs[i % motifs.length];
                return (
                  <div key={project.title} className="tcard relative w-[min(340px,84vw)] will-change-transform lg:w-[min(16.5vw,34svh)]" style={{ zIndex: i }} data-i={i}>
                    <div className="thover group" style={{ perspective: 1400 }} onMouseEnter={() => enter(i)} onMouseMove={(e) => move(e, i)}>
                      <div className="ttilt [transform-style:preserve-3d]">
                        <div className="tflip relative aspect-[2/3] w-full [transform-style:preserve-3d]">
                          {/* BACK */}
                          <div className="absolute inset-0 overflow-hidden" style={{ backfaceVisibility: 'hidden', WebkitBackfaceVisibility: 'hidden', transform: 'rotateY(180deg)', background: '#070606' }}>
                            <div className="absolute inset-0 opacity-[0.12]" style={{ backgroundImage: GRAIN }} />
                            <div className="absolute inset-[3.5%] border" style={{ borderColor: 'rgba(200,169,126,0.7)' }} />
                            <div className="absolute inset-[5.5%] border" style={{ borderColor: 'rgba(200,169,126,0.28)' }} />
                            <svg viewBox="0 0 200 200" className="absolute left-1/2 top-1/2 w-[58%] -translate-x-1/2 -translate-y-1/2" fill="none" stroke={GOLD} strokeWidth="1" aria-hidden="true">
                              <circle cx="100" cy="100" r="46" />
                              <circle cx="100" cy="100" r="62" strokeOpacity="0.5" />
                              <circle cx="100" cy="100" r="88" strokeOpacity="0.3" />
                              {Array.from({ length: 16 }).map((_, k) => {
                                const a = (k * Math.PI * 2) / 16;
                                return <line key={k} x1={100 + Math.cos(a) * 50} y1={100 + Math.sin(a) * 50} x2={100 + Math.cos(a) * (k % 2 ? 60 : 74)} y2={100 + Math.sin(a) * (k % 2 ? 60 : 74)} />;
                              })}
                              <path d="M120 100a22 22 0 1 1-22-22 17 17 0 0 0 22 22z" fill={GOLD} fillOpacity="0.85" stroke="none" />
                            </svg>
                          </div>
                          {/* FRONT */}
                          <div className="absolute inset-0 overflow-hidden" style={{ backfaceVisibility: 'hidden', WebkitBackfaceVisibility: 'hidden', containerType: 'inline-size', background: '#070606' }}>
                            <div className="absolute inset-0 opacity-[0.1]" style={{ backgroundImage: GRAIN }} />
                            <div className="absolute inset-0" style={{ background: 'radial-gradient(120% 70% at 0% 100%, rgba(90,26,34,0.35), transparent 60%), radial-gradient(90% 60% at 100% 0%, rgba(200,169,126,0.10), transparent 60%)' }} />
                            <div className="absolute left-0 right-0 text-center font-heading" style={{ top: '12.4%', fontSize: '5cqw', letterSpacing: '0.3em', color: GOLD }}>{roman[i]}</div>
                            <div className="absolute overflow-hidden" style={{ left: '21%', right: '21%', top: '18%', height: '45%', borderRadius: '50% 50% 0 0 / 28% 28% 0 0', background: 'radial-gradient(70% 60% at 50% 55%, rgba(200,169,126,0.16), #050404 75%)' }}>
                              <div className="absolute inset-0 flex items-center justify-center opacity-70" style={{ color: GOLD }}>
                                <Motif className={i % 5 === 4 ? 'w-[46%]' : 'w-[38%]'} />
                              </div>
                              <div className="absolute inset-0" style={{ background: 'radial-gradient(circle at 50% 50%, transparent 30%, rgba(0,0,0,0.7))' }} />
                              <div className="absolute bottom-[6%] left-0 right-0 text-center font-heading uppercase" style={{ fontSize: '2.6cqw', letterSpacing: '0.25em', color: project.status === 'Live' ? 'var(--sage)' : IVORY, opacity: 0.8 }}>{project.status}</div>
                            </div>
                            <div className="absolute flex flex-col items-center text-center" style={{ left: '14%', right: '14%', top: '72%', bottom: '8%' }}>
                              <h3 className="font-heading leading-tight" style={{ fontSize: '6.4cqw', color: IVORY }}>{project.title}</h3>
                              <p className="mt-[1.2cqw] line-clamp-2" style={{ fontSize: '3.3cqw', lineHeight: 1.35, color: 'rgba(234,227,210,0.7)' }}>{project.description}</p>
                              <div className="mt-[1.6cqw] w-full border-y py-[1cqw] font-heading uppercase" style={{ fontSize: '2.4cqw', letterSpacing: '0.12em', color: GOLD, borderColor: 'rgba(200,169,126,0.35)' }}>
                                {project.tech.slice(0, 3).join(' ✦ ')}
                              </div>
                              <div className="mt-auto flex gap-[2cqw]">
                                <Magnetic><a href={project.github} target="_blank" rel="noopener noreferrer" className="border font-heading uppercase" style={{ fontSize: '2.6cqw', letterSpacing: '0.2em', padding: '1.4cqw 3.4cqw', borderColor: 'rgba(200,169,126,0.5)', color: IVORY }}>GitHub</a></Magnetic>
                                <Magnetic><a href={project.demo} target={project.demo.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer" className="border font-heading uppercase" style={{ fontSize: '2.6cqw', letterSpacing: '0.2em', padding: '1.4cqw 3.4cqw', borderColor: GOLD, background: 'rgba(200,169,126,0.14)', color: IVORY }}>Live Demo</a></Magnetic>
                              </div>
                            </div>
                            {/* frame */}
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img src="/assets/tarot-card-frame.jpg" alt="" aria-hidden="true" draggable={false} className="pointer-events-none absolute inset-0 z-20 h-full w-full object-contain" style={{ mixBlendMode: 'screen' }} />
                            {/* foil sheen */}
                            <div className="tsheen pointer-events-none absolute inset-0 z-30 opacity-0" style={{ background: 'linear-gradient(115deg, transparent 30%, rgba(200,169,126,0.22) 48%, rgba(234,227,210,0.18) 52%, transparent 70%)' }} />
                            <div className="pointer-events-none absolute inset-0 z-30 opacity-0 transition-opacity duration-300 group-hover:opacity-100" style={{ background: 'radial-gradient(60% 40% at var(--sx,50%) 30%, rgba(200,169,126,0.14), transparent)' }} />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;
