import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import FadeIn from './FadeIn';

export default function PageHeader({ title, kicker, intro }: { title: string; kicker: string; intro: string }) {
  return (
    <section className="relative overflow-hidden px-6 md:px-10 pt-10 pb-14 md:pt-14 md:pb-20">
      <div className="mx-auto max-w-7xl">
        <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-1 text-sm uppercase tracking-wider text-neutral-500">
          <Link to="/" className="hover:text-brand">Home</Link>
          <ChevronRight size={14} aria-hidden="true" />
          <span aria-current="page" className="font-semibold text-brand">{title}</span>
        </nav>
        <FadeIn y={20}><p className="text-base md:text-lg font-semibold uppercase tracking-[0.25em] text-brand">{kicker}</p></FadeIn>
        <FadeIn delay={0.1} y={40} as="h1" className="hero-heading font-black uppercase leading-none tracking-tight" style={{ fontSize: 'clamp(3.2rem, 11vw, 150px)' }}>
          {title}
        </FadeIn>
        <FadeIn delay={0.2} as="p" className="mt-6 max-w-2xl font-light leading-relaxed text-neutral-700" style={{ fontSize: 'clamp(1.05rem, 1.6vw, 1.3rem)' }}>
          {intro}
        </FadeIn>
      </div>
      <div aria-hidden="true" className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-brand/10 blur-2xl" />
    </section>
  );
}
