/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
    './app/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        ivory: '#FAF8F5',
        sand: '#F0ECE3',
        charcoal: '#1E1E1E',
        warmGray: '#66615A',
        gold: '#B88A3B',
        goldDark: '#9C722B',
        onyx: '#141414',
        sidebar: '#1a1a2e',
        sidebarHover: '#2a2a3e',
        redOne: '#c0392b',
      },
    },
  },
  plugins: [],
}
