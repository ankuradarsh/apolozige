/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        blush: {
          50: '#fff7fa',
          100: '#ffeef4',
          200: '#ffd9e6',
          300: '#ffbcd3',
          400: '#ff94b8',
          500: '#ff6fa0',
          600: '#f04b86',
          700: '#cf2f6b',
        },
        lilac: {
          100: '#f3ecff',
          200: '#e4d6ff',
          300: '#cfb8ff',
          400: '#b595f5',
          500: '#9a74e6',
        },
        cream: '#fff9f0',
        cocoa: '#6b3f4f',
      },
      fontFamily: {
        hand: ['"Caveat Variable"', 'cursive'],
        display: ['"Playfair Display Variable"', 'serif'],
        sans: ['"Quicksand Variable"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 10px 40px -10px rgba(240, 75, 134, 0.35)',
        glow: '0 0 40px rgba(255, 148, 184, 0.6)',
      },
    },
  },
  plugins: [],
};
