/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{html,js}"],
  darkMode: 'class', // فعال کردن حالت دارک مود
  theme: {
    extend: {
      colors: {
        slate: {
          600: '#475569',
          800: '#2c3e50',
        },
        sky: {
          400: '#38bdf8',
        },
        gray: {
          300: '#e0e0e0',
          700: '#4b5563',
        },
        zinc: {
          500: '#6b7280',
        },
        fuchsia: {
          100: '#f3e8ff',
        },
      },
    },
  },
  plugins: [],
};

