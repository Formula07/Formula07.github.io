
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ["'Inter Tight'", 'sans-serif'],
        cursive: ["'Caveat'", 'cursive'],
      },
    },
  },
  plugins: [],
};
