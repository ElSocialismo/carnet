/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'brown-50': '#fdf8f6',
        'brown-100': '#f2e8e5',
        'brown-200': '#eaddd7',
        'brown-300': '#e0cec7',
        'brown-400': '#d2bab0',
        'brown-500': '#a1887f',
        'brown-600': '#8d6e63',
        'brown-700': '#795548',
        'brown-800': '#5d4037',
        'brown-900': '#4e342e',
      }
    },
  },
  plugins: [],
}
