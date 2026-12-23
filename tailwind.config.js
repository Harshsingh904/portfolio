/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        base: '#090909',
        surface: '#111111',
        'surface-raised': '#191919',
        border: '#303030',
        ink: '#F4F1EF',
        muted: '#A39A96',
        accent: '#F04438',
        'accent-dim': '#9F2924',
        signal: '#F59E0B',
      },
      fontFamily: {
        display: ['"Sora"', 'sans-serif'],
        body: ['"Inter"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      maxWidth: { content: '1100px' },
      backgroundImage: {
        grid: "linear-gradient(rgba(231,234,240,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(231,234,240,0.04) 1px, transparent 1px)",
      },
      backgroundSize: { 'grid-cell': '40px 40px' },
    },
  },
  plugins: [],
}
