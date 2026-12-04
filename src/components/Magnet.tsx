import { useEffect, useRef, useState, type ReactNode } from 'react';

// Mouse-following magnetic hover effect
export default function Magnet({ children, padding = 80, strength = 3, className }: { children: ReactNode; padding?: number; strength?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [active, setActive] = useState(false);
  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      const el = ref.current; if (!el) return;
      const r = el.getBoundingClientRect();
      const cx = r.left + r.width / 2, cy = r.top + r.height / 2;
      const inside = Math.abs(e.clientX - cx) < r.width / 2 + padding && Math.abs(e.clientY - cy) < r.height / 2 + padding;
      if (inside) { setActive(true); setPos({ x: (e.clientX - cx) / strength, y: (e.clientY - cy) / strength }); }
      else { setActive(false); setPos({ x: 0, y: 0 }); }
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, [padding, strength]);
  return (
    <div ref={ref} className={className} style={{ display: 'inline-block' }}>
      <div style={{ transform: `translate3d(${pos.x}px, ${pos.y}px, 0)`, transition: active ? 'transform 0.3s ease-out' : 'transform 0.6s ease-in-out', willChange: 'transform' }}>
        {children}
      </div>
    </div>
  );
}
