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
          blue: {
            DEFAULT: '#0044FF',
            electric: '#0055FF',
            vibrant: '#1A62FF',
            cyan: '#00D2FF',
            deep: '#002699',
            glow: 'rgba(0, 68, 255, 0.5)',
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
