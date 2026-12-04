import { Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import Navbar from './components/Navbar';
import { InkDefs } from './components/ink/Ink';
import PageFrame from './components/ink/PageFrame';
import InkCurtain, { CURTAIN_COVER } from './components/ink/InkCurtain';
import Footer from './components/Footer';
import Home from './pages/Home';
import About from './pages/About';
import Academic from './pages/Academic';
import Projects from './pages/Projects';
import Qualities from './pages/Qualities';
import Contact from './pages/Contact';

const TITLES: Record<string, string> = {
  '/': 'Dani -- Software Developer',
  '/about': 'About -- Dani',
  '/academic': 'Academic -- Dani',
  '/projects': 'Projects -- Dani',
  '/qualities': 'Qualities -- Dani',
  '/contact': 'Contact -- Dani',
};

function BackToTop() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const on = () => setShow(window.scrollY > 700);
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);
  return (
    <AnimatePresence>
      {show && (
        <motion.button
          initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.6 }}
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="fixed bottom-5 right-5 z-40 rounded-full bg-brand p-4 text-white shadow-lg shadow-brand/30 transition-transform hover:scale-110"
          aria-label="Back to top"
        >
          <ArrowUp />
        </motion.button>
      )}
    </AnimatePresence>
  );
}

export default function App() {
  const location = useLocation();
  const isHome = location.pathname === '/';
  useEffect(() => {
    document.title = TITLES[location.pathname] ?? 'Dani';
  }, [location.pathname]);

  return (
    <div style={{ overflowX: 'clip' }} className="font-kanit min-h-screen">
      <InkDefs />
      <a href="#main" className="skip-link">Skip to content</a>
      <AnimatePresence>{!isHome && <PageFrame key="frame" />}</AnimatePresence>
      {!isHome && <Navbar variant="page" />}
      <AnimatePresence mode="wait" onExitComplete={() => window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior })}>
        <motion.main
          id="main"
          key={location.pathname}
          className={`relative z-10 ${isHome ? '' : 'md:px-[clamp(40px,11vw,190px)]'}`}
          initial={{ opacity: 0 }} animate={{ opacity: 1, transition: { duration: 0.35 } }}
          exit={{ opacity: 0, transition: { duration: 0.2, delay: CURTAIN_COVER - 0.2 } }}
        >
          <Routes location={location}>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/academic" element={<Academic />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/qualities" element={<Qualities />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="*" element={<Home />} />
          </Routes>
        </motion.main>
      </AnimatePresence>
      <div className="relative z-10"><Footer /></div>
      <BackToTop />
      <InkCurtain />
    </div>
  );
}
