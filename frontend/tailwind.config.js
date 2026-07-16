/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        gold: {
          light: '#F3E5AB',
          DEFAULT: '#D4AF37',
          dark: '#AA8C2C',
        },
        bordeaux: {
          light: '#9e2a3b',
          DEFAULT: '#722F37',
          dark: '#4a1720',
        },
        dark: {
          bg: '#0a0a0a',
          surface: '#171717',
        }
      },
      fontFamily: {
        sans: ['Montserrat', 'sans-serif'], // Novi moderni font za tekst
        serif: ['Cinzel', 'serif'], // Font koji se slaže sa logotipom
      },
    },
  },
  plugins: [],
}