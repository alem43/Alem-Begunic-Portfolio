/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  darkMode: "class",
  theme: {
    extend: {
      fontFamily: {
        bodoni: ['"LTC Bodoni"', "serif"],
        mplus: ['"M PLUS 1"', "sans-serif"],
      },
    },
  },
  plugins: [],
};
