/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ivory: {
          50: '#FDFCF7',
          100: '#FAF8EE',
          200: '#F5F0DC',
          300: '#EDE5C5',
          400: '#E2D6A7',
        },
        champagne: {
          50: '#FCFAF5',
          100: '#F8F3E8',
          200: '#EFE4CD',
          300: '#E4D1AC',
          400: '#D5BA86',
          500: '#C5A059',
          600: '#AA8542',
        },
        gold: {
          300: '#E6CA65',
          400: '#D4AF37',
          500: '#C5A059',
          600: '#A98338',
        },
        luxury: {
          dark: '#0D0C0A',
          charcoal: '#1A1815',
          espresso: '#24201B',
          taupe: '#8C827A',
          cream: '#F9F7F2',
        }
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Playfair Display', 'Cinzel', 'Georgia', 'serif'],
        cinzel: ['Cinzel', 'serif'],
        sans: ['Montserrat', '"Plus Jakarta Sans"', 'Inter', 'sans-serif'],
        script: ['"Pinyon Script"', '"Alex Brush"', '"Great Vibes"', 'cursive'],
      },
      letterSpacing: {
        'widest-lux': '0.35em',
        'ultra-wide': '0.5em',
      }
    },
  },
  plugins: [],
}
