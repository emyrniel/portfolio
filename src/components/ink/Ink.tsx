// Hand-drawn "sumi-e" ink pieces, all original SVG (no copied artwork).
import { motion, useReducedMotion } from 'framer-motion';
import { useMemo } from 'react';

/* ---------- shared filters & gradients: rendered once in App ---------- */
export function InkDefs() {
  return (
    <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true" focusable="false">
      <defs>
        {/* rough, bristly brush edge */}
        <filter id="brush" x="-10%" y="-10%" width="120%" height="120%">
          <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="3" seed="3" result="t" />
          <feDisplacementMap in="SourceGraphic" in2="t" scale="14" xChannelSelector="R" yChannelSelector="G" />
        </filter>
        <filter id="roughInk" x="-10%" y="-10%" width="120%" height="120%">
          <feTurbulence type="fractalNoise" baseFrequency="0.06" numOctaves="2" seed="9" result="t" />
          <feDisplacementMap in="SourceGraphic" in2="t" scale="6" xChannelSelector="R" yChannelSelector="G" />
        </filter>
        {/* dry-brush streaks inside a stroke */}
        <filter id="dryBrush" x="-10%" y="-10%" width="120%" height="120%">
          <feTurbulence type="fractalNoise" baseFrequency="0.9 0.02" numOctaves="2" seed="4" result="s" />
          <feColorMatrix in="s" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -2.4 1.5" result="m" />
          <feComposite in="SourceGraphic" in2="m" operator="in" result="c" />
          <feTurbulence type="fractalNoise" baseFrequency="0.04" numOctaves="3" seed="2" result="t" />
          <feDisplacementMap in="c" in2="t" scale="12" xChannelSelector="R" yChannelSelector="G" />
        </filter>
        <filter id="softGlow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="18" />
        </filter>
        <radialGradient id="petalGrad" cx="50%" cy="85%" r="85%">
          <stop offset="0%" stopColor="#8E0A14" />
          <stop offset="45%" stopColor="#D41A28" />
          <stop offset="100%" stopColor="#F2414A" />
        </radialGradient>
        <radialGradient id="moonGrad" cx="40%" cy="35%" r="70%">
          <stop offset="0%" stopColor="#F0644C" />
          <stop offset="60%" stopColor="#B8221B" />
          <stop offset="100%" stopColor="#6E0D0A" />
        </radialGradient>
        <linearGradient id="goldGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#F1DDA0" />
          <stop offset="100%" stopColor="#B98D3E" />
        </linearGradient>
        <linearGradient id="bladeGrad" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#7C8590" />
          <stop offset="50%" stopColor="#F4F6F8" />
          <stop offset="100%" stopColor="#9AA3AD" />
        </linearGradient>
        <pattern id="asanoha" width="24" height="42" patternUnits="userSpaceOnUse">
          <rect width="24" height="42" fill="#1C0B0B" />
          <path d="M12 0v42M0 0l24 42M24 0L0 42M0 21h24M0 0l12 21 12-21M0 42l12-21 12 21" stroke="#8A6A33" strokeWidth=".7" fill="none" opacity=".75" />
        </pattern>
      </defs>
    </svg>
  );
}

/* ---------- seeded random, so splatters look hand-placed but never jump around ---------- */
export function rng(seed: number) {
  return () => {
    seed |= 0; seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/* ---------- plum blossom ---------- */
export function Blossom({ x, y, r = 16, rot = 0, delay = 0 }: { x: number; y: number; r?: number; rot?: number; delay?: number }) {
  const reduce = useReducedMotion();
  const petal = `M0 0 C ${-r * .62} ${-r * .3} ${-r * .66} ${-r * 1.08} ${-r * .14} ${-r * 1.12} L 0 ${-r * .96} L ${r * .14} ${-r * 1.12} C ${r * .66} ${-r * 1.08} ${r * .62} ${-r * .3} 0 0Z`;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot})`}>
      <motion.g
        initial={reduce ? false : { scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay, type: 'spring', stiffness: 160, damping: 14 }}
      >
        {[0, 1, 2, 3, 4].map(i => (
          <path key={i} d={petal} transform={`rotate(${i * 72})`} fill="url(#petalGrad)" stroke="#7A0610" strokeWidth={r * .05} />
        ))}
        {Array.from({ length: 9 }, (_, i) => {
          const a = (i / 9) * Math.PI * 2, L = r * (.48 + (i % 3) * .08);
          return (
            <g key={i}>
              <line x1="0" y1="0" x2={Math.cos(a) * L} y2={Math.sin(a) * L} stroke="#4A0508" strokeWidth={r * .045} />
              <circle cx={Math.cos(a) * L} cy={Math.sin(a) * L} r={r * .07} fill="#2A0405" />
            </g>
          );
        })}
        <circle r={r * .2} fill="#6B0710" />
      </motion.g>
    </g>
  );
}

export function Bud({ x, y, r = 5, delay = 0 }: { x: number; y: number; r?: number; delay?: number }) {
  return (
    <motion.circle cx={x} cy={y} initial={{ r: 0 }} animate={{ r }} transition={{ delay, duration: .5 }} fill="#C0121F" stroke="#5E040B" strokeWidth={1.2} />
  );
}

/* ---------- ink splatter dots ---------- */
export function Splatter({ seed, cx, cy, spread, count, colors = ['#D41A28', '#E0412C', '#1E1414'], max = 9 }: {
  seed: number; cx: number; cy: number; spread: number; count: number; colors?: string[]; max?: number;
}) {
  const dots = useMemo(() => {
    const r = rng(seed);
    return Array.from({ length: count }, () => {
      const a = r() * Math.PI * 2, d = Math.pow(r(), 1.6) * spread;
      return { x: cx + Math.cos(a) * d, y: cy + Math.sin(a) * d * .8, s: .8 + Math.pow(r(), 3) * max, c: colors[Math.floor(r() * colors.length)], o: .45 + r() * .5 };
    });
  }, [seed, cx, cy, spread, count, colors, max]);
  return (
    <g filter="url(#roughInk)">
      {dots.map((d, i) => <circle key={i} cx={d.x} cy={d.y} r={d.s} fill={d.c} opacity={d.o} />)}
    </g>
  );
}

/* ---------- falling petals (HTML layer, so they drift over everything inside the container) ---------- */
export function FallingPetals({ count = 12, seed = 1, className = '' }: { count?: number; seed?: number; className?: string }) {
  const reduce = useReducedMotion();
  const petals = useMemo(() => {
    const r = rng(seed);
    return Array.from({ length: count }, () => ({
      left: r() * 100, size: 10 + r() * 14, dur: 11 + r() * 10, delay: -r() * 20, sway: 30 + r() * 70, spin: 180 + r() * 360,
      hue: r() > .5 ? '#D41A28' : '#E8434B',
    }));
  }, [count, seed]);
  if (reduce) return null;
  return (
    <div className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`} aria-hidden="true">
      {petals.map((p, i) => (
        <motion.svg
          key={i} viewBox="0 0 20 28" width={p.size} height={p.size * 1.4}
          style={{ position: 'absolute', left: `${p.left}%`, top: '-6%' }}
          animate={{ y: ['0vh', '115vh'], x: [0, p.sway, -p.sway * .4, p.sway * .6], rotate: [0, p.spin] }}
          transition={{ duration: p.dur, delay: p.delay, repeat: Infinity, ease: 'linear' }}
        >
          <path d="M10 27C2 20 0 10 4 4c2-3 4-3 6 0 2-3 4-3 6 0 4 6 2 16-6 23z" fill={p.hue} opacity=".85" />
        </motion.svg>
      ))}
    </div>
  );
}

/* ---------- red hanko seal ---------- */
export function Seal({ char = '夢', size = 56 }: { char?: string; size?: number }) {
  return (
    <svg width={size} height={size * 1.15} viewBox="0 0 56 64" aria-hidden="true">
      <g filter="url(#roughInk)">
        <rect x="3" y="3" width="50" height="58" rx="6" fill="#C21A1A" />
        <rect x="8" y="8" width="40" height="48" rx="3" fill="none" stroke="#F3EADB" strokeWidth="2" />
      </g>
      <text x="28" y="43" textAnchor="middle" fontSize="30" fill="#F3EADB" className="seal" fontWeight="700">{char}</text>
    </svg>
  );
}

/* ---------- red cluster / spider lily ---------- */
export function SpiderLily({ x, y, s = 1, rot = 0, stem = 120 }: { x: number; y: number; s?: number; rot?: number; stem?: number }) {
  const petals = Array.from({ length: 6 }, (_, i) => i * 60 + 15);
  const stamens = Array.from({ length: 7 }, (_, i) => i * (360 / 7));
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      <path d={`M0 6 C 4 ${stem * .4} -6 ${stem * .7} 2 ${stem}`} stroke="#2F3A1C" strokeWidth="4" fill="none" />
      {stamens.map(a => (
        <g key={a} transform={`rotate(${a})`}>
          <path d="M0 0 C 18 -10 40 -30 58 -58" stroke="#C3121B" strokeWidth="1.6" fill="none" />
          <circle cx="58" cy="-58" r="2.6" fill="#7A0610" />
        </g>
      ))}
      {petals.map(a => (
        <g key={a} transform={`rotate(${a})`}>
          <path d="M0 0 C 10 -8 26 -12 36 -6 C 44 -2 42 8 34 6 C 30 4 34 -2 28 -2 C 20 -2 10 2 0 0Z" fill="#D41A28" stroke="#7A0610" strokeWidth="1" />
        </g>
      ))}
      <circle r="5" fill="#8E0A14" />
    </g>
  );
}

/* ---------- hanging wisteria ---------- */
export function Wisteria({ x, y, len = 160, s = 1, seed = 1 }: { x: number; y: number; len?: number; s?: number; seed?: number }) {
  const flowers = useMemo(() => {
    const r = rng(seed); const out: { x: number; y: number; r: number; c: string }[] = [];
    for (let t = 0; t < len; t += 7) {
      const w = 16 * (1 - t / len) + 3;
      for (let k = 0; k < 2; k++) out.push({ x: (r() - .5) * w * 2, y: t + r() * 5, r: 3.2 + (1 - t / len) * 2.4 + r(), c: ['#8E6CC0', '#B79BDD', '#6C4E9E', '#D6C6EE'][Math.floor(r() * 4)] });
    }
    return out;
  }, [len, seed]);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d={`M0 -20 C 4 0 -3 ${len * .5} 1 ${len}`} stroke="#3B2A1A" strokeWidth="1.5" fill="none" />
      {flowers.map((f, i) => <ellipse key={i} cx={f.x} cy={f.y} rx={f.r} ry={f.r * .8} fill={f.c} stroke="#3E2C5C" strokeWidth=".5" />)}
      <path d="M-4 -18 C -30 -26 -40 -10 -36 0 C -22 -2 -10 -8 -4 -18Z M4 -18 C 30 -28 42 -12 38 -2 C 24 -4 10 -8 4 -18Z" fill="#4E6B2C" opacity=".85" />
    </g>
  );
}

/* ---------- gold cloud band ---------- */
export function GoldCloud({ x, y, w = 220, s = 1, flip = false }: { x: number; y: number; w?: number; s?: number; flip?: boolean }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      {[0, 22, 44].map((dy, i) => {
        const ww = w - i * 40;
        return (
          <g key={dy}>
            <rect x={i * 20} y={dy} width={ww} height="16" rx="8" fill="url(#goldGrad)" stroke="#6B4A18" strokeWidth="1.4" />
            <path d={`M${i * 20 + ww - 4} ${dy + 8} a10 10 0 1 0 -10 -10`} transform={`translate(0 ${10})`} fill="none" stroke="#6B4A18" strokeWidth="1.4" />
            <circle cx={i * 20 + 10} cy={dy + 8} r="5" fill="none" stroke="#6B4A18" strokeWidth="1.2" />
          </g>
        );
      })}
    </g>
  );
}

/* ---------- blood-red moon ---------- */
export function RedMoon({ x, y, r = 70 }: { x: number; y: number; r?: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle r={r * 1.25} fill="#C8261C" opacity=".35" filter="url(#softGlow)" />
      <circle r={r} fill="url(#moonGrad)" />
      {[[-.3, -.25, .18], [.25, .1, .22], [-.1, .35, .12], [.35, -.35, .1], [-.45, .15, .08]].map(([a, b, c], i) => (
        <circle key={i} cx={a * r} cy={b * r} r={c * r} fill="#7A120D" opacity=".35" />
      ))}
    </g>
  );
}

/* ---------- folding fan ---------- */
export function Fan({ x, y, r = 120, rot = 0 }: { x: number; y: number; r?: number; rot?: number }) {
  const ribs = 14, from = -160, to = -20;
  const pt = (a: number, rr: number) => [Math.cos((a * Math.PI) / 180) * rr, Math.sin((a * Math.PI) / 180) * rr];
  const [ax, ay] = pt(from, r), [bx, by] = pt(to, r), [cx, cy] = pt(to, r * .3), [dx, dy] = pt(from, r * .3);
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot})`}>
      <path d={`M${dx} ${dy} L${ax} ${ay} A${r} ${r} 0 0 1 ${bx} ${by} L${cx} ${cy} A${r * .3} ${r * .3} 0 0 0 ${dx} ${dy}Z`} fill="#2A0A0C" stroke="#120405" strokeWidth="2" />
      {Array.from({ length: ribs + 1 }, (_, i) => {
        const a = from + ((to - from) * i) / ribs; const [p, q] = pt(a, r);
        return <line key={i} x1="0" y1="0" x2={p} y2={q} stroke="#5A1A1A" strokeWidth="1.2" />;
      })}
      {[[-120, .65, 16], [-75, .75, 13], [-45, .6, 10], [-95, .5, 9]].map(([a, d, s], i) => {
        const [p, q] = pt(a, r * d); return <circle key={i} cx={p} cy={q} r={s} fill="#C8161F" opacity=".85" />;
      })}
      <circle r="6" fill="#B98D3E" />
    </g>
  );
}

/* ---------- katana (sheathed blade showing) ---------- */
export function Katana({ x, y, len = 520, rot = -70 }: { x: number; y: number; len?: number; rot?: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot})`}>
      <path d={`M0 -5 L${len * .66} -5 Q${len * .7} -5 ${len * .72} 0 Q${len * .7} 5 ${len * .66} 5 L0 5Z`} fill="url(#bladeGrad)" stroke="#4A525B" strokeWidth="1" />
      <ellipse cx="-4" cy="0" rx="7" ry="22" fill="#1C1A16" stroke="#B98D3E" strokeWidth="2" />
      <rect x={-len * .28} y="-8" width={len * .27} height="16" rx="5" fill="#1A1212" />
      {Array.from({ length: 9 }, (_, i) => (
        <path key={i} d={`M${-len * .27 + i * (len * .029)} -7 l${len * .0145} 7 l${-len * .0145} 7 l${-len * .0145} -7z`} fill="#E9E2D0" opacity=".8" transform={`translate(${len * .0145} 0)`} />
      ))}
    </g>
  );
}

/* ---------- swirling dark-red ink waves ---------- */
export function InkWaves({ x, y, s = 1, flip = false }: { x: number; y: number; s?: number; flip?: boolean }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`} filter="url(#brush)">
      <path d="M0 0 C 60 -40 120 -10 160 -50 C 200 -90 260 -60 250 -20 C 240 20 180 10 190 -20 C 140 20 120 40 60 50 C 30 55 0 40 0 0Z" fill="#7A0A10" />
      <path d="M-10 60 C 50 20 110 50 170 20 C 230 -10 300 20 290 70 C 280 110 220 100 230 70 C 170 110 110 120 40 120 C 0 120 -20 90 -10 60Z" fill="#5A0509" />
      <path d="M20 -40 C 70 -80 110 -50 140 -80 C 170 -110 210 -90 200 -60 C 150 -40 90 -30 20 -40Z" fill="#9E1219" opacity=".9" />
      <path d="M40 20 C 90 0 130 10 170 -10" stroke="#C4202A" strokeWidth="3" fill="none" opacity=".7" />
    </g>
  );
}
