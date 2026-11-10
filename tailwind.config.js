/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        ink: { 0: '#050302', 1: '#0a0705', 2: '#120c08', 3: '#1a110b', 4: '#26190f' },
        choc: {
          900: '#24160f', 800: '#362116', 700: '#4a2c17', 600: '#6b3f20',
          500: '#8a5530', 400: '#b06f3b', 300: '#c8864e', 200: '#e6b98d', 100: '#f1d9bd',
        },
        cream: { DEFAULT: '#f3ead9', soft: '#ded2be', muted: '#a39483', dark: '#6b5e50' },
      },
      fontFamily: {
        display: ['"Bricolage Grotesque Variable"', '"IBM Plex Sans Arabic"', 'system-ui', 'sans-serif'],
        sans: ['"Geist Variable"', '"IBM Plex Sans Arabic"', 'system-ui', 'sans-serif'],
        arabic: ['"IBM Plex Sans Arabic"', 'system-ui', 'sans-serif'],
        mono: ['"Geist Mono Variable"', 'ui-monospace', 'monospace'],
      },
      borderRadius: { xl: '14px', '2xl': '18px', '3xl': '24px' },
      letterSpacing: { tighter: '-0.04em', tight: '-0.02em', widest: '0.14em', mega: '0.22em' },
      boxShadow: {
        sm: '0 1px 0 rgba(0,0,0,.4)',
        DEFAULT: '0 1px 2px rgba(0,0,0,.5)',
        md: '0 4px 14px -6px rgba(0,0,0,.6)',
        lg: '0 10px 30px -12px rgba(0,0,0,.7)',
        xl: '0 18px 44px -18px rgba(0,0,0,.75)',
        '2xl': '0 30px 80px -30px rgba(0,0,0,.85)',
      },
    },
  },
  plugins: [],
};
