/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Manrope"', 'system-ui', '-apple-system', 'BlinkMacSystemFont', '"Segoe UI"', 'Roboto', 'sans-serif'],
      },
      colors: {
        sand: {
          50: '#FDFBF7',
          100: '#FAF3E6',
          200: '#F1E2C8',
          300: '#E4CAA0',
          400: '#D4AD73',
          500: '#C0904D',
        },
        wood: {
          500: '#B57B3B',
          600: '#9A652C',
          700: '#7C4F20',
          800: '#5C3A17',
          900: '#3B240E',
        },
        forest: {
          500: '#2E7753',
          600: '#235E41',
          700: '#1B4932',
          800: '#133524',
        }
      },
      boxShadow: {
        'warm': '0 10px 30px -10px rgba(92, 58, 23, 0.12)',
        'warm-lg': '0 22px 48px -12px rgba(92, 58, 23, 0.20)',
        'glow-orange': '0 12px 28px -6px rgba(234, 88, 12, 0.42)',
        'glow-green': '0 12px 28px -6px rgba(27, 73, 50, 0.38)',
      },
      keyframes: {
        floatSlow: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-7px)' },
        },
        floatDelayed: {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '50%': { transform: 'translateY(-6px) rotate(1deg)' },
        },
        shimmer: {
          '0%': { transform: 'translateX(-140%) skewX(-18deg)' },
          '100%': { transform: 'translateX(240%) skewX(-18deg)' },
        },
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        sheetUp: {
          '0%': { opacity: '0', transform: 'translateY(36px) scale(0.98)' },
          '100%': { opacity: '1', transform: 'translateY(0) scale(1)' },
        },
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(18px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        popIn: {
          '0%': { opacity: '0.4', transform: 'scale(0.93)' },
          '60%': { opacity: '1', transform: 'scale(1.03)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
      },
      animation: {
        'float-slow': 'floatSlow 4.5s ease-in-out infinite',
        'float-delayed': 'floatDelayed 5.2s ease-in-out 1.2s infinite',
        'shimmer': 'shimmer 3.4s ease-in-out infinite',
        'marquee': 'marquee 26s linear infinite',
        'sheet-up': 'sheetUp 0.32s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'fade-up': 'fadeUp 0.55s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'pop-in': 'popIn 0.28s cubic-bezier(0.16, 1, 0.3, 1) forwards',
      },
    },
  },
  plugins: [],
}
