/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          black: '#070709',
          surface: '#101015',
          card: '#16161e',
          orange: '#f97316',
          amber: '#f59e0b',
          gold: '#fbbf24',
          magenta: '#e6007a',
          pink: '#ec4899',
        },
      },
      fontFamily: {
        display: ['"Outfit"', '"Noto Sans Tamil"', 'sans-serif'],
        sans: ['"Plus Jakarta Sans"', '"Noto Sans Tamil"', 'sans-serif'],
        tamil: ['"Noto Sans Tamil"', '"Plus Jakarta Sans"', 'sans-serif'],
      },
      animation: {
        'led-pulse': 'ledPulse 4s ease-in-out infinite',
        'float-slow': 'floatSlow 6s ease-in-out infinite',
        'shimmer-line': 'shimmerLine 3s linear infinite',
      },
      keyframes: {
        ledPulse: {
          '0%, 100%': {
            boxShadow: '0 0 18px rgba(249, 115, 22, 0.35), 0 0 40px rgba(230, 0, 122, 0.2)',
          },
          '50%': {
            boxShadow: '0 0 28px rgba(251, 191, 36, 0.55), 0 0 60px rgba(230, 0, 122, 0.35)',
          },
        },
        floatSlow: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        shimmerLine: {
          '0%': { transform: 'translateX(-100%)' },
          '100%': { transform: 'translateX(100%)' },
        },
      },
    },
  },
  plugins: [],
}
