/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          red: '#c91424',
          deep: '#7f1018',
          ink: '#20252c',
          gold: '#f4b000',
          mint: '#eaf8ee',
        },
      },
      boxShadow: {
        soft: '0 14px 35px rgba(18, 24, 32, 0.08)',
      },
    },
  },
  plugins: [],
}
