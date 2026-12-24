/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: { ink: '#0d1030', muted: '#4c5072', line: '#d5d7e6', blue: '#1736d1', sun: '#ffd23f' },
      fontFamily: {
        sans: ['IBM Plex Sans', 'IBM Plex Sans Arabic', 'system-ui', 'sans-serif'],
        display: ['Big Shoulders', 'Reem Kufi', 'system-ui', 'sans-serif'],
      },
    },
  },
};
