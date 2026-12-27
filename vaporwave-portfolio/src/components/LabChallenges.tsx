import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Reveal, SectionHead } from './Shimmer';
import { OrbitalRings } from './Ornaments';

const labChallenges = [
	{
		title: 'Intro to Network Traffic Analysis',
		platform: 'TryHackMe',
		difficulty: 'Beginner',
		status: 'Completed',
		description: 'Introduction to analyzing network traffic and understanding packet flows.',
		problemStatement: 'Learn to capture and analyze network packets to identify potential security threats and understand network communication patterns.',
		approach: [
			'Used Wireshark to capture and analyze network packets',
			'Identified different protocol types (HTTP, TCP, UDP)',
			'Analyzed packet headers and payloads',
			'Detected suspicious network activity patterns'
		],
		toolsUsed: ['Wireshark', 'TCPDump', 'Network Analysis Tools'],
		keyLessons: [
			'Understanding packet structure and protocols',
			'Identifying normal vs suspicious network behavior',
			'Importance of network monitoring for security'
		],
		achievements: {
			points: null,
			tasks: 5,
			streak: null
		},
		tags: ['Network Security', 'Traffic Analysis', 'Wireshark']
	},
	{
		title: 'DNS in Detail',
		platform: 'TryHackMe',
		difficulty: 'Easy',
		status: 'Completed',
		description: 'Deep dive into DNS (Domain Name System) functionality and security implications.',
		problemStatement: 'Understand how DNS works, common DNS record types, and potential security vulnerabilities in DNS infrastructure.',
		approach: [
			'Explored different DNS record types (A, AAAA, CNAME, MX, TXT)',
			'Performed DNS enumeration and reconnaissance',
			'Analyzed DNS queries and responses',
			'Identified DNS security issues and misconfigurations'
		],
		toolsUsed: ['dig', 'nslookup', 'DNSRecon', 'DNS Analysis Tools'],
		keyLessons: [
			'DNS hierarchy and resolution process',
			'Security implications of DNS misconfigurations',
			'DNS as an attack vector and defense mechanism'
		],
		achievements: {
			points: 112,
			tasks: 5,
			streak: 2
		},
		tags: ['DNS', 'Network Protocols', 'Reconnaissance']
	},
	{
		title: 'Web Requests',
		platform: 'TryHackMe',
		difficulty: 'Easy',
		status: 'Completed',
		description: 'Understanding HTTP/HTTPS protocols and web request analysis.',
		problemStatement: 'Learn to analyze web requests, understand HTTP methods, headers, and identify potential web-based vulnerabilities.',
		approach: [
			'Analyzed HTTP request and response structures',
			'Used browser developer tools and proxy tools',
			'Identified different HTTP methods and their purposes',
			'Examined headers for security information'
		],
		toolsUsed: ['Burp Suite', 'Browser DevTools', 'curl', 'Postman'],
		keyLessons: [
			'HTTP protocol fundamentals',
			'Web request interception and analysis',
			'Security headers and their importance'
		],
		achievements: {
			points: null,
			tasks: 4,
			streak: null
		},
		tags: ['Web Security', 'HTTP/HTTPS', 'Web Analysis']
	}
];

const LabRow = ({ lab, index }: { lab: (typeof labChallenges)[number]; index: number }) => {
  const [open, setOpen] = useState(index === 0);
  return (
    <div className="border-b" style={{ borderColor: 'var(--line)' }}>
      <button onClick={() => setOpen(!open)} aria-expanded={open} className="group flex w-full items-center gap-5 py-7 text-left">
        <span className="label-caps w-8">{String(index + 1).padStart(2, '0')}</span>
        <span className="flex-1">
          <span className="block font-heading text-3xl transition-colors group-hover:text-[var(--gold)] md:text-4xl">{lab.title}</span>
          <span className="label-caps mt-2 block">{lab.platform} &middot; {lab.difficulty} &middot; {lab.status}</span>
        </span>
        <span className="relative h-4 w-4 shrink-0" aria-hidden="true">
          <span className="absolute left-0 top-1/2 h-px w-4 bg-current" />
          <span className={`absolute left-1/2 top-0 h-4 w-px bg-current transition-transform duration-300 ${open ? 'scale-y-0' : ''}`} />
        </span>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.4 }} className="overflow-hidden">
            <div className="grid gap-8 pb-10 pl-0 md:grid-cols-3 md:pl-[3.25rem]">
              <div className="md:col-span-3 max-w-2xl">
                <p>{lab.description}</p>
                <p className="mt-3" style={{ color: 'var(--muted)' }}>{lab.problemStatement}</p>
              </div>
              <div>
                <div className="label-script mb-2">approach</div>
                <ul className="space-y-2 text-sm" style={{ color: 'var(--muted)' }}>
                  {lab.approach.map((a) => <li key={a} className="border-l pl-3" style={{ borderColor: 'var(--line)' }}>{a}</li>)}
                </ul>
              </div>
              <div>
                <div className="label-script mb-2">key lessons</div>
                <ul className="space-y-2 text-sm" style={{ color: 'var(--muted)' }}>
                  {lab.keyLessons.map((a) => <li key={a} className="border-l pl-3" style={{ borderColor: 'var(--line)' }}>{a}</li>)}
                </ul>
              </div>
              <div>
                <div className="label-script mb-2">tools &amp; marks</div>
                <div className="flex flex-wrap gap-2">
                  {lab.toolsUsed.map((t) => <span key={t} className="chip">{t}</span>)}
                  {lab.tags.map((t) => <span key={t} className="chip" style={{ color: 'var(--sage)', borderColor: 'var(--sage)' }}>{t}</span>)}
                </div>
                <p className="label-caps mt-5">
                  {lab.achievements.tasks} tasks
                  {lab.achievements.points ? ` · ${lab.achievements.points} pts` : ''}
                  {lab.achievements.streak ? ` · ${lab.achievements.streak} streak` : ''}
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const LabChallenges = () => (
  <section className="section-pad relative overflow-hidden">
    <OrbitalRings className="spin-slower pointer-events-none absolute -left-48 top-20 h-[520px] w-[520px] opacity-20" />
    <div className="wrap relative">
      <SectionHead script="trials by fire" title="Lab Challenges" note="Cybersecurity challenges conquered through hands-on learning" />
      <Reveal>
        <div className="border-t" style={{ borderColor: 'var(--line)' }}>
          {labChallenges.map((lab, i) => <LabRow key={lab.title} lab={lab} index={i} />)}
        </div>
      </Reveal>
      <Reveal className="mt-14 flex flex-col items-start gap-6 md:flex-row md:items-center md:justify-between">
        <p className="font-heading text-3xl italic">&ldquo;Learning through breaking things... ethically.&rdquo;</p>
        <a href="https://tryhackme.com/p/Tiffany-kay" target="_blank" rel="noopener noreferrer" className="btn btn-solid glint">View My TryHackMe Profile</a>
      </Reveal>
    </div>
  </section>
);

export default LabChallenges;
