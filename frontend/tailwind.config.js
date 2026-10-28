/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        brand: {
          red: '#FF0000',
          blue: '#1DA1F2',
          dark: '#0F0F0F',
          card: '#181818',
          border: '#272727',
          muted: '#AAAAAA'
        }
      }
    },
  },
  plugins: [],
}

