import { useEffect, useRef } from 'react';
import { useTheme } from '../../utils/theme';

/**
 * Canvas dot grid that wakes up around the cursor: nearby dots grow, glow in
 * the brand gradient and are pushed gently away. Draws only while visible,
 * scales for retina, and is skipped for reduced-motion users.
 */
export default function InteractiveGrid({ gap = 28, radius = 170, className = '' }) {
  const ref = useRef(null);
  const { theme } = useTheme();

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return undefined;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const ctx = canvas.getContext('2d');
    const dark = theme === 'dark';
    const base = dark ? 'rgba(255,255,255,0.13)' : 'rgba(13,12,22,0.13)';

    let w = 0;
    let h = 0;
    let dpr = 1;
    let dots = [];
    const mouse = { x: -9999, y: -9999, tx: -9999, ty: -9999 };
    let visible = true;
    let raf = 0;

    const resize = () => {
      const r = canvas.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = r.width;
      h = r.height;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      dots = [];
      for (let y = gap / 2; y < h; y += gap) for (let x = gap / 2; x < w; x += gap) dots.push({ x, y });
    };

    const draw = () => {
      // ease the light towards the pointer for a fluid trail
      mouse.x += (mouse.tx - mouse.x) * 0.14;
      mouse.y += (mouse.ty - mouse.y) * 0.14;
      ctx.clearRect(0, 0, w, h);
      for (const d of dots) {
        const dx = d.x - mouse.x;
        const dy = d.y - mouse.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < radius) {
          const f = 1 - dist / radius;
          const push = f * f * 9;
          const x = d.x + (dx / (dist || 1)) * push;
          const y = d.y + (dy / (dist || 1)) * push;
          // violet → fuchsia → orange across the field of influence
          const hue = 245 - (d.x / w) * 50; // indigo → sky
          ctx.fillStyle = `hsla(${hue % 360}, 90%, ${dark ? 68 : 55}%, ${0.25 + f * 0.75})`;
          ctx.beginPath();
          ctx.arc(x, y, 1.1 + f * 2.4, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.fillStyle = base;
          ctx.fillRect(d.x - 0.75, d.y - 0.75, 1.5, 1.5);
        }
      }
      if (visible && !reduce) raf = requestAnimationFrame(draw);
    };

    const onMove = (e) => {
      const r = canvas.getBoundingClientRect();
      mouse.tx = e.clientX - r.left;
      mouse.ty = e.clientY - r.top;
    };
    const onLeave = () => {
      mouse.tx = -9999;
      mouse.ty = -9999;
    };

    resize();
    draw();
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      cancelAnimationFrame(raf);
      if (visible && !reduce) raf = requestAnimationFrame(draw);
    });
    io.observe(canvas);
    const ro = new ResizeObserver(() => {
      resize();
      if (reduce) draw();
    });
    ro.observe(canvas);
    const host = canvas.parentElement;
    host.addEventListener('pointermove', onMove);
    host.addEventListener('pointerleave', onLeave);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      host.removeEventListener('pointermove', onMove);
      host.removeEventListener('pointerleave', onLeave);
    };
  }, [theme, gap, radius]);

  return <canvas ref={ref} aria-hidden="true" className={`pointer-events-none absolute inset-0 h-full w-full ${className}`} />;
}
