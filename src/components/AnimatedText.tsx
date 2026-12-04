import { motion, useScroll, useTransform, type MotionValue } from 'framer-motion';
import { useRef, type CSSProperties } from 'react';

function Char({ c, range, progress }: { c: string; range: [number, number]; progress: MotionValue<number> }) {
  const opacity = useTransform(progress, range, [0.2, 1]);
  return (
    <span style={{ position: 'relative' }}>
      <span style={{ visibility: 'hidden' }}>{c}</span>
      <motion.span style={{ position: 'absolute', left: 0, top: 0, opacity }}>{c}</motion.span>
    </span>
  );
}

// Character-by-character scroll-reveal text
export default function AnimatedText({ text, className, style }: { text: string; className?: string; style?: CSSProperties }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.8', 'end 0.2'] });
  const chars = text.split('');
  return (
    <p ref={ref} className={className} style={style} aria-label={text}>
      <span aria-hidden="true">
        {chars.map((c, i) => (
          <Char key={i} c={c} progress={scrollYProgress} range={[i / chars.length, (i + 1) / chars.length]} />
        ))}
      </span>
    </p>
  );
}
