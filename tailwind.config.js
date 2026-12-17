import defaultTheme from 'tailwindcss/defaultTheme';
import colors from 'tailwindcss/colors';

// DLEC 3.0 design tokens (Phase 3). Colours are taken from the DLEC logo:
// the navy of the star and lettering, and the red of the "DLEC" band.
// To change the brand, edit `brand` and `accent` here and nothing else.
// See docs/PHASE3_NOTES.md.
/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './*.{js,ts,jsx,tsx}', './components/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // Primary: logo navy (brand-700 is the main shade).
        brand: {
          50: '#eef1fb',
          100: '#dde3f6',
          200: '#bcc7ed',
          300: '#90a1df',
          400: '#6479cd',
          500: '#465cb8',
          600: '#37489f',
          700: '#2d3b86',
          800: '#26316c',
          900: '#1f2857',
          950: '#121836',
        },
        // Accent: logo red, for the main call to action and highlights only.
        accent: {
          50: '#fef2f2',
          100: '#fde3e3',
          200: '#fbcbcb',
          300: '#f7a5a5',
          400: '#f06f6f',
          500: '#e54343',
          600: '#d12b2b',
          700: '#b02121',
          800: '#911f1f',
          900: '#781f1f',
        },
        // Neutrals: a cool grey that sits well with the navy. Existing
        // `gray-*` classes across the site pick this up automatically.
        gray: colors.slate,
        whatsapp: '#128c4b',
      },
      fontFamily: {
        sans: ['"Inter Variable"', 'Inter', ...defaultTheme.fontFamily.sans],
        display: ['"Space Grotesk Variable"', '"Space Grotesk"', '"Inter Variable"', ...defaultTheme.fontFamily.sans],
      },
      boxShadow: {
        card: '0 1px 2px rgb(18 24 54 / 0.04), 0 8px 24px -8px rgb(18 24 54 / 0.12)',
        lift: '0 2px 4px rgb(18 24 54 / 0.06), 0 24px 48px -12px rgb(45 59 134 / 0.28)',
        glow: '0 0 0 1px rgb(255 255 255 / 0.08), 0 20px 60px -15px rgb(209 43 43 / 0.45)',
      },
      keyframes: {
        'infinite-scroll': {
          from: { transform: 'translateX(0)' },
          to: { transform: 'translateX(-100%)' },
        },
        marquee: {
          from: { transform: 'translateX(0)' },
          to: { transform: 'translateX(-50%)' },
        },
        'marquee-reverse': {
          from: { transform: 'translateX(-50%)' },
          to: { transform: 'translateX(0)' },
        },
        aurora: {
          '0%, 100%': { transform: 'translate3d(0,0,0) scale(1)' },
          '50%': { transform: 'translate3d(6%,-8%,0) scale(1.15)' },
        },
        'pulse-ring': {
          '0%': { transform: 'scale(0.8)', opacity: '0.7' },
          '80%, 100%': { transform: 'scale(2.2)', opacity: '0' },
        },
        // Hero entrances are CSS, not JavaScript, so they play as soon as
        // the prerendered page paints and never hold back the main content.
        'rise-in': {
          from: { opacity: '0', transform: 'translateY(24px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        'word-up': {
          from: { transform: 'translateY(110%)' },
          to: { transform: 'translateY(0)' },
        },
        'zoom-soft': {
          from: { transform: 'scale(0.94) rotate(-1deg)' },
          to: { transform: 'scale(1) rotate(0)' },
        },
        draw: {
          from: { strokeDashoffset: '1' },
          to: { strokeDashoffset: '0' },
        },
        shine: {
          from: { transform: 'translateX(-120%) skewX(-20deg)' },
          to: { transform: 'translateX(220%) skewX(-20deg)' },
        },
      },
      animation: {
        'infinite-scroll': 'infinite-scroll 40s linear infinite',
        marquee: 'marquee 45s linear infinite',
        'marquee-reverse': 'marquee-reverse 50s linear infinite',
        aurora: 'aurora 14s ease-in-out infinite',
        'aurora-slow': 'aurora 20s ease-in-out infinite reverse',
        'pulse-ring': 'pulse-ring 2s cubic-bezier(0.2,0.6,0.4,1) infinite',
        shine: 'shine 1.1s ease-out',
        'rise-in': 'rise-in 0.9s cubic-bezier(0.22,1,0.36,1) both',
        'word-up': 'word-up 0.9s cubic-bezier(0.22,1,0.36,1) both',
        'zoom-soft': 'zoom-soft 1.2s cubic-bezier(0.22,1,0.36,1) both',
        draw: 'draw 1.2s cubic-bezier(0.65,0,0.35,1) both',
      },
    },
  },
  plugins: [],
};
