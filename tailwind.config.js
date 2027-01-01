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
        // Swiss Precision Industrial — exact match to the BSA Packaging logo
        brand: {
          blue: '#1870B0',      // Exact BSA Logo Royal Blue
          blueHover: '#125A8F', // Rich Cobalt Hover
          blueLight: '#EAF3FA', // Crisp Ice-Blue Tint
          navy: '#122347',      // Exact BSA Logo Deep Navy
          navyDark: '#0A1120',  // Midnight Slate (Dark Mode Base)
          sky: '#38BDF8',       // Crisp Cerulean (Dark Mode Accent)
          trust: '#059669',     // Emerald (WhatsApp / Verified Trust only)
        },
        navy: {
          950: '#0A1120',       // Dark Mode Base
          900: '#0F1A2E',       // Dark Alternating Section
          850: '#132038',       // Dark Card Surface
          800: '#1E3254',       // Dark Hairline Border
          700: '#2E456B',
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
