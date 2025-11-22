/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        orbitron: ['Orbitron', 'sans-serif'],
      },
      colors: {
        rg: {
          bg: 'var(--bg-color)', 
          card: 'var(--card-color)',
          primary: '#10b981', // Emerald-500 (Green as primary)
          accent: '#22d3ee', // Cyan-400
          success: '#22c55e', // Green-500
          text: 'var(--text-color)', 
          muted: '#9ca3af', // Gray-400
        }
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-20px)' },
        }
      }
    },
  },
  plugins: [],
}
