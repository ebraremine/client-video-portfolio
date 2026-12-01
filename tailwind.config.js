/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        dustyPink: {
          400: '#e8a5b8',
          500: '#d88ba2',
          600: '#c46d87',
        },
        babyBlue: {
          400: '#a8d8ea',
          500: '#8bc4da',
        }
      }
    },
  },
  plugins: [],
}