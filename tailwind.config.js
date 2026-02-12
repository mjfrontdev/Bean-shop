/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        vazir: ['Vazirmatn', 'sans-serif'],
      },
      colors: {
        primary: {
          50: '#f0f7f4',
          100: '#d9ebe2',
          200: '#b5d7c8',
          300: '#84bca8',
          400: '#569c82',
          500: '#3a8069',
          600: '#2b6654',
          700: '#245246',
          800: '#1f433a',
          900: '#1b3831',
          950: '#0d1f1a',
        },
        cream: {
          50: '#fdfcf9',
          100: '#f9f6ef',
          200: '#f3ecd9',
          300: '#e9ddbe',
          400: '#dcc99a',
          500: '#cfb57a',
        },
        brown: {
          600: '#8b6914',
          700: '#6b5010',
          800: '#4a3810',
          900: '#2d2310',
        },
      },
      boxShadow: {
        'soft': '0 4px 20px rgba(13, 31, 26, 0.08)',
        'soft-dark': '0 4px 20px rgba(0, 0, 0, 0.2)',
      },
    },
  },
  plugins: [],
}
