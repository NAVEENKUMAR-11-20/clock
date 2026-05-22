/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'luxury-black': '#04120c',
        'luxury-green': '#10b981',
        'luxury-green-light': '#34d399',
        'luxury-green-dark': '#047857',
        'luxury-gold': '#d4af37',
        'luxury-silver': '#c0c0c0',
        'luxury-white': '#fdfdfd',
        'luxury-gray': '#064e3b',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        serif: ['Playfair Display', 'serif'],
      },
    },
  },
  plugins: [],
}
