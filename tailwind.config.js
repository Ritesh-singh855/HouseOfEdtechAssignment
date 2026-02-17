/** @type {import('tailwindcss').Config} */
module.exports = {
  // Ensure this points to all your files
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // The main brand color (using Indigo here)
        primary: {
          50: '#eef2ff',
          100: '#e0e7ff',
          200: '#c7d2fe',
          300: '#a5b4fc',
          400: '#818cf8', // Used in the card: text-primary-400
          500: '#6366f1', // Used in the card: bg-primary-500
          600: '#4f46e5',
          700: '#4338ca',
          800: '#3730a3',
          900: '#312e81',
          950: '#1e1b4b',
        },
        // Background colors for the app
        surface: {
          DEFAULT: '#171717', // Neutral 900 - Main background
          secondary: '#262626', // Neutral 800 - Card background
          light: '#404040', // Neutral 700
        },
        // Accent colors for badges/highlights
        accent: {
          DEFAULT: '#f59e0b', // Amber 500
          secondary: '#10b981', // Emerald 500
        },
      },
      // Optional: If you want custom font sizes for the price tags
      fontSize: {
        xxs: '0.65rem',
      }
    },
  },
  plugins: [],
};