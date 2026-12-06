import { useEffect, useState } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';

const HOVER_SELECTOR = 'a, button, input, textarea, [role="button"], .cursor-hover';

/**
 * Dot + trailing ring cursor drawn in white with mix-blend-difference, so it
 * inverts whatever is beneath it and stays visible in both themes. The ring
 * swells over interactive elements. Fine pointers only; off for reduced motion.
 */
export default function CustomCursor() {
  const reduce = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [pressed, setPressed] = useState(false);

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const ringX = useSpring(x, { stiffness: 300, damping: 28, mass: 0.5 });
  const ringY = useSpring(y, { stiffness: 300, damping: 28, mass: 0.5 });

  useEffect(() => {
    if (reduce) return undefined;
    if (!window.matchMedia('(pointer: fine)').matches) return undefined;

    setEnabled(true);
    document.documentElement.classList.add('has-custom-cursor');

    const move = (e) => {
      x.set(e.clientX);
      y.set(e.clientY);
      setVisible(true);
    };
    const over = (e) => setHovering(!!e.target.closest(HOVER_SELECTOR));
    const leaveWindow = () => setVisible(false);
    const down = () => setPressed(true);
    const up = () => setPressed(false);

    window.addEventListener('mousemove', move, { passive: true });
    window.addEventListener('mouseover', over, { passive: true });
    window.addEventListener('mousedown', down);
    window.addEventListener('mouseup', up);
    document.addEventListener('mouseleave', leaveWindow);

    return () => {
      document.documentElement.classList.remove('has-custom-cursor');
      window.removeEventListener('mousemove', move);
      window.removeEventListener('mouseover', over);
      window.removeEventListener('mousedown', down);
      window.removeEventListener('mouseup', up);
      document.removeEventListener('mouseleave', leaveWindow);
    };
  }, [reduce, x, y]);

  if (!enabled) return null;

  const size = pressed ? 22 : hovering ? 64 : 34;

  return (
    <>
      <motion.div
        aria-hidden="true"
        style={{ left: x, top: y, opacity: visible ? 1 : 0 }}
        className="pointer-events-none fixed z-[100] h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white mix-blend-difference transition-opacity duration-200"
      />
      <motion.div
        aria-hidden="true"
        style={{ left: ringX, top: ringY, opacity: visible ? 1 : 0 }}
        animate={{ width: size, height: size, backgroundColor: hovering ? 'rgba(255,255,255,1)' : 'rgba(255,255,255,0)' }}
        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none fixed z-[100] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white mix-blend-difference transition-opacity duration-200"
      />
    </>
  );
}
