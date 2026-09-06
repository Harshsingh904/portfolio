/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        base: '#0B0E14',
        surface: '#12161F',
        'surface-raised': '#171C27',
        border: '#232A38',
        ink: '#E7EAF0',
        muted: '#8A93A6',
        accent: '#5EEAD4',
        'accent-dim': '#2E7F71',
        signal: '#8B7CF6',
      },
      fontFamily: {
        display: ['"Sora"', 'sans-serif'],
        body: ['"Inter"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      maxWidth: {
        content: '1100px',
      },
      backgroundImage: {
        grid: "linear-gradient(rgba(231,234,240,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(231,234,240,0.04) 1px, transparent 1px)",
      },
      backgroundSize: {
        'grid-cell': '40px 40px',
      },
    },
  },
  plugins: [],
}
