import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { Blossom, Bud, FallingPetals, Seal, Splatter } from './Ink';

// The hero backdrop: a red ensō brush circle with a black ink plum branch in bloom,
// drawn stroke by stroke when the page opens. viewBox 1600x1000, cropped to fill the hero.
const BRANCHES: [string, number][] = [
  ['M1250 1040 C1195 930 1145 880 1155 780', 66],
  ['M1155 780 C1162 690 1085 620 1032 540', 46],
  ['M1032 540 C992 470 1002 400 1042 330', 28],
  ['M1032 540 C932 470 802 430 642 400', 20],
  ['M642 400 C522 378 422 330 332 250', 12],
  ['M332 250 C292 215 262 200 222 195', 6],
  ['M1042 330 C1062 250 1112 190 1182 130', 13],
  ['M1182 130 C1212 100 1232 70 1252 40', 6],
  ['M1112 200 C1142 170 1182 160 1232 170', 5],
  ['M802 430 C782 380 762 330 772 280', 6],
  ['M562 372 C542 332 522 302 482 290', 4],
  ['M1155 780 C1222 720 1282 700 1342 710', 12],
  ['M1302 705 C1332 680 1362 650 1382 610', 5],
  ['M1200 900 C1260 880 1320 900 1370 880', 8],
];

const BLOSSOMS: [number, number, number][] = [
  [226, 195, 15], [272, 214, 18], [338, 256, 20], [392, 304, 16], [478, 288, 17], [526, 334, 14], [604, 396, 20],
  [700, 414, 16], [772, 282, 18], [786, 336, 15], [866, 444, 18], [944, 484, 20], [1044, 330, 18], [1102, 214, 20],
  [1182, 132, 19], [1236, 170, 16], [1252, 44, 15], [1204, 96, 17], [1344, 710, 21], [1382, 612, 18], [1300, 676, 15],
  [1206, 730, 19], [1094, 566, 16], [1168, 828, 18], [1372, 878, 17], [1300, 900, 14], [1062, 268, 15],
];
const BUDS: [number, number][] = [[205, 188], [250, 230], [455, 270], [760, 255], [1265, 25], [1255, 150], [1400, 590], [1395, 868], [1140, 112], [990, 412]];

export default function HeroInk() {
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();
  const fade = useTransform(scrollY, [0, 600], [1, 0.15]);
  const lift = useTransform(scrollY, [0, 600], [0, -80]);
  const draw = (delay: number, duration: number) =>
    reduce ? {} : { initial: { pathLength: 0 }, animate: { pathLength: 1 }, transition: { delay, duration, ease: [0.6, 0.05, 0.3, 1] as const } };

  return (
    <motion.div className="pointer-events-none absolute inset-0 z-0 overflow-hidden" style={{ opacity: fade, y: lift }} aria-hidden="true">
      <svg viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice" className="h-full w-full">
        {/* faint cracks in the paper */}
        <g stroke="#6B5A44" strokeWidth="1" fill="none" opacity=".25">
          <path d="M40 0 C55 180 30 330 48 520 S30 820 52 1000" />
          <path d="M1540 0 C1525 160 1560 300 1545 460" />
          <path d="M260 1000 C300 900 360 860 380 760" />
        </g>

        {/* ensō */}
        <motion.path
          d="M950 211 A380 380 0 0 0 380 540 A380 380 0 1 0 1134 474"
          stroke="#D22A1C" strokeWidth="48" strokeLinecap="round" fill="none" filter="url(#brush)" opacity=".92"
          {...draw(0.2, 1.8)}
        />
        <motion.path
          d="M950 211 A380 380 0 0 0 380 540 A380 380 0 1 0 1134 474"
          stroke="#F06A4A" strokeWidth="30" strokeLinecap="round" fill="none" filter="url(#dryBrush)" opacity=".55"
          {...draw(0.35, 1.8)}
        />
        <Splatter seed={11} cx={1000} cy={330} spread={260} count={70} />
        <Splatter seed={23} cx={420} cy={720} spread={160} count={26} colors={['#D41A28', '#E0412C']} max={6} />
        <Splatter seed={37} cx={1250} cy={820} spread={220} count={50} colors={['#1E1414', '#3A2424', '#D41A28']} max={8} />

        {/* the ink branch */}
        <g filter="url(#brush)">
          {BRANCHES.map(([d, w], i) => (
            <motion.path key={i} d={d} stroke="#1E1414" strokeWidth={w} strokeLinecap="round" fill="none" {...draw(0.9 + i * 0.08, 0.9)} />
          ))}
        </g>
        <g filter="url(#dryBrush)" opacity=".5">
          <motion.path d="M1250 1040 C1195 930 1145 880 1155 780 C1162 690 1085 620 1032 540" stroke="#4A3A3A" strokeWidth="40" fill="none" {...draw(1, 1)} />
        </g>

        {BUDS.map(([x, y], i) => <Bud key={i} x={x} y={y} delay={reduce ? 0 : 2 + i * 0.05} />)}
        {BLOSSOMS.map(([x, y, r], i) => <Blossom key={i} x={x} y={y} r={r} rot={(i * 37) % 72} delay={reduce ? 0 : 1.7 + i * 0.05} />)}
      </svg>

      <div className="absolute top-[34%] right-[3%] md:right-[5%] hidden sm:flex flex-col items-center gap-2 opacity-90">
        <Seal char="夢" size={54} />
      </div>
      <FallingPetals count={14} seed={5} />
      {/* melt into the paper below */}
      <div className="absolute inset-x-0 bottom-0 h-24" style={{ background: 'linear-gradient(to bottom, transparent, #F3EADB)' }} />
    </motion.div>
  );
}
