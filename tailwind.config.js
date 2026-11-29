/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: [
    './app/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Inter"', 'sans-serif'],
        body: ['"Inter"', 'sans-serif'],
      },
      colors: {
        brand: {
          50: '#faf5eb',
          100: '#f3e8d2',
          200: '#e8d5b9',
          300: '#d4c098',
          400: '#bca982',
          500: '#a8946a',
          600: '#857454',
          700: '#564d41',
          800: '#3d362e',
          900: '#26201f',
        },
        accent: {
          gold: '#c9a841',
          warm: '#d4884d',
        },
      },
    },
  },
  plugins: [],
};
