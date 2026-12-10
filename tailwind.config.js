/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        // Palette sampled from the couple's photo (Blush Ivory + Deep Plum + Dusty Rose)
        ivory: '#FCF8F7',
        ink: '#2A131C',
        stone: '#78636A',
        hairline: '#EADEE0',
        champagne: '#C68B96',
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Inter"', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
