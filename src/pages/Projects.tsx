import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, X, ZoomIn, User, CalendarDays, Activity, Wrench, Target, Globe2 } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import FadeIn from '../components/FadeIn';
import { asset, projects } from '../lib/data';

const gallery = [
  { src: asset('projects/racing-2.webp'), caption: 'The Roblox Racing garage hub with numbered bays and a "Spawn Car" point.' },
  { src: asset('projects/racing-3.webp'), caption: 'Play-testing inside the garage: spawn markers and the waiting area.' },
  { src: asset('projects/racing-1.webp'), caption: 'Snowy race track with checkpoint zones, built with the Terrain Editor.' },
];

function Lightbox({ index, setIndex }: { index: number | null; setIndex: (i: number | null) => void }) {
  const go = useCallback((d: number) => index !== null && setIndex((index + d + gallery.length) % gallery.length), [index, setIndex]);
  useEffect(() => {
    if (index === null) return;
    const on = (e: KeyboardEvent) => { if (e.key === 'Escape') setIndex(null); if (e.key === 'ArrowRight') go(1); if (e.key === 'ArrowLeft') go(-1); };
    window.addEventListener('keydown', on);
    return () => window.removeEventListener('keydown', on);
  }, [index, go, setIndex]);
  return (
    <AnimatePresence>
      {index !== null && (
        <motion.div className="fixed inset-0 z-[70] flex flex-col items-center justify-center bg-black/90 p-4" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          role="dialog" aria-modal="true" aria-label="Image viewer" onClick={() => setIndex(null)}>
          <button className="absolute right-4 top-4 rounded-full bg-paper-light p-3 text-brand" aria-label="Close" onClick={() => setIndex(null)}><X /></button>
          <motion.img key={index} src={gallery[index].src} alt={gallery[index].caption} className="max-h-[78vh] max-w-full rounded-2xl"
            initial={{ scale: 0.92, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} onClick={e => e.stopPropagation()} />
          <p className="mt-4 max-w-2xl text-center text-lg text-white">{gallery[index].caption} <span className="opacity-60">({index + 1}/{gallery.length})</span></p>
          <div className="mt-4 flex gap-3" onClick={e => e.stopPropagation()}>
            <button onClick={() => go(-1)} className="rounded-full bg-brand p-3 text-white" aria-label="Previous image"><ChevronLeft /></button>
            <button onClick={() => go(1)} className="rounded-full bg-brand p-3 text-white" aria-label="Next image"><ChevronRight /></button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default function Projects() {
  const [open, setOpen] = useState<number | null>(null);
  const [tab, setTab] = useState<'about' | 'goal'>('about');
  const p = projects[0];
  const meta = [
    { icon: User, label: 'Project type', value: p.type },
    { icon: CalendarDays, label: 'Date', value: p.date },
    { icon: Activity, label: 'Status', value: 'Currently in progress' },
    { icon: Wrench, label: 'Tools used', value: 'Roblox Studio' },
  ];
  return (
    <>
      <PageHeader title="Projects" kicker="Work produced" intro="Things I have built, am building, and plan to build. Click any screenshot to see it bigger." />

      <section className="px-6 md:px-10 pb-20" aria-labelledby="p1">
        <div className="mx-auto max-w-7xl rounded-[40px] border-2 border-brand p-5 sm:p-8 md:p-10">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-5">
              <span className="hero-heading font-black leading-none" style={{ fontSize: 'clamp(3.5rem, 8vw, 110px)' }}>01</span>
              <div>
                <p className="text-sm uppercase tracking-widest text-neutral-500">Roblox game · Featured</p>
                <h2 id="p1" className="font-black uppercase" style={{ fontSize: 'clamp(1.8rem, 4vw, 3.2rem)' }}>{p.title}</h2>
              </div>
            </div>
            <span className="inline-flex items-center gap-2 rounded-full bg-brand px-5 py-2 font-semibold uppercase tracking-wider text-white">
              <span className="relative flex h-3 w-3"><span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-paper-light opacity-75" /><span className="relative inline-flex h-3 w-3 rounded-full bg-paper-light" /></span>
              In progress
            </span>
          </div>

          {/* gallery */}
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {gallery.map((g, i) => (
              <FadeIn key={g.src} delay={i * 0.1} className={i === 0 ? 'md:col-span-2 md:row-span-2' : ''}>
                <button onClick={() => setOpen(i)} className="group relative block h-full w-full overflow-hidden rounded-[28px]" aria-label={`Enlarge: ${g.caption}`}>
                  <img src={g.src} alt={g.caption} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                  <span className="absolute inset-0 flex items-center justify-center bg-brand/0 opacity-0 transition-all group-hover:bg-brand/40 group-hover:opacity-100">
                    <ZoomIn className="text-white" size={44} aria-hidden="true" />
                  </span>
                </button>
              </FadeIn>
            ))}
          </div>

          {/* details */}
          <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_1.3fr]">
            <dl className="grid grid-cols-2 gap-3">
              {meta.map(m => (
                <div key={m.label} className="rounded-3xl bg-brand-soft p-5">
                  <m.icon className="text-brand" size={26} aria-hidden="true" />
                  <dt className="mt-2 text-sm uppercase tracking-widest text-neutral-600">{m.label}</dt>
                  <dd className="text-lg font-semibold">{m.value}</dd>
                </div>
              ))}
            </dl>
            <div>
              <div role="tablist" aria-label="Project information" className="mb-4 inline-flex rounded-full border-2 border-brand p-1">
                {(['about', 'goal'] as const).map(t => (
                  <button key={t} role="tab" aria-selected={tab === t} onClick={() => setTab(t)}
                    className={`rounded-full px-5 py-2 text-sm font-semibold uppercase tracking-wider transition-colors ${tab === t ? 'bg-brand text-white' : 'text-brand hover:bg-brand-soft'}`}>
                    {t === 'about' ? 'Description' : 'Objective'}
                  </button>
                ))}
              </div>
              <AnimatePresence mode="wait">
                <motion.div key={tab} role="tabpanel" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.2 }}>
                  {tab === 'about' ? (
                    <p className="text-lg md:text-xl font-light leading-relaxed"><Globe2 className="mr-2 inline text-brand" aria-hidden="true" />{p.description}</p>
                  ) : (
                    <p className="text-lg md:text-xl font-light leading-relaxed"><Target className="mr-2 inline text-brand" aria-hidden="true" />{p.objective}</p>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>

      {/* other work */}
      <section className="bg-paper-deep/60 px-6 md:px-10 py-16">
        <div className="mx-auto grid max-w-7xl gap-6 md:grid-cols-2">
          {projects.slice(1).map((q, i) => (
            <FadeIn key={q.no} delay={i * 0.1} className={`rounded-[40px] p-8 ${q.planned ? 'border-2 border-dashed border-brand bg-paper-light' : 'bg-brand text-white'}`}>
              <div className="flex items-center justify-between">
                <span className={`text-6xl font-black ${q.planned ? 'hero-heading' : ''}`}>{q.no}</span>
                <span className={`rounded-full px-4 py-1 text-sm font-semibold uppercase tracking-wider ${q.planned ? 'bg-brand-soft text-brand' : 'bg-paper-light text-brand'}`}>{q.status}</span>
              </div>
              <h3 className="mt-3 text-3xl font-black uppercase">{q.title}</h3>
              <p className="text-sm uppercase tracking-widest opacity-80">{q.category} · {q.date}</p>
              <p className="mt-4 text-lg font-light leading-relaxed">{q.description}</p>
              <ul className="mt-5 flex flex-wrap gap-2">
                {q.tools.map(t => <li key={t} className={`rounded-full border-2 px-3 py-1 text-sm font-medium ${q.planned ? 'border-brand text-brand' : 'border-white'}`}>{t}</li>)}
              </ul>
            </FadeIn>
          ))}
        </div>
      </section>

      <Lightbox index={open} setIndex={setOpen} />
    </>
  );
}
