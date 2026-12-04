import { Link, useLocation } from 'react-router-dom';
import { ArrowRight, ArrowLeft, Mail, Phone, Github, Linkedin, MapPin } from 'lucide-react';
import { pages, profile } from '../lib/data';

export default function Footer() {
  const { pathname } = useLocation();
  const i = pages.findIndex(p => p.to === pathname);
  const prev = i > 0 ? pages[i - 1] : null;
  const next = i >= 0 && i < pages.length - 1 ? pages[i + 1] : null;

  return (
    <footer className="bg-brand text-white">
      {/* previous / next page: a simple linear path through the portfolio */}
      <div className="mx-auto grid max-w-7xl gap-4 px-6 md:px-10 pt-14 sm:grid-cols-2">
        {prev ? (
          <Link to={prev.to} className="group rounded-3xl border-2 border-white/40 p-6 transition-colors hover:bg-paper-light hover:text-brand">
            <span className="flex items-center gap-2 text-sm uppercase tracking-widest opacity-80"><ArrowLeft size={16} /> Previous</span>
            <span className="mt-1 block text-3xl font-black uppercase">{prev.label}</span>
          </Link>
        ) : <div className="hidden sm:block" />}
        {next && (
          <Link to={next.to} className="group rounded-3xl border-2 border-white/40 p-6 text-right transition-colors hover:bg-paper-light hover:text-brand">
            <span className="flex items-center justify-end gap-2 text-sm uppercase tracking-widest opacity-80">Next <ArrowRight size={16} /></span>
            <span className="mt-1 block text-3xl font-black uppercase">{next.label}</span>
          </Link>
        )}
      </div>

      <div className="mx-auto grid max-w-7xl gap-10 px-6 md:px-10 py-14 md:grid-cols-3">
        <div>
          <p className="text-4xl font-black">DANI.</p>
          <p className="mt-3 max-w-xs font-light leading-relaxed">{profile.fullName}<br />{profile.role}, UTeM.</p>
        </div>
        <nav aria-label="Footer">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest opacity-80">Pages</p>
          <ul className="grid grid-cols-2 gap-2">
            {pages.map(p => <li key={p.to}><Link to={p.to} className="hover:underline">{p.label}</Link></li>)}
          </ul>
        </nav>
        <div>
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest opacity-80">Reach me</p>
          <ul className="space-y-2">
            <li><a className="inline-flex items-center gap-2 hover:underline" href={`mailto:${profile.email}`}><Mail size={18} /> {profile.email}</a></li>
            <li><a className="inline-flex items-center gap-2 hover:underline" href={`tel:${profile.phone}`}><Phone size={18} /> {profile.phoneDisplay}</a></li>
            <li><a className="inline-flex items-center gap-2 hover:underline" href={profile.githubUrl} target="_blank" rel="noreferrer"><Github size={18} /> {profile.github}</a></li>
            <li><a className="inline-flex items-center gap-2 hover:underline" href={profile.linkedinUrl} target="_blank" rel="noreferrer"><Linkedin size={18} /> {profile.linkedin}</a></li>
            <li className="inline-flex items-center gap-2"><MapPin size={18} /> {profile.location}</li>
          </ul>
        </div>
      </div>
      <p className="border-t border-white/25 py-6 text-center text-sm opacity-80">© 2026 {profile.fullName}. Built with React for the HCI course, UTeM.</p>
    </footer>
  );
}
