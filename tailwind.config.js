/** @type {import('tailwindcss').Config} */

// Theme colours are RGB variables from index.css, so opacity modifiers work in both themes.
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
        brand: {
          indigo: '#4F46E5',
          blue: '#3B82F6',
          sky: '#0EA5E9',
          'sky-light': '#38BDF8',
          cyan: '#22D3EE',
        },
      },
      fontFamily: {
        sans: ['Geist', 'Inter', 'system-ui', '-apple-system', 'Segoe UI', 'sans-serif'],
        display: ['Geist', 'Inter', 'system-ui', '-apple-system', 'Segoe UI', 'sans-serif'],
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
