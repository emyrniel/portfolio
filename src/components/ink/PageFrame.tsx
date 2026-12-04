import { motion } from 'framer-motion';
import { FallingPetals, Fan, GoldCloud, InkWaves, Katana, RedMoon, SpiderLily, Splatter, Wisteria } from './Ink';

// Fixed decorative frame behind the inner pages: wisteria and moons at the top, ink waves,
// red lilies, a fan and a katana at the bottom, patterned side strips. Content scrolls over the
// open paper in the middle, so text never sits on top of the art.
const corner = 'absolute pointer-events-none';
const appear = (delay: number, from: { x?: number; y?: number }) => ({
  initial: { opacity: 0, ...from }, animate: { opacity: 1, x: 0, y: 0 }, exit: { opacity: 0, ...from },
  transition: { duration: 0.9, delay, ease: [0.25, 0.1, 0.25, 1] as const },
});

export default function PageFrame() {
  return (
    <motion.div
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true"
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.6 }}
    >
      {/* side strips with a gold hemp-leaf pattern */}
      <svg className="absolute left-0 top-0 h-full w-[10px] md:w-[22px]" preserveAspectRatio="none"><rect width="100%" height="100%" fill="url(#asanoha)" /></svg>
      <svg className="absolute right-0 top-0 h-full w-[10px] md:w-[22px]" preserveAspectRatio="none"><rect width="100%" height="100%" fill="url(#asanoha)" /></svg>
      {/* soft burnt-edge vignette */}
      <div className="absolute inset-0" style={{ boxShadow: 'inset 0 0 120px 30px rgba(120, 60, 30, .18)' }} />

      {/* top-left: moon emblem and wisteria */}
      <motion.svg {...appear(0.1, { x: -40, y: -40 })} viewBox="0 0 320 420" className={`${corner} left-0 top-[60px] md:top-[68px] w-[72px] md:w-[clamp(160px,17vw,300px)]`}>
        <g filter="url(#brush)"><path d="M0 0 H300 C250 40 200 30 150 70 C100 110 60 90 0 140Z" fill="#6E0A0E" opacity=".9" /></g>
        <g transform="translate(110 110)">
          <circle r="64" fill="#EDE3CC" stroke="#1E1414" strokeWidth="8" filter="url(#roughInk)" />
          <circle r="64" fill="none" stroke="#C9A45C" strokeWidth="2" />
          <text y="20" textAnchor="middle" fontSize="58" className="seal" fill="#1E1414" fontWeight="700">夢</text>
        </g>
        <Wisteria x={40} y={150} len={210} seed={3} />
        <Wisteria x={205} y={60} len={170} seed={8} s={.9} />
        <Wisteria x={262} y={40} len={120} seed={12} s={.7} />
        <Splatter seed={4} cx={200} cy={210} spread={90} count={18} max={5} />
      </motion.svg>

      {/* top-right: red moon and wisteria */}
      <motion.svg {...appear(0.2, { x: 40, y: -40 })} viewBox="0 0 320 420" className={`${corner} right-0 top-[60px] md:top-[68px] w-[72px] md:w-[clamp(160px,17vw,300px)]`}>
        <RedMoon x={170} y={95} r={78} />
        <g filter="url(#brush)"><path d="M40 160 C90 140 130 170 180 150 C230 130 280 150 320 130 V180 C270 200 220 180 170 200 C120 220 80 190 40 160Z" fill="#1E1414" opacity=".85" /></g>
        <Wisteria x={60} y={20} len={150} seed={21} s={.85} />
        <Wisteria x={280} y={10} len={230} seed={22} />
        <Wisteria x={240} y={30} len={180} seed={23} s={.9} />
        <GoldCloud x={130} y={215} w={190} s={.8} />
      </motion.svg>

      {/* bottom-left: ink waves, lilies, fan */}
      <motion.svg {...appear(0.3, { x: -40, y: 40 })} viewBox="0 0 360 460" className={`${corner} bottom-0 left-0 w-[80px] md:w-[clamp(180px,20vw,340px)]`}>
        <Fan x={60} y={210} r={125} rot={28} />
        <InkWaves x={-30} y={340} s={1.15} />
        <SpiderLily x={70} y={350} s={1.05} rot={-8} stem={120} />
        <SpiderLily x={185} y={395} s={.75} rot={12} stem={90} />
        <GoldCloud x={-20} y={120} w={170} s={.75} />
        <Splatter seed={9} cx={150} cy={300} spread={110} count={22} max={5} />
      </motion.svg>

      {/* bottom-right: katana, lilies, waves */}
      <motion.svg {...appear(0.4, { x: 40, y: 40 })} viewBox="0 0 360 560" className={`${corner} bottom-0 right-0 w-[80px] md:w-[clamp(180px,20vw,340px)]`}>
        <Katana x={250} y={540} len={560} rot={-78} />
        <InkWaves x={380} y={440} s={1.2} flip />
        <SpiderLily x={300} y={440} s={1.1} rot={10} stem={130} />
        <SpiderLily x={185} y={505} s={.8} rot={-10} stem={80} />
        <GoldCloud x={360} y={250} w={180} s={.8} flip />
        <Splatter seed={17} cx={220} cy={380} spread={120} count={24} max={5} />
      </motion.svg>
      <FallingPetals count={10} seed={9} />
    </motion.div>
  );
}
