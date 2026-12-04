import { NavLink, Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { pages } from '../lib/data';

const linkCls = 'font-medium uppercase tracking-wider transition-opacity duration-200 hover:opacity-70';

export default function Navbar({ variant = 'page' }: { variant?: 'home' | 'page' }) {
  const [open, setOpen] = useState(false);
  useEffect(() => { document.body.style.overflow = open ? 'hidden' : ''; }, [open]);
  const links = pages.filter(p => p.to !== '/');

  const mobile = (
    <>
      <button
        onClick={() => setOpen(true)}
        className="sm:hidden inline-flex items-center gap-2 rounded-full bg-brand px-4 py-2 text-sm font-semibold uppercase tracking-wider text-white"
        aria-label="Open menu" aria-expanded={open}
      >
        <Menu size={18} /> Menu
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] flex flex-col bg-brand px-6 pt-6 text-white"
            role="dialog" aria-modal="true" aria-label="Site menu"
          >
            <div className="flex items-center justify-between">
              <span className="text-2xl font-black">DANI.</span>
              <button onClick={() => setOpen(false)} className="rounded-full bg-paper-light p-2 text-brand" aria-label="Close menu"><X /></button>
            </div>
            <nav className="mt-10 flex flex-col gap-2">
              {pages.map((p, i) => (
                <motion.div key={p.to} initial={{ x: -30, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: i * 0.05 }}>
                  <NavLink
                    to={p.to} end onClick={() => setOpen(false)}
                    className={({ isActive }) => `block border-b border-white/30 py-3 text-4xl font-black uppercase ${isActive ? 'opacity-100' : 'opacity-75'}`}
                  >
                    {p.label}
                  </NavLink>
                </motion.div>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );

  if (variant === 'home') {
    return (
      <nav aria-label="Main" className="relative z-30 flex items-center justify-between px-6 md:px-10 pt-6 md:pt-8 text-brand-ink">
        <Link to="/" className="sm:hidden text-2xl font-black text-brand">DANI.</Link>
        {links.map(p => (
          <NavLink key={p.to} to={p.to} className={`hidden sm:block ${linkCls} text-sm md:text-lg lg:text-[1.4rem]`}>{p.label}</NavLink>
        ))}
        {mobile}
      </nav>
    );
  }

  return (
    <header className="sticky top-0 z-50 border-b border-black/10 bg-paper-light/90 backdrop-blur">
      <nav aria-label="Main" className="mx-auto flex max-w-7xl items-center justify-between px-6 md:px-10 py-4">
        <Link to="/" className="text-2xl md:text-3xl font-black tracking-tight text-brand" aria-label="Home">DANI.</Link>
        <ul className="hidden sm:flex items-center gap-1 md:gap-2">
          {pages.map(p => (
            <li key={p.to}>
              <NavLink
                to={p.to} end
                className={({ isActive }) =>
                  `relative rounded-full px-3 md:px-4 py-2 text-sm md:text-base font-medium uppercase tracking-wider transition-colors ${
                    isActive ? 'bg-brand text-white' : 'text-brand-ink hover:bg-brand-soft hover:text-brand'
                  }`}
              >
                {p.label}
              </NavLink>
            </li>
          ))}
        </ul>
        {mobile}
      </nav>
    </header>
  );
}
