/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        base: {
          DEFAULT: '#050510',
          soft: '#0b0b1c',
          card: '#12122a',
          line: '#232345',
        },
        neon: {
          blue: '#22d3ee',
          purple: '#a855f7',
          violet: '#7c3aed',
        },
      },
      fontFamily: {
        display: ['"Orbitron"', 'sans-serif'],
        sans: ['"Exo 2"', 'sans-serif'],
      },
      boxShadow: {
        'neon-blue': '0 0 24px rgba(34, 211, 238, 0.35)',
        'neon-purple': '0 0 24px rgba(168, 85, 247, 0.35)',
        'glow-soft': '0 0 40px rgba(124, 58, 237, 0.25)',
      },
      keyframes: {
        'pulse-glow': {
          '0%, 100%': { opacity: '0.5' },
          '50%': { opacity: '1' },
        },
        'fade-in': {
          from: { opacity: '0', transform: 'translateY(12px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        scan: {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(100%)' },
        },
      },
      animation: {
        'pulse-glow': 'pulse-glow 3s ease-in-out infinite',
        'fade-in': 'fade-in 0.5s ease-out both',
        scan: 'scan 4s linear infinite',
      },
    },
  },
  plugins: [],
};
