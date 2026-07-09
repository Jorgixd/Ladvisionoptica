/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          red: '#E53E3E',
          redHover: '#C53030',
          rose: '#FFF5F5',
          cream: '#FCFAF7',
          dark: '#0F172A',
          slate: '#475569',
          gold: '#D97706'
        }
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
