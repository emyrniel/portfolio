import { motion, useReducedMotion } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { Seal } from './Ink';
import { pages } from '../../lib/data';

// Page change: a wash of red ink floods the screen from the bottom, the new page is laid
// underneath while it is covered, then the ink drains away upwards.
export const CURTAIN_COVER = 0.45; // seconds until the screen is fully covered

export default function InkCurtain() {
  const { pathname } = useLocation();
  const reduce = useReducedMotion();
  const first = useRef(true);
  const [run, setRun] = useState(0);
  useEffect(() => {
    if (first.current) { first.current = false; return; }
    setRun(r => r + 1);
  }, [pathname]);
  if (!run || reduce) return null;
  const label = pages.find(p => p.to === pathname)?.label ?? '';
  const total = 1.25;
  const c = CURTAIN_COVER / total;
  return (
    <motion.div
      key={run}
      className="pointer-events-none fixed inset-0 z-[90] flex items-center justify-center"
      style={{ backgroundColor: '#B3121B', backgroundImage: 'var(--paper-grain), var(--paper-blotch)' }}
      initial={{ clipPath: 'ellipse(150% 0% at 50% 100%)' }}
      animate={{ clipPath: ['ellipse(150% 0% at 50% 100%)', 'ellipse(150% 140% at 50% 100%)', 'ellipse(150% 140% at 50% 0%)', 'ellipse(150% 0% at 50% 0%)'] }}
      transition={{ duration: total, times: [0, c, c + 0.12, 1], ease: [0.65, 0, 0.35, 1] }}
      aria-hidden="true"
    >
      <motion.div className="flex flex-col items-center gap-4 text-[#F3EADB]"
        initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: [0, 1, 1, 0], scale: [0.9, 1, 1, 1.05] }}
        transition={{ duration: total, times: [0, c, c + 0.15, 0.8] }}>
        <svg width="140" height="140" viewBox="0 0 200 200">
          <motion.path d="M150 40 A80 80 0 1 0 172 112" stroke="#F3EADB" strokeWidth="14" strokeLinecap="round" fill="none" filter="url(#brush)"
            initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.6, delay: 0.1 }} />
        </svg>
        <span className="text-4xl md:text-6xl font-black uppercase tracking-[0.2em]">{label}</span>
        <Seal char="夢" size={36} />
      </motion.div>
    </motion.div>
  );
}
