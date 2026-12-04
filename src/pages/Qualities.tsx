import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Code2, Terminal, Database, Github, Container, Coffee, Smartphone, Cpu, Gamepad2 } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import FadeIn from '../components/FadeIn';
import { qualities, skills } from '../lib/data';

const skillIcon: Record<string, typeof Code2> = {
  Python: Code2, Linux: Terminal, MySQL: Database, GitHub: Github, Docker: Container, Java: Coffee, Kotlin: Smartphone, 'C++': Cpu, 'Roblox Studio': Gamepad2,
};

export default function Qualities() {
  const [active, setActive] = useState(0);
  const q = qualities[active];
  return (
    <>
      <PageHeader title="Qualities" kicker="Personal qualities & skills" intro="The values I bring to every team and the tools I am experienced with. Pick a quality to read more." />

      {/* interactive selector: list on the left, detail on the right */}
      <section className="px-6 md:px-10 pb-20">
        <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-[1fr_1fr]">
          <ul className="grid grid-cols-2 gap-3" role="tablist" aria-label="Personal qualities">
            {qualities.map((x, i) => (
              <li key={x.name}>
                <button role="tab" aria-selected={active === i} onClick={() => setActive(i)} onMouseEnter={() => setActive(i)}
                  className={`flex w-full items-center gap-3 rounded-3xl border-2 p-4 text-left transition-all ${active === i ? 'border-brand bg-brand text-white shadow-lg shadow-brand/20' : 'border-black/10 bg-paper-light hover:border-brand'}`}>
                  <x.icon size={26} className={active === i ? 'text-white' : 'text-brand'} aria-hidden="true" />
                  <span className="text-base sm:text-lg font-semibold">{x.name}</span>
                </button>
              </li>
            ))}
          </ul>
          <div className="relative min-h-[320px] overflow-hidden rounded-[40px] bg-brand p-8 md:p-12 text-white" role="tabpanel" aria-live="polite">
            <AnimatePresence mode="wait">
              <motion.div key={q.name} initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }} transition={{ duration: 0.25 }}>
                <q.icon size={64} aria-hidden="true" />
                <p className="mt-6 text-sm uppercase tracking-[0.3em] opacity-85">Quality {String(active + 1).padStart(2, '0')} / {String(qualities.length).padStart(2, '0')}</p>
                <h2 className="font-black uppercase leading-none" style={{ fontSize: 'clamp(2.2rem, 5vw, 4.5rem)' }}>{q.name}</h2>
                <p className="mt-5 max-w-md text-xl font-light leading-relaxed">{q.desc}</p>
              </motion.div>
            </AnimatePresence>
            <q.icon aria-hidden="true" className="pointer-events-none absolute -bottom-10 -right-10 opacity-10" size={260} />
          </div>
        </div>
      </section>

      {/* all qualities at a glance (also good for printing / screenshots) */}
      <section className="bg-paper-deep/60 px-6 md:px-10 py-16">
        <div className="mx-auto max-w-7xl">
          <h2 className="mb-8 text-3xl md:text-4xl font-black uppercase">At a glance</h2>
          <div className="overflow-hidden rounded-3xl border-2 border-brand bg-paper-light">
            <table className="w-full text-left">
              <thead className="bg-brand text-white">
                <tr><th scope="col" className="p-4 text-sm uppercase tracking-widest">Quality</th><th scope="col" className="p-4 text-sm uppercase tracking-widest">What it means</th></tr>
              </thead>
              <tbody>
                {qualities.map((x, i) => (
                  <tr key={x.name} className={i % 2 ? 'bg-brand-soft/60' : ''}>
                    <th scope="row" className="p-4 align-top font-semibold"><span className="inline-flex items-center gap-2"><x.icon size={18} className="text-brand" aria-hidden="true" />{x.name}</span></th>
                    <td className="p-4 font-light">{x.desc}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* skills */}
      <section className="px-6 md:px-10 py-20" aria-labelledby="sk">
        <div className="mx-auto max-w-7xl">
          <h2 id="sk" className="mb-2 text-3xl md:text-4xl font-black uppercase">Experienced at</h2>
          <p className="mb-8 text-lg font-light text-neutral-700">Languages, platforms and tools I have used in coursework and projects.</p>
          <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
            {skills.map((s, i) => {
              const Icon = skillIcon[s] ?? Code2;
              return (
                <FadeIn as="li" key={s} delay={i * 0.05}>
                  <motion.div whileHover={{ y: -6, rotate: -2 }} className="flex h-full flex-col items-center gap-3 rounded-3xl border-2 border-brand bg-paper-light p-6 text-center">
                    <span className="rounded-2xl bg-brand p-4 text-white"><Icon size={32} aria-hidden="true" /></span>
                    <span className="text-xl font-bold">{s}</span>
                  </motion.div>
                </FadeIn>
              );
            })}
          </ul>
        </div>
      </section>
    </>
  );
}
