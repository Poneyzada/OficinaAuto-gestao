/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        tosta: {
          navy: '#0A2239',
          navyLight: '#113252',
          navyDark: '#061524',
          gold: '#D4AF37',
          goldLight: '#E5C65C',
          goldDark: '#B38F22',
        }
      }
    },
  },
  plugins: [],
}
