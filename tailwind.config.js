/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        carbon: {
          950: '#05070B',
          900: '#0B0F19',
          850: '#111726',
          800: '#161E30',
          700: '#222D47',
          600: '#303E60',
          500: '#465882',
        },
        nitro: {
          red: '#FF3838',
          orange: '#FF5E00',
          yellow: '#FFBD00',
        },
        neon: {
          green: '#00FF66',
          cyan: '#00E5FF',
          blue: '#1A8CFF',
          purple: '#BD00FF',
        }
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'sans-serif'],
      },
      animation: {
        'float': 'float 4s ease-in-out infinite',
        'float-delayed': 'float-delayed 4s ease-in-out infinite',
        'pulse-glow': 'pulse-glow 2s infinite ease-in-out',
        'pulse-slow': 'pulse-slow 3s infinite ease-in-out',
        'marquee': 'marquee 25s linear infinite',
        'glow-border': 'glow-border 4s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        'float-delayed': {
          '0%, 100%': { transform: 'translateY(-4px)' },
          '50%': { transform: 'translateY(4px)' },
        },
        'pulse-glow': {
          '0%, 100%': { opacity: '0.6', filter: 'drop-shadow(0 0 10px rgba(0, 255, 102, 0.4))' },
          '50%': { opacity: '1', filter: 'drop-shadow(0 0 20px rgba(0, 255, 102, 0.8))' },
        },
        'pulse-slow': {
          '0%, 100%': { opacity: '0.8' },
          '50%': { opacity: '0.4' },
        },
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        'glow-border': {
          '0%, 100%': { 'border-color': 'rgba(26, 140, 255, 0.4)' },
          '50%': { 'border-color': 'rgba(0, 255, 102, 0.8)' },
        }
      }
    },
  },
  plugins: [],
}
