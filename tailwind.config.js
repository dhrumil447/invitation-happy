/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        maroon: {
          DEFAULT: '#0a362e',
          light: '#0f493e',
          dark: '#06201b',
          deep: '#03110e',
        },
        gold: {
          DEFAULT: '#e6be7a',
          light: '#f9e3b8',
          pale: '#fdf6ef',
          dark: '#b28135',
        },
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        script: ['"Great Vibes"', 'cursive'],
        gujarati: ['"Noto Serif Gujarati"', 'serif'],
        sans: ['"Poppins"', 'system-ui', 'sans-serif'],
      },
      animation: {
        'spin-slow': 'spin 60s linear infinite',
        'mandala-breathe': 'mandala-breathe 60s linear infinite',
        'glow-drift': 'glow-drift 18s ease-in-out infinite alternate',
        shimmer: 'shimmer 4s ease-in-out infinite',
        'btn-attention': 'btn-attention 5s ease-in-out infinite',
      },
      keyframes: {
        'mandala-breathe': {
          '0%': { transform: 'rotate(0deg) scale(1)' },
          '25%': { transform: 'rotate(90deg) scale(1.04)' },
          '50%': { transform: 'rotate(180deg) scale(1)' },
          '75%': { transform: 'rotate(270deg) scale(1.04)' },
          '100%': { transform: 'rotate(360deg) scale(1)' },
        },
        'glow-drift': {
          '0%': { transform: 'translate3d(-12%, -8%, 0) scale(1)' },
          '50%': { transform: 'translate3d(10%, 6%, 0) scale(1.1)' },
          '100%': { transform: 'translate3d(-6%, 12%, 0) scale(0.95)' },
        },
        shimmer: {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
        'btn-attention': {
          '0%, 84%, 100%': { transform: 'scale(1)' },
          '90%': { transform: 'scale(1.025)' },
          '95%': { transform: 'scale(1)' },
        },
      },
    },
  },
  plugins: [],
};
