/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        midnight: '#16264A',
        midnightSoft: '#223663',
        ivory: '#F7F1E3',
        ivoryDeep: '#EDE2CA',
        gold: '#B8944F',
        goldLight: '#D5B87A',
        goldDark: '#8F6F33',
        coral: '#D98C7A',
        sage: '#9DB09A',
        powderBlue: '#AFC6D9',
      },
      fontFamily: {
        heading: ['"Cormorant Garamond"', '"Tiro Devanagari Marathi"', 'serif'],
        body: ['"Cormorant Garamond"', '"Tiro Devanagari Marathi"', 'serif'],
        script: ['"Pinyon Script"', '"Tiro Devanagari Marathi"', 'cursive'],
      },
    },
  },
  plugins: [],
};
