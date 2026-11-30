/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          deep: '#061A37',
          dark: '#071B38',
          royal: '#174A86',
        },
        gold: {
          DEFAULT: '#E8B64C',
          muted: '#C99A36',
        },
        surface: {
          light: '#F4F7FB',
          white: '#FFFFFF',
          border: '#DCE4F0',
        },
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
        sans: ['"DM Sans"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      backgroundImage: {
        'blueprint-grid':
          'linear-gradient(to right, rgba(23, 74, 134, 0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(23, 74, 134, 0.08) 1px, transparent 1px)',
        'blueprint-grid-dark':
          'linear-gradient(to right, rgba(255, 255, 255, 0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(255, 255, 255, 0.05) 1px, transparent 1px)',
      },
      backgroundSize: {
        'grid-32': '32px 32px',
        'grid-48': '48px 48px',
      },
    },
  },
  plugins: [],
};
