// tailwind.config.js
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/**/*.{vue,js,ts,jsx,tsx}',
  ],
  darkMode: 'class', // Enable class-based dark mode
  theme: {
    extend: {
      colors: {
        'umami-dark': '#000000',
        'umami-dark-alt': '#0a0a0a',
        'umami-card': '#1a1a1a',
        'umami-orange': '#ff8c42',
        'umami-orange-dark': '#e07b3a',
      },
      fontFamily: {
        sans: ['Helvetica Neue', 'Arial', 'sans-serif'],
      },
    },
  },
  plugins: [],
};