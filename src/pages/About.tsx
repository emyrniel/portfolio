import { User, GraduationCap, MapPin, Mail, Phone, Github, Linkedin, Quote, CalendarDays, Wrench, Trophy, Gamepad2 } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import FadeIn from '../components/FadeIn';
import { ContactButton, GhostButton } from '../components/Buttons';
import { asset, profile, skills, achievements } from '../lib/data';

export default function About() {
  const details = [
    { icon: User, label: 'Full name', value: profile.fullName },
    { icon: GraduationCap, label: 'Current status', value: profile.status },
    { icon: MapPin, label: 'Address', value: `Currently living in ${profile.location}` },
    { icon: Mail, label: 'Email', value: profile.email, href: `mailto:${profile.email}` },
    { icon: Phone, label: 'Phone', value: profile.phoneDisplay, href: `tel:${profile.phone}` },
    { icon: Github, label: 'GitHub', value: profile.github, href: profile.githubUrl },
    { icon: Linkedin, label: 'LinkedIn', value: profile.linkedin, href: profile.linkedinUrl },
  ];
  const facts = [
    { icon: CalendarDays, n: '3rd', t: 'Year at UTeM' },
    { icon: Wrench, n: String(skills.length), t: 'Tools & languages' },
    { icon: Trophy, n: String(achievements.length), t: 'Achievements' },
    { icon: Gamepad2, n: '1', t: 'Game in progress' },
  ];
  return (
    <>
      <PageHeader title="About" kicker="Personal & contact details" intro="Hello! I'm Dani. Here is a little about who I am, where I am, and how you can reach me." />

      <section className="px-6 md:px-10 pb-20">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
          <FadeIn x={-40} y={0} className="relative">
            <div className="overflow-hidden rounded-[40px] bg-brand">
              <img src={asset('face/rest.png')} alt="Portrait of Emirul Daniel" className="mx-auto w-full max-w-md translate-y-6" />
            </div>
            <div className="absolute -bottom-6 left-6 right-6 rounded-3xl border-2 border-brand bg-paper-light p-5 shadow-lg">
              <p className="text-sm uppercase tracking-widest text-brand">Hi, I'm</p>
              <p className="text-2xl font-black uppercase leading-tight">{profile.fullName}</p>
            </div>
          </FadeIn>

          <div className="mt-8 lg:mt-0">
            <FadeIn as="blockquote" className="relative rounded-[32px] bg-brand p-8 md:p-10 text-white">
              <Quote className="absolute -top-5 left-8 rounded-full bg-paper-light p-2 text-brand" size={44} aria-hidden="true" />
              <p className="font-light leading-relaxed" style={{ fontSize: 'clamp(1.1rem, 1.8vw, 1.45rem)' }}>{profile.intro}</p>
              <footer className="mt-4 font-semibold uppercase tracking-widest">— Dani</footer>
            </FadeIn>

            <h2 className="mt-12 mb-4 text-2xl font-black uppercase">Personal details</h2>
            <dl className="divide-y divide-black/10 rounded-3xl border-2 border-black/10">
              {details.map((d, i) => (
                <FadeIn key={d.label} delay={i * 0.05} className="flex items-center gap-4 p-4 md:p-5">
                  <span className="rounded-2xl bg-brand-soft p-3 text-brand"><d.icon size={22} aria-hidden="true" /></span>
                  <div className="min-w-0">
                    <dt className="text-sm uppercase tracking-widest text-neutral-500">{d.label}</dt>
                    <dd className="text-lg font-medium break-words">
                      {d.href ? <a href={d.href} target={d.href.startsWith('http') ? '_blank' : undefined} rel="noreferrer" className="text-brand-ink underline decoration-brand/40 underline-offset-4 hover:text-brand">{d.value}</a> : d.value}
                    </dd>
                  </div>
                </FadeIn>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <section className="bg-paper-deep/60 px-6 md:px-10 py-16">
        <div className="mx-auto max-w-7xl">
          <h2 className="mb-8 text-center text-3xl font-black uppercase">Quick facts</h2>
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            {facts.map((f, i) => (
              <FadeIn key={f.t} delay={i * 0.08} className="rounded-3xl bg-paper-light p-6 text-center shadow-sm">
                <f.icon className="mx-auto text-brand" size={32} aria-hidden="true" />
                <p className="hero-heading mt-2 font-black leading-none" style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)' }}>{f.n}</p>
                <p className="mt-1 font-medium uppercase tracking-wider">{f.t}</p>
              </FadeIn>
            ))}
          </div>
          <div className="mt-12 flex flex-wrap justify-center gap-4">
            <GhostButton to="/academic">See my academic history</GhostButton>
            <ContactButton />
          </div>
        </div>
      </section>
    </>
  );
}
