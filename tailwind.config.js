/** @type {import('tailwindcss').Config} */

// Theme-aware colours are CSS variables (RGB triplets) defined in index.css for
// :root (light) and .dark, so every utility — including opacity modifiers like
// text-fg/60 — flips automatically when the theme changes.
const v = (name) => `rgb(var(--${name}) / <alpha-value>)`;

export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        canvas: v('canvas'),
        'canvas-alt': v('canvas-alt'),
        surface: v('surface'),
        sunk: v('sunk'),
        fg: v('fg'),
        ink: {
          950: '#05040B',
          900: '#0A0814',
          850: '#0F0C1D',
          800: '#15112A',
          700: '#1E1838',
        },
        brand: {
          violet: '#7C3AED',
          purple: '#A855F7',
          fuchsia: '#D946EF',
          pink: '#EC4899',
          rose: '#F43F5E',
          coral: '#FB7185',
          orange: '#F97316',
          amber: '#FB923C',
        },
      },
      // One typeface for the whole site — Geist, in different weights.
      fontFamily: {
        sans: ['Geist', 'Inter', 'system-ui', '-apple-system', 'Segoe UI', 'sans-serif'],
        display: ['Geist', 'Inter', 'system-ui', '-apple-system', 'Segoe UI', 'sans-serif'],
        mono: ['Geist', 'Inter', 'system-ui', 'sans-serif'],
      },
      letterSpacing: {
        tightest: '-0.045em',
      },
      boxShadow: {
        lift: '0 24px 60px -28px rgb(var(--shadow) / 0.28)',
        'lift-lg': '0 40px 90px -36px rgb(var(--shadow) / 0.4)',
      },
      animation: {
        'spin-slow': 'spin 18s linear infinite',
        'spin-slower': 'spin 30s linear infinite',
        float: 'float 7s ease-in-out infinite',
        'float-delayed': 'float 9s ease-in-out infinite 1.4s',
        'pulse-soft': 'pulseSoft 6s ease-in-out infinite',
        aurora: 'aurora 18s ease-in-out infinite',
        'aurora-slow': 'aurora 26s ease-in-out infinite reverse',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-14px)' },
        },
        pulseSoft: {
          '0%, 100%': { opacity: '0.55' },
          '50%': { opacity: '1' },
        },
        aurora: {
          '0%, 100%': { transform: 'translate3d(0,0,0) scale(1) rotate(0deg)' },
          '33%': { transform: 'translate3d(8%,-6%,0) scale(1.12) rotate(18deg)' },
          '66%': { transform: 'translate3d(-6%,5%,0) scale(0.94) rotate(-12deg)' },
        },
      },
    },
  },
  plugins: [],
};
