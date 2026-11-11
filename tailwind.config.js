/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        ink: { 0: '#060807', 1: '#0b0e0d', 2: '#111514', 3: '#181d1b', 4: '#232a27' },
        volt: '#d2ff3a',
        cyanx: '#5fe3ff',
        choc: {
          700: '#3a2014', 600: '#54301d', 500: '#6b3d24', 400: '#86502f', 300: '#b08468', 200: '#d6b8a4',
        },
        cream: { DEFAULT: '#f3ece5', soft: '#cbbdb1', muted: '#93857a', dark: '#6b5e55' },
      },
      fontFamily: {
        display: ['"Clash Display"', '"IBM Plex Sans Arabic"', 'system-ui', 'sans-serif'],
        sans: ['Satoshi', '"IBM Plex Sans Arabic"', 'system-ui', 'sans-serif'],
        arabic: ['"IBM Plex Sans Arabic"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono Variable"', 'ui-monospace', 'monospace'],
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
