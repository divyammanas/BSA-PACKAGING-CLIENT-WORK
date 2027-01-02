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
        // Futuristic Industrial Engineering — Midnight Navy & Electric Cyan
        bg: {
          main: '#030B17',
          secondary: '#071426',
          section: '#091A2D',
          elevated: '#0D2035',
        },
        cyanx: {
          DEFAULT: '#00C8F5',
          bright: '#08D9FF',
          secondary: '#078DBB',
          deep: '#075B86',
          aqua: '#58DDF5',
        },
        ink: {
          heading: '#F7FAFF',
          body: '#A8B8CA',
          secondary: '#71869C',
          muted: '#526A82',
        },
      },
      fontFamily: {
        sans: ['Inter', 'Manrope', '"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['Manrope', '"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'cyan-glow': '0 0 25px rgba(0, 200, 245, 0.22)',
        'cyan-strong': '0 0 40px rgba(0, 200, 245, 0.32)',
        'glass-card': '0 20px 50px rgba(0, 0, 0, 0.45)',
      },
    },
  },
  plugins: [],
};
