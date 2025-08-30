/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        'playfair': ['Playfair Display', 'serif'],
        'lora': ['Lora', 'serif'],
      },
      colors: {
        cream: {
          50: '#fefefe',
          100: '#fdfcfb',
          200: '#faf8f5',
          300: '#f5f1eb',
          400: '#ede7df',
          500: '#e4dcd0',
          600: '#d4c7b7',
          700: '#c0ae98',
          800: '#a8947c',
          900: '#8f7d66',
        },
        lavender: {
          50: '#faf9ff',
          100: '#f3f1ff',
          200: '#e9e5ff',
          300: '#d7ceff',
          400: '#beadff',
          500: '#9f7fff',
          600: '#843dff',
          700: '#7916ff',
          800: '#6b04fd',
          900: '#5a03d4',
        }
      }
    },
  },
  plugins: [],
}
