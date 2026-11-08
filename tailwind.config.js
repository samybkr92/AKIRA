/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        coffee: {
          void: '#0a0806',
          espresso: '#140d09',
          roast: '#24160f',
          dark: '#362116',
          DEFAULT: '#804d2a',
          rich: '#6b3f20',
          caramel: '#b06f3b',
          crema: '#c8864e',
          latte: '#e6b98d',
          glow: 'rgba(200, 134, 78, 0.35)',
        },
        cream: {
          DEFAULT: '#fbf7f0',
          soft: '#f5efe4',
          beige: '#ded2be',
          muted: '#a69580',
          dark: '#6b5e50',
        },
        akira: {
          black: '#0a0806',
          void: '#0c0907',
          card: '#16110c',
          surface: '#1c150f',
          subtle: '#261c14',
          border: 'rgba(230, 185, 141, 0.12)',
          borderSubtle: 'rgba(230, 185, 141, 0.06)',
          brown: {
            DEFAULT: '#804d2a',
            light: '#c8864e',
            glow: 'rgba(200, 134, 78, 0.4)',
            dark: '#1c120b',
          },
          blue: {
            DEFAULT: '#804d2a',
            electric: '#b06f3b',
            vibrant: '#c8864e',
            cyan: '#e6b98d',
            deep: '#4a2c17',
            glow: 'rgba(200, 134, 78, 0.4)',
          },
          text: {
            primary: '#fbf7f0',
            secondary: '#ded2be',
            muted: '#a69580',
          }
        }
      },
      fontFamily: {
        display: ['Outfit', '"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        sans: ['"Plus Jakarta Sans"', 'Outfit', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
        arabic: ['Cairo', 'Tajawal', 'sans-serif'],
      },
      letterSpacing: {
        tighter: '-0.05em',
        tight: '-0.03em',
        widest: '0.15em',
        mega: '0.25em',
      }
    },
  },
  plugins: [],
}
