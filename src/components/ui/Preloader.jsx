import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { EASE_SOFT } from '../../utils/motion';

/**
 * Short intro (~1.2s): a counter runs to 100 under the wordmark, then the
 * curtain lifts with a curved bottom edge. Theme-aware, skipped for
 * reduced-motion users.
 */
export default function Preloader() {
  const reduce = useReducedMotion();
  const [done, setDone] = useState(reduce);
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (reduce) return undefined;
    document.body.style.overflow = 'hidden';
    const start = performance.now();
    let raf;
    const tick = (t) => {
      const p = Math.min((t - start) / 1000, 1);
      setCount(Math.round((1 - Math.pow(1 - p, 3)) * 100));
      if (p < 1) raf = requestAnimationFrame(tick);
      else setTimeout(() => setDone(true), 150);
    };
    raf = requestAnimationFrame(tick);
    // never hold the page hostage, even if frames are throttled
    const failsafe = setTimeout(() => setDone(true), 2200);
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(failsafe);
    };
  }, [reduce]);

  useEffect(() => {
    if (done) document.body.style.overflow = '';
  }, [done]);

  if (reduce) return null;

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          exit={{ y: '-100%', borderBottomLeftRadius: '50% 12%', borderBottomRightRadius: '50% 12%' }}
          transition={{ duration: 0.85, ease: EASE_SOFT }}
          className="fixed inset-0 z-[95] flex items-center justify-center bg-canvas"
        >
          <div className="flex flex-col items-center gap-5">
            <div className="overflow-hidden">
              <motion.span
                initial={{ y: '110%' }}
                animate={{ y: '0%' }}
                transition={{ duration: 0.7, ease: EASE_SOFT }}
                className="display block text-3xl text-fg sm:text-4xl"
              >
                Adil<span className="text-gradient">.dev</span>
              </motion.span>
            </div>
            <div className="relative h-px w-40 overflow-hidden bg-fg/10">
              <div
                className="absolute inset-y-0 left-0 bg-gradient-to-r from-brand-violet via-brand-fuchsia to-brand-orange"
                style={{ width: `${count}%` }}
              />
            </div>
            <span className="text-xs font-medium tabular-nums tracking-[0.2em] text-fg/45">{String(count).padStart(3, '0')}</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
