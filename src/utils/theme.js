import { useCallback, useEffect, useState } from 'react';

const current = () => (document.documentElement.classList.contains('dark') ? 'dark' : 'light');

/**
 * Light / dark theme, persisted in localStorage. index.html applies the saved
 * theme before first paint; this hook keeps React in sync and switches it.
 */
export function useTheme() {
  const [theme, setTheme] = useState(current);

  // keep every hook instance in sync (navbar toggle, cursor, canvas …)
  useEffect(() => {
    const obs = new MutationObserver(() => setTheme(current()));
    obs.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
    return () => obs.disconnect();
  }, []);

  /** Switch theme. With an origin {x, y}, the new theme wipes in as a circle from that point. */
  const toggle = useCallback((origin) => {
    const next = current() === 'dark' ? 'light' : 'dark';
    const apply = () => {
      document.documentElement.classList.toggle('dark', next === 'dark');
      try {
        localStorage.setItem('theme', next);
      } catch {
        /* private mode — theme still switches for this visit */
      }
    };

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!document.startViewTransition || reduce || !origin) {
      apply();
      return;
    }

    const { x, y } = origin;
    const r = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));
    const vt = document.startViewTransition(apply);
    vt.ready
      .then(() => {
        document.documentElement.animate(
          { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${r}px at ${x}px ${y}px)`] },
          { duration: 650, easing: 'cubic-bezier(0.22, 1, 0.36, 1)', pseudoElement: '::view-transition-new(root)' }
        );
      })
      .catch(() => {});
  }, []);

  return { theme, toggle };
}
