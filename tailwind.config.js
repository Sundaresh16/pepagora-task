/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brandBlack: '#111111',
        brandGray: '#F9F9F9',
        brandBorder: '#E5E7EB',
      }
    },
  },
  plugins: [],
}