/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        sage: {
          50: '#F4F6EF',  // Background halaman
          100: '#E0E5D2',
          200: '#CCD4B5',
          300: '#B8C398',
          400: '#A4B27B',
          500: '#8A9A5B', // Warna primer
          600: '#6B7949', // Hover state
          700: '#4D5734',
          800: '#2E341F',
          900: '#10120B', // Warna teks
        },
        mental: {
           bg: '#FCFDFA', // Latar belakang lembut
           surface: '#FFFFFF',
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
