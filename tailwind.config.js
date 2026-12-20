/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        serif: ['"Instrument Serif"', 'Georgia', 'serif'],
        sans: ['"Inter"', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      colors: {
        paper: {
          50: '#F8F6F1',
          100: '#F4F1EA',
          200: '#E9E4D8',
          300: '#DBD4C4',
        },
        charcoal: {
          950: '#0D0D0C',
          900: '#141412',
          850: '#1A1917',
          800: '#22211E',
          700: '#2E2D29',
        },
        vermilion: {
          400: '#E8624A',
          500: '#C83E2B',
          600: '#A83020',
        },
        cobalt: {
          400: '#6495ED',
          500: '#214E8A',
        },
        /* Keep backward-compatible aliases for inner simulators */
        obsidian: {
          950: '#0D0D0C',
          900: '#141412',
          850: '#1A1917',
          800: '#22211E',
          700: '#2E2D29',
        },
      },
      maxWidth: {
        '8xl': '96rem',
        '9xl': '112rem',
      },
    },
  },
  plugins: [],
};
