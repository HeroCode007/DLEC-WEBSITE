import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';

// A small dial whose needle swings, overshoots and settles on its mark, as an
// instrument does while it is being calibrated. Decorative only.
const ticks = Array.from({ length: 21 }, (_, i) => -90 + i * 9);

const Gauge = () => (
  <div className="w-56 rounded-2xl border border-white/60 bg-white/90 p-4 shadow-lift backdrop-blur-md">
    <div className="mb-1 flex items-center justify-between text-xs font-semibold text-gray-500">
      <span>Calibration check</span>
      <span className="relative flex h-2.5 w-2.5" aria-hidden="true">
        <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-500 animate-pulse-ring" />
        <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
      </span>
    </div>
    <svg viewBox="0 0 200 116" className="w-full" aria-hidden="true">
      <defs>
        <linearGradient id="gauge-arc" x1="0" x2="1">
          <stop offset="0%" stopColor="#90a1df" />
          <stop offset="55%" stopColor="#2d3b86" />
          <stop offset="100%" stopColor="#d12b2b" />
        </linearGradient>
      </defs>
      <path d="M 20 100 A 80 80 0 0 1 180 100" fill="none" stroke="#eef1fb" strokeWidth="14" strokeLinecap="round" />
      <path d="M 20 100 A 80 80 0 0 1 180 100" fill="none" stroke="url(#gauge-arc)" strokeWidth="6" strokeLinecap="round" />
      {/* the green band is the tolerance */}
      <path d="M 104.2 20.1 A 80 80 0 0 1 128.4 25.2" fill="none" stroke="#10b981" strokeWidth="14" strokeLinecap="butt" opacity="0.35" />
      {ticks.map((a, i) => (
        <line
          key={a}
          x1="100"
          y1={i % 5 === 0 ? 30 : 35}
          x2="100"
          y2="40"
          stroke="#26316c"
          strokeWidth={i % 5 === 0 ? 2 : 1}
          opacity={i % 5 === 0 ? 0.7 : 0.35}
          transform={`rotate(${a} 100 100)`}
        />
      ))}
      <motion.g
        style={{ originX: 0.5, originY: 1 }}
        initial={{ rotate: -80 }}
        animate={{ rotate: [-80, 62, -4, 20, 11, 13] }}
        transition={{ duration: 2.6, times: [0, 0.35, 0.55, 0.72, 0.88, 1], ease: 'easeInOut', repeat: Infinity, repeatDelay: 3.5 }}
      >
        <line x1="100" y1="100" x2="100" y2="34" stroke="#d12b2b" strokeWidth="3" strokeLinecap="round" />
      </motion.g>
      <circle cx="100" cy="100" r="8" fill="#1f2857" />
      <circle cx="100" cy="100" r="3" fill="#fff" />
    </svg>
    <div className="mt-1 flex items-center gap-1.5 text-sm font-semibold text-emerald-700">
      <CheckCircle2 size={16} aria-hidden="true" /> Within tolerance
    </div>
  </div>
);

export default Gauge;
