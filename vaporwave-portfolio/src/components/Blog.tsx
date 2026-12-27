import { useTheme } from '@/contexts/ThemeContext';
import { Reveal, SectionHead } from './Shimmer';
import { DrawOnScroll } from './Motion';
import { Wildflower, FourStar } from './Ornaments';

const blogPosts = [
  {
    title: 'On Failing Forward',
    date: 'June 2024',
    content: 'Debugging at 3AM while my cat judged me from the shadows. Progress is messy, and that\'s okay. Every error is a lesson wrapped in frustration.',
    mood: 'Contemplative'
  },
  {
    title: 'I am not a robot (yet)',
    date: 'May 2024',
    content: 'The day I made my first animation loop, I cried. Code is magic we learn to cast, and every function is a spell waiting to be perfected.',
    mood: 'Emotional'
  },
  {
    title: 'Coffee-Driven Development',
    date: 'April 2024',
    content: 'Built an entire component library fueled by nothing but caffeine and spite. Sometimes the best code comes from the most chaotic moments.',
    mood: 'Energetic'
  }
];

const Blog = () => {
  const { isDarkMode } = useTheme();
  return (
    <section className={`section-pad relative overflow-hidden soft-edges ${isDarkMode ? 'tone-paper' : 'tone-night'}`}>
      <DrawOnScroll className="pointer-events-none absolute right-8 top-20 hidden h-64 w-40 opacity-60 md:block" strokeWidth={1.6}><Wildflower className="h-full w-full" /></DrawOnScroll>
      <div className="wrap relative">
        <SectionHead script="pages from the diary" title="Digital Scrolls" />
        <div className="border-t" style={{ borderColor: 'var(--line)' }}>
          {blogPosts.map((post, i) => (
            <Reveal key={post.title} delay={i * 0.1}>
              <article className="group grid gap-4 border-b py-10 md:grid-cols-12 md:gap-10" style={{ borderColor: 'var(--line)' }}>
                <div className="md:col-span-3">
                  <div className="label-caps">{post.date}</div>
                  <div className="label-script mt-2">{post.mood}</div>
                </div>
                <div className="md:col-span-9">
                  <h3 className="text-4xl transition-colors group-hover:text-[var(--gold)]">{post.title}</h3>
                  <p className="mt-4 max-w-2xl text-lg" style={{ color: 'var(--muted)' }}>{post.content}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-14 flex items-start gap-4">
          <FourStar className="mt-2 h-5 w-5 shrink-0" />
          <div>
            <h3 className="text-3xl">More Transmissions Incoming...</h3>
            <p className="mt-2 max-w-xl" style={{ color: 'var(--muted)' }}>
              Follow my journey as I document the highs, lows, and caffeinated moments of a tech sorceress in training.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default Blog;
