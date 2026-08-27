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
        background: '#090A0F',
        card: '#12141F',
        'card-border': '#1F2438',
        surface: '#171A29',
        cyber: {
          cyan: '#00F2FE',
          blue: '#4FACFE',
          violet: '#8A2BE2',
          purple: '#7928CA',
          pink: '#FF0080',
          neon: '#00FF9D',
          amber: '#FFB800',
          rose: '#FF3366',
        }
      },
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      boxShadow: {
        'glow-cyan': '0 0 25px -5px rgba(0, 242, 254, 0.3)',
        'glow-violet': '0 0 25px -5px rgba(138, 43, 226, 0.3)',
        'glow-neon': '0 0 25px -5px rgba(0, 255, 157, 0.3)',
        'glow-pink': '0 0 25px -5px rgba(255, 0, 128, 0.3)',
      },
      animation: {
        'pulse-glow': 'pulseGlow 3s ease-in-out infinite',
        'float': 'float 6s ease-in-out infinite',
        'spin-slow': 'spin 12s linear infinite',
      },
      keyframes: {
        pulseGlow: {
          '0%, 100%': { opacity: '0.4', transform: 'scale(1)' },
          '50%': { opacity: '0.8', transform: 'scale(1.05)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        }
      }
    },
  },
  plugins: [],
}
