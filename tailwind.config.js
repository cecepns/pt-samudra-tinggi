/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#fefbf3',
          100: '#fdf7e7',
          200: '#fbeccf',
          300: '#f8dca3',
          400: '#f4c66b',
          500: '#f0b03a',
          600: '#aa893e',
          700: '#8a6d32',
          800: '#6f5729',
          900: '#5a4722',
        },
        accent: {
          50: '#fefbf3',
          100: '#fdf7e7',
          200: '#fbeccf',
          300: '#f8dca3',
          400: '#f4c66b',
          500: '#f0b03a',
          600: '#aa893e',
          700: '#8a6d32',
          800: '#6f5729',
          900: '#5a4722',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}