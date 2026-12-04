import { useState, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Mail, Phone, Github, Linkedin, MapPin, Copy, Check, Send, MessageCircle } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import FadeIn from '../components/FadeIn';
import { profile } from '../lib/data';

export default function Contact() {
  const [copied, setCopied] = useState<string | null>(null);
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sent, setSent] = useState(false);

  const copy = async (text: string, key: string) => {
    try { await navigator.clipboard.writeText(text); setCopied(key); setTimeout(() => setCopied(null), 1800); } catch { /* clipboard blocked */ }
  };

  const cards = [
    { key: 'email', icon: Mail, label: 'Email', value: profile.email, href: `mailto:${profile.email}`, copy: profile.email, action: 'Send email' },
    { key: 'phone', icon: Phone, label: 'Phone', value: profile.phoneDisplay, href: `tel:${profile.phone}`, copy: profile.phone, action: 'Call' },
    { key: 'wa', icon: MessageCircle, label: 'WhatsApp', value: profile.phoneDisplay, href: `https://wa.me/${profile.phone.replace('+', '')}`, action: 'Chat' },
    { key: 'gh', icon: Github, label: 'GitHub', value: profile.github, href: profile.githubUrl, action: 'Visit' },
    { key: 'li', icon: Linkedin, label: 'LinkedIn', value: profile.linkedin, href: profile.linkedinUrl, action: 'Connect' },
    { key: 'loc', icon: MapPin, label: 'Location', value: profile.location, href: 'https://www.google.com/maps/place/Melaka,+Malaysia', action: 'Open map' },
  ];

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const er: Record<string, string> = {};
    if (!form.name.trim()) er.name = 'Please tell me your name.';
    if (!/^\S+@\S+\.\S+$/.test(form.email)) er.email = 'Please enter a valid email, like name@example.com.';
    if (form.message.trim().length < 10) er.message = 'Your message needs at least 10 characters.';
    setErrors(er);
    if (Object.keys(er).length) return;
    const body = encodeURIComponent(`${form.message}\n\n— ${form.name} (${form.email})`);
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent('Portfolio enquiry from ' + form.name)}&body=${body}`;
    setSent(true);
  };

  const field = 'w-full rounded-2xl border-2 bg-paper-light px-5 py-4 text-lg outline-none transition-colors focus:border-brand';

  return (
    <>
      <PageHeader title="Contact" kicker="Let's talk" intro="Open to internships, part-time work and collaborations. Pick whichever way is easiest for you." />

      <section className="px-6 md:px-10 pb-20">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-2">
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
            {cards.map((c, i) => (
              <FadeIn as="li" key={c.key} delay={i * 0.06} className="flex flex-col justify-between rounded-3xl border-2 border-black/10 p-5 transition-colors hover:border-brand">
                <div className="flex items-center gap-3">
                  <span className="rounded-2xl bg-brand p-3 text-white"><c.icon size={22} aria-hidden="true" /></span>
                  <div className="min-w-0">
                    <p className="text-sm uppercase tracking-widest text-neutral-500">{c.label}</p>
                    <p className="break-words text-base sm:text-lg font-semibold">{c.value}</p>
                  </div>
                </div>
                <div className="mt-4 flex gap-2">
                  <a href={c.href} target={c.href.startsWith('http') ? '_blank' : undefined} rel="noreferrer"
                    className="flex-1 rounded-full bg-brand px-4 py-2 text-center text-sm font-semibold uppercase tracking-wider text-white transition-transform hover:scale-[1.03]">
                    {c.action}
                  </a>
                  {c.copy && (
                    <button onClick={() => copy(c.copy!, c.key)} className="rounded-full border-2 border-brand px-3 text-brand hover:bg-brand-soft" aria-label={`Copy ${c.label}`}>
                      {copied === c.key ? <Check size={18} /> : <Copy size={18} />}
                    </button>
                  )}
                </div>
              </FadeIn>
            ))}
          </ul>

          <FadeIn x={40} y={0}>
            <form onSubmit={submit} noValidate className="rounded-[40px] bg-brand p-6 sm:p-10 text-white">
              <h2 className="text-3xl font-black uppercase">Send a message</h2>
              <p className="mb-6 font-light">This opens your email app with the message ready to send.</p>
              {(['name', 'email', 'message'] as const).map(k => (
                <div key={k} className="mb-5">
                  <label htmlFor={k} className="mb-2 block text-sm font-semibold uppercase tracking-widest">
                    {k === 'name' ? 'Your name' : k === 'email' ? 'Your email' : 'Message'}
                  </label>
                  {k === 'message' ? (
                    <textarea id={k} rows={5} value={form[k]} onChange={e => setForm({ ...form, [k]: e.target.value })}
                      className={`${field} text-brand-ink ${errors[k] ? 'border-yellow-300' : 'border-transparent'}`} aria-invalid={!!errors[k]} aria-describedby={`${k}-err`} />
                  ) : (
                    <input id={k} type={k === 'email' ? 'email' : 'text'} value={form[k]} onChange={e => setForm({ ...form, [k]: e.target.value })}
                      autoComplete={k} className={`${field} text-brand-ink ${errors[k] ? 'border-yellow-300' : 'border-transparent'}`} aria-invalid={!!errors[k]} aria-describedby={`${k}-err`} />
                  )}
                  {errors[k] && <p id={`${k}-err`} className="mt-2 rounded-xl bg-paper-light px-3 py-2 font-medium text-brand">⚠ {errors[k]}</p>}
                </div>
              ))}
              <button type="submit" className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-paper-light px-8 py-4 text-lg font-bold uppercase tracking-widest text-brand transition-transform hover:scale-[1.02] active:scale-95">
                <Send size={20} aria-hidden="true" /> Send
              </button>
              <AnimatePresence>
                {sent && <motion.p initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mt-4 text-center font-medium">Thanks! Your email app should open now.</motion.p>}
              </AnimatePresence>
            </form>
          </FadeIn>
        </div>
      </section>

      <AnimatePresence>
        {copied && (
          <motion.div role="status" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 20 }}
            className="fixed bottom-6 left-1/2 z-50 -translate-x-1/2 rounded-full bg-brand-ink px-6 py-3 font-medium text-white shadow-lg">
            Copied to clipboard
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
