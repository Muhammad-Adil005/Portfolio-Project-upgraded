import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';

/**
 * Decorative geometric layer for a section: rings, dashed orbits, gradient
 * orbs, plus-signs, squares and dot clusters that float on their own and
 * drift at different speeds as the section scrolls past (parallax).
 * Purely visual: aria-hidden, pointer-events-none, works in both themes.
 */

function Shape({ type, className = '', speed = 60, progress, reduce, delay = 0 }) {
  const y = useTransform(progress, [0, 1], reduce ? [0, 0] : [speed, -speed]);
  const rotate = useTransform(progress, [0, 1], reduce ? [0, 0] : [-speed / 2, speed / 2]);

  const float = reduce
    ? {}
    : {
        animate: { y: [0, -14, 0] },
        transition: { duration: 6 + (delay % 3), repeat: Infinity, ease: 'easeInOut', delay },
      };

  let inner = null;
  switch (type) {
    case 'ring':
      inner = <div className="h-full w-full rounded-full border-[1.5px] border-brand-violet/30 dark:border-brand-violet/40" />;
      break;
    case 'ring-gradient':
      inner = (
        <div className="h-full w-full rounded-full bg-[conic-gradient(from_0deg,#4F46E5,#3B82F6,#0EA5E9,#4F46E5)] p-[2px] opacity-70 animate-spin-slow">
          <div className="h-full w-full rounded-full bg-canvas" />
        </div>
      );
      break;
    case 'dashed':
      inner = (
        <svg viewBox="0 0 100 100" className="h-full w-full animate-spin-slower text-fg/20">
          <circle cx="50" cy="50" r="48" fill="none" stroke="currentColor" strokeWidth="0.6" strokeDasharray="2 4" />
        </svg>
      );
      break;
    case 'orb':
      inner = (
        <div className="h-full w-full rounded-full bg-gradient-to-br from-brand-violet via-brand-fuchsia to-brand-orange opacity-90 shadow-[0_20px_60px_-15px_rgba(59,130,246,0.7)]" />
      );
      break;
    case 'orb-soft':
      inner = <div className="h-full w-full rounded-full bg-gradient-to-br from-brand-fuchsia/25 to-brand-orange/25 blur-[2px]" />;
      break;
    case 'glass':
      inner = (
        <div className="h-full w-full rounded-full border border-fg/10 bg-fg/[0.04] shadow-[inset_0_1px_0_rgb(255_255_255/0.15)] backdrop-blur-md" />
      );
      break;
    case 'plus':
      inner = (
        <div className="relative h-full w-full animate-spin-slow text-brand-orange">
          <span className="absolute left-1/2 top-0 h-full w-[3px] -translate-x-1/2 rounded-full bg-current" />
          <span className="absolute left-0 top-1/2 h-[3px] w-full -translate-y-1/2 rounded-full bg-current" />
        </div>
      );
      break;
    case 'square':
      inner = <div className="h-full w-full rotate-12 rounded-xl border-[1.5px] border-brand-fuchsia/40 animate-spin-slower" />;
      break;
    case 'dots':
      inner = (
        <div className="grid h-full w-full grid-cols-5 gap-2">
          {Array.from({ length: 25 }).map((_, i) => (
            <span key={i} className="h-1.5 w-1.5 rounded-full bg-fg/20" />
          ))}
        </div>
      );
      break;
    case 'pulse':
      inner = (
        <div className="relative h-full w-full">
          <span className="absolute inset-0 rounded-full border border-brand-fuchsia/40 animate-ping [animation-duration:3s]" />
          <span className="absolute inset-[30%] rounded-full bg-gradient-to-br from-brand-violet to-brand-fuchsia" />
        </div>
      );
      break;
    case 'arc':
      inner = (
        <svg viewBox="0 0 100 100" className="h-full w-full">
          <defs>
            <linearGradient id="arcG" x1="0" x2="1">
              <stop offset="0" stopColor="#4F46E5" />
              <stop offset="1" stopColor="#0EA5E9" />
            </linearGradient>
          </defs>
          <path d="M5 95 A45 45 0 0 1 95 95" fill="none" stroke="url(#arcG)" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );
      break;
    default:
      return null;
  }

  return (
    <motion.div style={{ y, rotate: type === 'square' || type === 'plus' ? rotate : 0 }} className={`absolute ${className}`}>
      <motion.div {...float} className="h-full w-full">
        {inner}
      </motion.div>
    </motion.div>
  );
}

const PRESETS = {
  a: [
    { type: 'ring-gradient', className: 'right-[6%] top-16 h-24 w-24 hidden sm:block', speed: 80 },
    { type: 'dashed', className: '-left-24 top-1/3 h-72 w-72', speed: 40 },
    { type: 'orb', className: 'left-[8%] bottom-20 h-10 w-10', speed: 120, delay: 1 },
    { type: 'plus', className: 'right-[14%] bottom-1/4 h-6 w-6', speed: 90, delay: 2 },
    { type: 'dots', className: 'right-[3%] top-1/2 h-20 w-20 hidden md:block', speed: 50 },
  ],
  b: [
    { type: 'dashed', className: '-right-28 top-10 h-80 w-80', speed: 50 },
    { type: 'glass', className: 'left-[5%] top-24 h-20 w-20 hidden sm:block', speed: 100, delay: 0.5 },
    { type: 'square', className: 'left-[12%] bottom-24 h-12 w-12', speed: 70 },
    { type: 'pulse', className: 'right-[10%] bottom-16 h-14 w-14', speed: 110, delay: 1.5 },
    { type: 'orb-soft', className: 'right-[30%] top-6 h-16 w-16 hidden md:block', speed: 60 },
  ],
  c: [
    { type: 'arc', className: 'left-[4%] top-20 h-24 w-24 hidden sm:block', speed: 70 },
    { type: 'ring', className: '-right-16 bottom-10 h-56 w-56', speed: 45 },
    { type: 'orb', className: 'right-[8%] top-24 h-7 w-7', speed: 130, delay: 0.8 },
    { type: 'plus', className: 'left-[45%] bottom-10 h-5 w-5 hidden md:block', speed: 80, delay: 2.2 },
    { type: 'dots', className: 'left-[2%] bottom-1/4 h-20 w-20 hidden md:block', speed: 40 },
    { type: 'glass', className: 'right-[22%] bottom-1/3 h-12 w-12 hidden lg:block', speed: 90, delay: 1.2 },
  ],
};

export default function Shapes({ variant = 'a', className = '' }) {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });

  return (
    <div ref={ref} aria-hidden="true" className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}>
      {PRESETS[variant].map((s, i) => (
        <Shape key={i} {...s} progress={scrollYProgress} reduce={reduce} />
      ))}
    </div>
  );
}
