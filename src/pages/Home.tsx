import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Hand, MousePointerClick } from 'lucide-react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import FadeIn from '../components/FadeIn';
import LivingPortrait from '../components/LivingPortrait';
import HeroInk from '../components/ink/HeroInk';
import AnimatedText from '../components/AnimatedText';
import { ContactButton, GhostButton } from '../components/Buttons';
import { asset, profile, projects, skills, whatIDo, qualities, achievements } from '../lib/data';

/* ---------- 1. HERO ---------- */
function HeroSection() {
  return (
    <section className="relative flex h-screen min-h-[620px] flex-col" style={{ overflowX: 'clip' }}>
      <HeroInk />
      <FadeIn delay={0} y={-20} className="relative z-30"><Navbar variant="home" /></FadeIn>
      <div className="relative z-[5] overflow-hidden px-2 ink-legible">
        <FadeIn
          as="h1" delay={0.15} y={40}
          className="hero-heading w-full whitespace-nowrap text-center font-black uppercase leading-none tracking-tight mt-6 sm:mt-4 md:-mt-5 text-[14vw] sm:text-[15vw] md:text-[16vw] lg:text-[17.5vw]"
        >
          Hi, i&apos;m Dani
        </FadeIn>
      </div>
      <LivingPortrait />
      <div className="relative z-20 mt-auto flex items-end justify-between gap-4 px-6 md:px-10 pb-7 sm:pb-8 md:pb-10">
        <FadeIn
          as="p" delay={0.35} y={20}
          className="max-w-[160px] sm:max-w-[220px] md:max-w-[280px] font-light uppercase leading-snug tracking-wide text-brand-ink"
          style={{ fontSize: 'clamp(0.8rem, 1.4vw, 1.5rem)' }}
        >
          a software development student driven by building games and useful apps
        </FadeIn>
        <FadeIn delay={0.5} y={20} className="flex flex-col items-end gap-3">
          <span className="hidden md:inline-flex items-center gap-2 rounded-full bg-brand-soft px-4 py-2 text-sm text-brand">
            <Hand size={16} aria-hidden="true" /> Tip: grab and pull my face
          </span>
          <ContactButton />
        </FadeIn>
      </div>
    </section>
  );
}

/* ---------- 2. MARQUEE ---------- */
type Tile = { kind: 'img'; src: string; alt: string } | { kind: 'word'; text: string; sub: string };

const row1: Tile[] = [
  { kind: 'img', src: asset('projects/racing-2.webp'), alt: 'Racing Testing garage hub in Roblox Studio' },
  { kind: 'word', text: 'Python', sub: 'Language' },
  { kind: 'img', src: asset('projects/racing-3.webp'), alt: 'Racing Testing play test inside the garage' },
  { kind: 'word', text: 'Java', sub: 'Language' },
  { kind: 'img', src: asset('projects/racing-1.webp'), alt: 'Snowy race track with checkpoints' },
  { kind: 'word', text: 'Kotlin', sub: 'Mobile' },
];
const row2: Tile[] = [
  ...skills.filter(s => !['Python', 'Java', 'Kotlin'].includes(s)).map(s => ({ kind: 'word' as const, text: s, sub: 'Toolkit' })),
  ...qualities.slice(0, 4).map(q => ({ kind: 'word' as const, text: q.name, sub: 'Quality' })),
];

function TileView({ t, i }: { t: Tile; i: number }) {
  if (t.kind === 'img')
    return <img src={t.src} alt={t.alt} loading="lazy" className="h-[200px] w-[320px] sm:h-[270px] sm:w-[420px] shrink-0 rounded-2xl object-cover" />;
  const red = i % 2 === 0;
  return (
    <div className={`flex h-[200px] w-[320px] sm:h-[270px] sm:w-[420px] shrink-0 flex-col justify-between rounded-2xl p-7 ${red ? 'bg-brand text-white' : 'border-2 border-brand bg-paper-light text-brand'}`}>
      <span className="text-sm uppercase tracking-[0.3em] opacity-80">{t.sub}</span>
      <span className="font-black uppercase leading-none" style={{ fontSize: 'clamp(2.2rem, 4vw, 3.4rem)' }}>{t.text}</span>
    </div>
  );
}

function MarqueeSection() {
  const ref = useRef<HTMLElement>(null);
  const [offset, setOffset] = useState(0);
  useEffect(() => {
    const on = () => {
      if (!ref.current) return;
      const top = ref.current.getBoundingClientRect().top + window.scrollY;
      setOffset((window.scrollY - top + window.innerHeight) * 0.3);
    };
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);
  const r1 = [...row1, ...row1, ...row1], r2 = [...row2, ...row2, ...row2];
  return (
    <section ref={ref} aria-label="Project screenshots and skills" className="flex flex-col gap-3 paper-bg pt-24 sm:pt-32 md:pt-40 pb-10 overflow-hidden">
      <div className="flex gap-3" style={{ transform: `translateX(${offset - 200}px)`, willChange: 'transform' }}>
        {r1.map((t, i) => <TileView key={i} t={t} i={i} />)}
      </div>
      <div className="flex gap-3" style={{ transform: `translateX(${-(offset - 200)}px)`, willChange: 'transform' }}>
        {r2.map((t, i) => <TileView key={i} t={t} i={i + 1} />)}
      </div>
    </section>
  );
}

/* ---------- 3. ABOUT ---------- */
function AboutSection() {
  const deco = 'pointer-events-none absolute select-none';
  return (
    <section className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-5 sm:px-8 md:px-10 py-20">
      <FadeIn delay={0.1} x={-80} y={0} duration={0.9} className={`${deco} top-[4%] left-[1%] sm:left-[2%] md:left-[4%] w-[120px] sm:w-[160px] md:w-[210px]`}>
        <img src="https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/moon_icon.11395d36.png" alt="" onError={e => (e.currentTarget.style.display = 'none')} />
      </FadeIn>
      <FadeIn delay={0.25} x={-80} y={0} duration={0.9} className={`${deco} bottom-[8%] left-[3%] sm:left-[6%] md:left-[10%] w-[100px] sm:w-[140px] md:w-[180px]`}>
        <img src="https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/p59_1.4659672e.png" alt="" onError={e => (e.currentTarget.style.display = 'none')} />
      </FadeIn>
      <FadeIn delay={0.15} x={80} y={0} duration={0.9} className={`${deco} top-[4%] right-[1%] sm:right-[2%] md:right-[4%] w-[120px] sm:w-[160px] md:w-[210px]`}>
        <img src="https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/lego_icon-1.703bb594.png" alt="" onError={e => (e.currentTarget.style.display = 'none')} />
      </FadeIn>
      <FadeIn delay={0.3} x={80} y={0} duration={0.9} className={`${deco} bottom-[8%] right-[3%] sm:right-[6%] md:right-[10%] w-[130px] sm:w-[170px] md:w-[220px]`}>
        <img src="https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/Group_134-1.2e04f3ce.png" alt="" onError={e => (e.currentTarget.style.display = 'none')} />
      </FadeIn>

      <div className="relative z-10 flex flex-col items-center gap-16 sm:gap-20 md:gap-24">
        <div className="flex flex-col items-center gap-10 sm:gap-14 md:gap-16">
          <FadeIn as="h2" delay={0} y={40} className="hero-heading text-center font-black uppercase leading-none tracking-tight" style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}>
            About me
          </FadeIn>
          <AnimatedText
            text={profile.intro}
            className="max-w-[560px] text-center font-medium leading-relaxed text-brand-ink"
            style={{ fontSize: 'clamp(1.05rem, 2vw, 1.35rem)' }}
          />
        </div>
        <div className="flex flex-wrap items-center justify-center gap-4">
          <ContactButton />
          <GhostButton to="/about">More about me</GhostButton>
        </div>
      </div>
    </section>
  );
}

/* ---------- 4. WHAT I DO (services list) ---------- */
function ServicesSection() {
  return (
    <section className="relative z-0 rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] bg-brand px-5 sm:px-8 md:px-10 py-20 sm:py-24 md:py-32 pb-32 sm:pb-36 md:pb-44 text-white">
      <FadeIn as="h2" y={40} className="hero-heading-light mb-16 sm:mb-20 md:mb-28 text-center font-black uppercase leading-none tracking-tight" style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}>
        What I do
      </FadeIn>
      <ul className="mx-auto max-w-5xl">
        {whatIDo.map((s, i) => (
          <FadeIn as="li" key={s.name} delay={i * 0.1} className="flex items-center gap-6 sm:gap-10 py-8 sm:py-10 md:py-12" style={{ borderTop: i ? '1px solid rgba(255,255,255,0.35)' : undefined }}>
            <span className="font-black leading-none" style={{ fontSize: 'clamp(3rem, 10vw, 140px)' }}>{String(i + 1).padStart(2, '0')}</span>
            <div className="flex flex-col gap-2">
              <h3 className="font-medium uppercase" style={{ fontSize: 'clamp(1.1rem, 2.2vw, 2.1rem)' }}>{s.name}</h3>
              <p className="max-w-2xl font-light leading-relaxed opacity-90" style={{ fontSize: 'clamp(0.95rem, 1.6vw, 1.25rem)' }}>{s.desc}</p>
            </div>
          </FadeIn>
        ))}
      </ul>
    </section>
  );
}

/* ---------- 5. PROJECTS (sticky stacking cards) ---------- */
function PlannedPanel({ label, className, style }: { label: string; className?: string; style?: React.CSSProperties }) {
  return (
    <div className={`flex items-center justify-center rounded-[40px] sm:rounded-[50px] md:rounded-[60px] border-2 border-dashed border-brand/50 bg-brand-soft text-center font-black uppercase text-brand ${className ?? ''}`} style={style}>
      <span className="px-4" style={{ fontSize: 'clamp(1rem, 2vw, 1.8rem)' }}>{label}</span>
    </div>
  );
}

function ProjectCard({ i, total, progress, range }: { i: number; total: number; progress: any; range: [number, number] }) {
  const p = projects[i];
  const targetScale = 1 - (total - 1 - i) * 0.03;
  const scale = useTransform(progress, range, [1, targetScale]);
  const r = 'rounded-[40px] sm:rounded-[50px] md:rounded-[60px]';
  return (
    <div className="sticky top-24 md:top-32 flex h-[85vh] items-start justify-center">
      <motion.article
        style={{ scale, top: `${i * 28}px` }}
        className={`relative w-full max-w-6xl origin-top ${r} border-2 border-brand bg-paper-light p-4 sm:p-6 md:p-8 shadow-xl shadow-brand/10`}
      >
        <div className="mb-4 md:mb-6 flex flex-wrap items-center justify-between gap-4 px-2">
          <div className="flex items-center gap-4 sm:gap-6">
            <span className="hero-heading font-black leading-none" style={{ fontSize: 'clamp(3rem, 8vw, 110px)' }}>{p.no}</span>
            <div>
              <p className="text-sm uppercase tracking-widest text-neutral-500">{p.category} · {p.status}</p>
              <h3 className="font-semibold uppercase text-brand-ink" style={{ fontSize: 'clamp(1.2rem, 2.6vw, 2.4rem)' }}>{p.title}</h3>
            </div>
          </div>
          <GhostButton to="/projects">View project</GhostButton>
        </div>
        <div className="flex gap-3 sm:gap-4">
          <div className="flex w-[40%] flex-col gap-3 sm:gap-4">
            {p.planned ? (
              <>
                <PlannedPanel label="Coming soon" style={{ height: 'clamp(130px, 16vw, 230px)' }} />
                <PlannedPanel label="Business site" style={{ height: 'clamp(160px, 22vw, 340px)' }} />
              </>
            ) : (
              <>
                <img src={p.images[0]} alt={`${p.title} screenshot 1`} loading="lazy" className={`${r} w-full object-cover ${i === 1 ? 'bg-brand-soft object-contain' : ''}`} style={{ height: 'clamp(130px, 16vw, 230px)' }} />
                <img src={p.images[1]} alt={`${p.title} screenshot 2`} loading="lazy" className={`${r} w-full object-cover`} style={{ height: 'clamp(160px, 22vw, 340px)' }} />
              </>
            )}
          </div>
          <div className="w-[60%]">
            {p.planned ? <PlannedPanel label="Planned for the future" className="h-full" /> : (
              <img src={p.images[2]} alt={`${p.title} screenshot 3`} loading="lazy" className={`${r} h-full w-full object-cover`} />
            )}
          </div>
        </div>
      </motion.article>
    </div>
  );
}

function ProjectsSection() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  return (
    <section className="relative z-10 -mt-10 sm:-mt-12 md:-mt-14 rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] paper-bg px-5 sm:px-8 md:px-10 pt-20 sm:pt-24 md:pt-32 pb-20">
      <FadeIn as="h2" y={40} className="hero-heading mb-10 text-center font-black uppercase leading-none tracking-tight" style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}>
        Project
      </FadeIn>
      <div ref={ref}>
        {projects.map((_, i) => (
          <ProjectCard key={i} i={i} total={projects.length} progress={scrollYProgress} range={[i / projects.length, 1]} />
        ))}
      </div>
    </section>
  );
}

/* ---------- 6. QUICK GUIDE (where to go next) ---------- */
function GuideSection() {
  const cards = [
    { to: '/about', title: 'About', text: 'Who I am, my story and personal details.' },
    { to: '/academic', title: 'Academic', text: `${achievements.length} achievements and my school journey.` },
    { to: '/projects', title: 'Projects', text: 'Racing Testing on Roblox and what comes next.' },
    { to: '/qualities', title: 'Qualities', text: `${qualities.length} personal qualities and ${skills.length} tools I use.` },
  ];
  return (
    <section className="bg-paper-deep/60 px-5 sm:px-8 md:px-10 py-20">
      <div className="mx-auto max-w-6xl">
        <FadeIn as="h2" className="mb-10 flex items-center gap-3 font-black uppercase text-brand-ink" style={{ fontSize: 'clamp(1.8rem, 4vw, 3rem)' }}>
          <MousePointerClick className="text-brand" size={40} aria-hidden="true" /> Explore my portfolio
        </FadeIn>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {cards.map((c, i) => (
            <FadeIn key={c.to} delay={i * 0.08}>
              <Link to={c.to} className="group block h-full rounded-3xl border-2 border-brand bg-paper-light p-6 transition-all hover:-translate-y-1 hover:bg-brand hover:text-white">
                <span className="text-sm font-semibold uppercase tracking-widest text-brand group-hover:text-white">0{i + 1}</span>
                <h3 className="mt-2 text-3xl font-black uppercase">{c.title}</h3>
                <p className="mt-2 font-light leading-relaxed">{c.text}</p>
                <span className="mt-4 inline-block font-semibold underline-offset-4 group-hover:underline">Open page →</span>
              </Link>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <HeroSection />
      <MarqueeSection />
      <AboutSection />
      <ServicesSection />
      <ProjectsSection />
      <GuideSection />
    </>
  );
}
