import { AnimatePresence, motion } from 'framer-motion';
import { FiMoon, FiSun } from 'react-icons/fi';
import { useTheme } from '../../utils/theme';

/** Sun / moon switch. The icon spins out and in, and the page wipes to the new theme from the button. */
export default function ThemeToggle({ className = '' }) {
  const { theme, toggle } = useTheme();
  const dark = theme === 'dark';

  const onClick = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    toggle({ x: r.left + r.width / 2, y: r.top + r.height / 2 });
  };

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={dark ? 'Switch to light theme' : 'Switch to dark theme'}
      title={dark ? 'Light theme' : 'Dark theme'}
      className={`relative flex h-10 w-10 items-center justify-center overflow-hidden rounded-full border border-fg/10 bg-surface/70 text-fg backdrop-blur-md transition-all duration-300 hover:scale-105 hover:border-fg/25 ${className}`}
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={theme}
          initial={{ y: 18, rotate: -90, opacity: 0 }}
          animate={{ y: 0, rotate: 0, opacity: 1 }}
          exit={{ y: -18, rotate: 90, opacity: 0 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="flex"
        >
          {dark ? <FiSun className="h-[1.05rem] w-[1.05rem]" /> : <FiMoon className="h-[1.05rem] w-[1.05rem]" />}
        </motion.span>
      </AnimatePresence>
    </button>
  );
}
