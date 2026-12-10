/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        // Palette sampled from the couple's outfits:
        // Bride's Blush-Peach Suit + Rani Pink Border & Groom's Deep Wine Shirt + Taupe Trousers
        ivory: '#FDF5F2',
        ink: '#48202F',
        stone: '#7D6D69',
        hairline: '#EADCD7',
        champagne: '#D64B7A',
        blush: '#F4D8CF',
        rani: '#E0286B',
        taupe: '#C5B9B4',
        plum: '#48202F',
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Inter"', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
