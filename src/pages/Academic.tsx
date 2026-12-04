import { useRef, useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { BookMarked, CheckCircle2 } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import FadeIn from '../components/FadeIn';
import { schools, achievements } from '../lib/data';

export default function Academic() {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.7', 'end 0.6'] });
  const fill = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  const [sortNew, setSortNew] = useState(true);
  const list = [...achievements].sort((a, b) => (sortNew ? +b.year - +a.year : +a.year - +b.year));

  return (
    <>
      <PageHeader title="Academic" kicker="My learning journey" intro="From primary school to university: every stage that shaped me, and what I achieved along the way." />

      {/* programme highlight */}
      <section className="px-6 md:px-10 pb-16">
        <FadeIn className="mx-auto max-w-7xl rounded-[40px] bg-brand p-8 md:p-12 text-white">
          <div className="flex flex-wrap items-center gap-6">
            <BookMarked size={56} aria-hidden="true" />
            <div className="flex-1 min-w-[240px]">
              <p className="text-sm uppercase tracking-[0.25em] opacity-85">Current programme</p>
              <h2 className="font-black uppercase leading-tight" style={{ fontSize: 'clamp(1.5rem, 3.2vw, 2.8rem)' }}>Bachelor of Computer Science (Software Development) with Honours</h2>
              <p className="mt-2 text-lg font-light">Universiti Teknikal Malaysia Melaka · 2024 - now</p>
            </div>
            <div className="rounded-3xl bg-paper-light px-6 py-4 text-center text-brand">
              <p className="text-5xl font-black leading-none">3rd</p>
              <p className="text-sm font-semibold uppercase tracking-widest">year student</p>
            </div>
          </div>
        </FadeIn>
      </section>

      {/* timeline */}
      <section className="px-6 md:px-10 pb-20" aria-labelledby="tl">
        <div className="mx-auto max-w-5xl">
          <h2 id="tl" className="mb-10 text-3xl md:text-4xl font-black uppercase">Education timeline</h2>
          <ol ref={ref} className="relative">
            <div className="absolute left-[27px] top-0 h-full w-1 rounded bg-brand/15" aria-hidden="true" />
            <motion.div className="absolute left-[27px] top-0 h-full w-1 origin-top rounded bg-brand" style={{ scaleY: fill }} aria-hidden="true" />
            {schools.map((s, i) => (
              <FadeIn as="li" key={s.name} delay={i * 0.1} x={40} y={0} className="relative mb-8 pl-20 last:mb-0">
                <span className="absolute left-0 top-2 flex h-14 w-14 items-center justify-center rounded-full border-4 border-white bg-brand text-white shadow-md">
                  <s.icon size={24} aria-hidden="true" />
                </span>
                <div className="rounded-3xl border-2 border-black/10 bg-paper-light p-6 transition-colors hover:border-brand">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="text-sm font-semibold uppercase tracking-widest text-brand">{s.level}</p>
                    <span className="rounded-full bg-brand-soft px-3 py-1 text-sm font-semibold text-brand">{s.years}</span>
                  </div>
                  <h3 className="mt-1 text-2xl font-bold">{s.name}</h3>
                  <p className="mt-1 text-lg font-light text-neutral-700">{s.qualification}</p>
                  {s.note && <p className="mt-3 inline-flex items-center gap-2 font-medium text-brand"><CheckCircle2 size={18} aria-hidden="true" /> {s.note}</p>}
                </div>
              </FadeIn>
            ))}
          </ol>
        </div>
      </section>

      {/* qualifications */}
      <section className="bg-paper-deep/60 px-6 md:px-10 py-16">
        <div className="mx-auto max-w-7xl">
          <h2 className="mb-8 text-3xl md:text-4xl font-black uppercase">Qualifications</h2>
          <div className="grid gap-4 md:grid-cols-3">
            {[['SPM', '2021', 'SMK Durian Tunggal'], ['Matriculation', '2021 - 2023', 'Kolej Matrikulasi Melaka'], ['Bachelor Degree', '2024 - now', 'UTeM']].map(([q, y, w], i) => (
              <FadeIn key={q} delay={i * 0.1} className="rounded-3xl bg-paper-light p-6">
                <p className="hero-heading text-4xl font-black uppercase">{q}</p>
                <p className="mt-1 text-lg font-semibold">{y}</p>
                <p className="font-light text-neutral-700">{w}</p>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* achievements */}
      <section className="px-6 md:px-10 py-20" aria-labelledby="ach">
        <div className="mx-auto max-w-7xl">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <h2 id="ach" className="text-3xl md:text-4xl font-black uppercase">Achievements</h2>
            <div role="group" aria-label="Sort achievements" className="inline-flex rounded-full border-2 border-brand p-1">
              {[['Newest first', true], ['Oldest first', false]].map(([l, v]) => (
                <button key={String(l)} onClick={() => setSortNew(v as boolean)} aria-pressed={sortNew === v}
                  className={`rounded-full px-4 py-2 text-sm font-semibold uppercase tracking-wider transition-colors ${sortNew === v ? 'bg-brand text-white' : 'text-brand hover:bg-brand-soft'}`}>
                  {l as string}
                </button>
              ))}
            </div>
          </div>
          <motion.ul layout className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {list.map(a => (
              <motion.li layout key={a.title} transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                className="group flex items-start gap-4 rounded-3xl border-2 border-black/10 p-6 transition-colors hover:border-brand hover:bg-brand hover:text-white">
                <span className="rounded-2xl bg-brand-soft p-3 text-brand transition-colors group-hover:bg-paper-light"><a.icon size={28} aria-hidden="true" /></span>
                <div>
                  <p className="text-3xl font-black text-brand group-hover:text-white">{a.year}</p>
                  <p className="text-lg font-medium leading-snug">{a.title}</p>
                </div>
              </motion.li>
            ))}
          </motion.ul>
        </div>
      </section>
    </>
  );
}
