import { useEffect } from 'react';
import Lenis from 'lenis';

/**
 * Buttery inertial scrolling (Lenis). Native scroll position is still used,
 * so Framer Motion's scroll animations keep working. In-page anchor links are
 * routed through Lenis so they glide too. Off for reduced-motion users and
 * touch devices (which already have native momentum).
 */
export default function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    if (window.matchMedia('(pointer: coarse)').matches) return undefined;

    const lenis = new Lenis({ lerp: 0.09, wheelMultiplier: 1, smoothWheel: true });
    window.__lenis = lenis;

    let raf;
    const loop = (t) => {
      lenis.raf(t);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    const onClick = (e) => {
      const a = e.target.closest('a[href^="#"]');
      if (!a) return;
      const id = a.getAttribute('href').slice(1);
      const el = id ? document.getElementById(id) : null;
      if (!el) return;
      e.preventDefault();
      lenis.scrollTo(el, { offset: id === 'home' ? 0 : -80, duration: 1.4 });
      window.history.replaceState(null, '', `#${id}`);
    };
    document.addEventListener('click', onClick);

    return () => {
      cancelAnimationFrame(raf);
      document.removeEventListener('click', onClick);
      lenis.destroy();
      delete window.__lenis;
    };
  }, []);

  return null;
}
