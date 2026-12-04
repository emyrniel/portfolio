/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: { kanit: ['Kanit', 'sans-serif'] },
      colors: {
        brand: { DEFAULT: '#FF0000', dark: '#C40000', ink: '#1E1414', soft: '#F7DDD3' },
        paper: { DEFAULT: '#F3EADB', light: '#FBF6EC', deep: '#E8D9BF' },
      },
    },
  },
  plugins: [],
};
