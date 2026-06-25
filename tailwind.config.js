/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: '#F5F2EB',
        ink: '#111111',
        neopink: '#FF4D8F',
        neoyellow: '#FFD84D',
        neoteal: '#4DC9C9',
        neopurple: '#C084FC',
        neogreen: '#4ADE80',
        sticky: {
          yellow: '#FFE88A',
          blue: '#B8D4FF',
          teal: '#A8EDEA',
          pink: '#FFB8D9',
          purple: '#DDD6FE',
          green: '#BBF7D0',
        }
      },
      fontFamily: {
        syne: ['Syne', 'sans-serif'],
        jakarta: ['"Plus Jakarta Sans"', 'sans-serif'],
        sans: ['Inter', 'sans-serif'],
        caveat: ['Caveat', 'cursive'],
      },
      borderWidth: {
        3: '3px',
      },
      boxShadow: {
        neo: '4px 4px 0px #111111',
        'neo-lg': '8px 8px 0px #111111',
        'neo-sm': '2px 2px 0px #111111',
        'neo-pink': '4px 4px 0px #FF4D8F',
        'neo-teal': '4px 4px 0px #4DC9C9',
        'neo-purple': '4px 4px 0px #C084FC',
      },
      backgroundImage: {
        'dot-grid': 'radial-gradient(#111111 1px, transparent 1px)',
      },
      backgroundSize: {
        'dot-size': '24px 24px',
      }
    },
  },
  plugins: [],
}
