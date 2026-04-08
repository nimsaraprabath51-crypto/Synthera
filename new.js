/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        quantora: '#00d2ff', // A signature AI blue
      }
    },
  },
  plugins: [],
}