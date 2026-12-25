import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['var(--font-sans)', 'IBM Plex Sans Arabic', 'Tahoma', 'Arial', 'sans-serif'],
        mono: ['var(--font-mono)', 'JetBrains Mono', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      colors: {
        navy: {
          950: '#071e31',
          900: '#0b2e46',
          800: '#0f4c75',
          700: '#17618e',
        },
        skyline: {
          50: '#f5fafe',
          100: '#eaf6fc',
          200: '#d5e6f1',
          500: '#0284c7',
          600: '#0369a1',
        },
      },
    },
  },
  plugins: [],
};

export default config;
