import { useEffect, useRef, useState } from 'react';
import { pulseFlower } from './flowerEvents';
import { Reveal, SectionHead } from './Shimmer';

const skills = [
  { name: 'React', tip: 'Reactive like your ex but way more stable.', level: 'Expert' },
  { name: 'TypeScript', tip: 'Structure + Sass.', level: 'Advanced' },
  { name: 'TailwindCSS', tip: "I don't write CSS, I breathe it.", level: 'Expert' },
  { name: 'Next.js', tip: 'The React framework that makes sense.', level: 'Advanced' },
  { name: 'Node.js', tip: 'Backend sorcery loading...', level: 'Intermediate' },
  { name: 'Flask', tip: 'Python-powered potions.', level: 'Advanced' },
  { name: 'Django', tip: 'Batteries included, broomstick optional.', level: 'Intermediate' },
  { name: 'Framer Motion', tip: 'Making things move like magic.', level: 'Advanced' },
  { name: 'Python', tip: 'Snake charming for the digital age.', level: 'Advanced' },
  { name: 'Git', tip: 'Time travel for code.', level: 'Expert' },
  { name: 'Firebase', tip: 'Cloud magic at its finest.', level: 'Intermediate' },
  { name: 'IoT', tip: 'Making everyday objects sentient.', level: 'Intermediate' },
  { name: 'AI/ML', tip: 'Teaching machines to think like humans.', level: 'Intermediate' },
  { name: 'REST APIs', tip: 'Making services talk to each other.', level: 'Advanced' },
  { name: 'GraphQL', tip: 'Query language for your APIs.', level: 'Intermediate' },
];

const BASE_SPEED = 0.16; // radians per second, negative direction = counter-clockwise, receding

const Orbit = () => {
  const stage = useRef<HTMLDivElement>(null);
  const cards = useRef<(HTMLLIElement | null)[]>([]);
  const state = useRef({ angle: 0, speed: BASE_SPEED, extra: 0, hover: -1, drag: false, lastX: 0, visible: true });
  const [active, setActive] = useState(-1);

  useEffect(() => {
    const st = state.current;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const n = skills.length;
    let raf = 0, last = performance.now(), lastY = window.scrollY;

    const io = new IntersectionObserver(([e]) => { st.visible = e.isIntersecting; }, { rootMargin: '200px' });
    if (stage.current) io.observe(stage.current);

    const onScroll = () => { const y = window.scrollY; st.extra += (y - lastY) * 0.0012; lastY = y; };
    window.addEventListener('scroll', onScroll, { passive: true });

    const frame = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000); last = now;
      if (st.visible) {
        const w = stage.current?.clientWidth ?? 1000;
        const mobile = w < 640;
        const rx = Math.min(w * (mobile ? 0.34 : 0.4), 520);
        const rz = mobile ? 200 : 380;
        const target = reduce || st.hover >= 0 || st.drag ? 0 : BASE_SPEED;
        st.speed += (target - st.speed) * Math.min(1, dt * 3.5); // smooth decel / accel
        st.extra *= Math.pow(0.04, dt);
        if (!st.drag) st.angle -= (st.speed + st.extra) * dt;
        for (let i = 0; i < n; i++) {
          const el = cards.current[i];
          if (!el) continue;
          const th = st.angle + (i * Math.PI * 2) / n;
          const c = Math.cos(th), depth = (c + 1) / 2;
          const hovered = st.hover === i;
          let scale = 0.45 + 0.55 * depth, opacity = 0.12 + 0.88 * Math.pow(depth, 1.6);
          let tz = c * rz;
          const x = Math.sin(th) * rx;
          const y = c * 52;
          let z = Math.round(depth * 50);
          if (hovered) { scale = Math.max(scale, 0.8) * 1.25; opacity = 1; tz += 140; z = 100; }
          el.style.transform = `translate(-50%,-50%) translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,${tz.toFixed(1)}px) scale(${scale.toFixed(3)})`;
          el.style.opacity = opacity.toFixed(3);
          el.style.zIndex = String(z);
        }
      }
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);

    return () => { cancelAnimationFrame(raf); io.disconnect(); window.removeEventListener('scroll', onScroll); };
  }, []);

  const hover = (i: number) => {
    const st = state.current;
    if (st.hover === i) return;
    st.hover = i; setActive(i);
    if (i >= 0) pulseFlower({ type: 'hover', direction: i % 2 ? 1 : -1 });
  };
  const down = (e: React.PointerEvent) => { const st = state.current; st.drag = true; st.lastX = e.clientX; (e.currentTarget as HTMLElement).setPointerCapture?.(e.pointerId); };
  const move = (e: React.PointerEvent) => {
    const st = state.current;
    if (!st.drag) return;
    const dx = e.clientX - st.lastX; st.lastX = e.clientX;
    st.angle += dx * 0.004; st.extra = -dx * 0.05; // release carries the momentum
  };
  const up = () => { state.current.drag = false; };

  return (
    <div
      ref={stage}
      className="relative mx-auto h-[420px] w-full cursor-grab select-none active:cursor-grabbing md:h-[520px]"
      style={{ perspective: 1300, perspectiveOrigin: '50% 20%', touchAction: 'pan-y' }}
      onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up}
      onPointerLeave={() => { up(); hover(-1); }}
    >
      <ul className="absolute inset-0 m-0 list-none p-0" style={{ transformStyle: 'preserve-3d' }} aria-label="Skills">
        {skills.map((skill, i) => (
          <li
            key={skill.name}
            ref={(el) => { cards.current[i] = el; }}
            tabIndex={0}
            onPointerEnter={() => hover(i)}
            onFocus={() => hover(i)}
            onBlur={() => hover(-1)}
            className="absolute left-1/2 top-1/2 w-[190px] border p-5 text-left will-change-transform sm:w-[240px]"
            style={{
              borderColor: active === i ? 'var(--gold)' : 'var(--line)',
              background: 'rgba(10,10,10,0.65)',
              backdropFilter: 'blur(12px)',
              WebkitBackdropFilter: 'blur(12px)',
              transition: 'border-color 0.4s',
              boxShadow: active === i ? 'inset 0 0 0 1px rgba(201,169,110,0.35)' : 'none',
            }}
          >
            <div className="flex items-baseline justify-between">
              <span className="label-caps">{String(i + 1).padStart(2, '0')}</span>
              <span className="label-caps">{skill.level}</span>
            </div>
            <h3 className="mt-3 font-heading text-2xl sm:text-3xl" style={{ color: active === i ? 'var(--gold)' : 'var(--ink)' }}>{skill.name}</h3>
            <p className="mt-2 text-sm italic leading-snug" style={{ color: 'var(--muted)' }}>{skill.tip}</p>
          </li>
        ))}
      </ul>
    </div>
  );
};

const Skills = () => (
  <section className="section-pad relative overflow-hidden">
    <div className="wrap">
      <SectionHead script="the grimoire" title="Spells I Cast" note={'“Magic is just technology we don’t understand yet”'} />
      <Reveal>
        <Orbit />
        <p className="label-caps mt-6 text-center">Drag, scroll or hover &middot; the orbit turns backwards</p>
      </Reveal>
    </div>
  </section>
);

export default Skills;
