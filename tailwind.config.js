/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'undp-blue': '#0468B1',
        'undp-dark-blue': '#003366',
        'undp-red': '#D1392A',
        'text-dark': '#232323',
        'bg-light': '#F7F7F7',
      },
      fontFamily: {
        'header': ['Montserrat', 'sans-serif'],
        'body': ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
}

