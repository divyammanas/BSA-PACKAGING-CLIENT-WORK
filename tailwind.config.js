/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          blue: '#0284C7',      // Vivid Cerulean / Sky Blue from BSA Logo
          blueHover: '#0369A1', // Rich Cobalt hover
          cobalt: '#2563EB',    // Electric Cobalt Blue
          cyan: '#06B6D4',      // Energetic Cyan
          amber: '#F59E0B',     // Vibrant Amber
          orange: '#F97316',    // Energetic Sunset Orange
          teal: '#0D9488',      // Fresh Teal
          blueLight: '#E0F2FE', // Luminous Sky tint
          navy: '#132758',      // Rich Sapphire Navy
          navyDark: '#0B1633',  // Deep Royal Sapphire for dark surfaces
        },
        navy: {
          950: '#09132B',       // Vibrant Midnight Sapphire
          900: '#102046',       // Elevated card sapphire bg
          850: '#162C5E',       // Surface sapphire
          800: '#1E3A73',
          700: '#2A4B8D',
        },
      },
      fontFamily: {
        sans: ['Inter', '"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
