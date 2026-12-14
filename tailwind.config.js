/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          950: '#0a0d0c',
          900: '#0f1413',
          850: '#141a18',
          800: '#1a2220',
          700: '#263029',
          600: '#3a473f',
        },
        mist: {
          DEFAULT: '#e8ebe9',
          dim: '#a8b3ad',
          faint: '#6b7a72',
        },
        accent: {
          DEFAULT: '#7ef0a8',
          dim: '#4ecc82',
          deep: '#2ea65e',
        },
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
        body: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
    },
  },
  plugins: [],
};
