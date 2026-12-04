import { Link } from 'react-router-dom';
import type { ReactNode } from 'react';

const contactStyle = {
  background: 'linear-gradient(123deg, #6E0000 7%, #FF0000 40%, #FF3B3B 72%, #B30000 100%)',
  boxShadow: '0px 4px 4px rgba(255, 0, 0, 0.25), 4px 4px 12px #FF6B6B inset',
  outline: '2px solid #FFFFFF',
  outlineOffset: '-3px',
};

export function ContactButton({ label = 'Contact Me', to = '/contact' }: { label?: string; to?: string }) {
  return (
    <Link
      to={to}
      className="contact-btn inline-block whitespace-nowrap rounded-full px-8 py-3 sm:px-10 sm:py-3.5 md:px-12 md:py-4 text-sm sm:text-sm md:text-base font-semibold uppercase tracking-widest text-white transition-transform duration-200 hover:scale-105 active:scale-95"
      style={contactStyle}
    >
      {label}
    </Link>
  );
}

export function GhostButton({ children, to, href, light = false }: { children: ReactNode; to?: string; href?: string; light?: boolean }) {
  const cls = `inline-flex items-center gap-2 rounded-full border-2 px-8 py-3 sm:px-10 sm:py-3.5 text-sm sm:text-base font-medium uppercase tracking-widest transition-colors duration-200 ${
    light ? 'border-white text-white hover:bg-paper-light/15' : 'border-brand text-brand hover:bg-brand/10'
  }`;
  if (href) return <a href={href} target="_blank" rel="noreferrer" className={cls}>{children}</a>;
  return <Link to={to ?? '/'} className={cls}>{children}</Link>;
}
