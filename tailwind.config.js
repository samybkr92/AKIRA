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
        akira: {
          black: '#050507',
          void: '#070709',
          card: '#0c0c10',
          surface: '#121218',
          subtle: '#181822',
          border: 'rgba(255, 255, 255, 0.10)',
          borderSubtle: 'rgba(255, 255, 255, 0.05)',
          brown: {
            DEFAULT: '#c47c3e',
            light: '#d89052',
            glow: 'rgba(196, 124, 62, 0.4)',
            dark: '#16100a',
          },
          blue: {
            DEFAULT: '#c47c3e',
            electric: '#c47c3e',
            vibrant: '#d89052',
            cyan: '#e8a46e',
            deep: '#8e5828',
            glow: 'rgba(196, 124, 62, 0.4)',
          },
          text: {
            primary: '#F5F5F7',
            secondary: '#A1A1A6',
            muted: '#6E6E73',
          }
        }
      },
      fontFamily: {
        display: ['Syne', '"Space Grotesk"', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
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
