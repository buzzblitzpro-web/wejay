/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        forest: {
          950: '#0b2214',
          900: '#123520',
          800: '#194a2d',
          700: '#1f6139',
          600: '#2b7a48',
          500: '#3f9656',
          100: '#e6f4ea',
          50: '#f3faf5',
        },
        turmeric: {
          600: '#c87d08',
          500: '#e69b12',
          400: '#f5b82e',
          300: '#fad161',
          200: '#fde69e',
          100: '#fef5d4',
          50: '#fffbeb',
        },
        saffron: {
          600: '#c84f0f',
          500: '#e86a17',
          400: '#f68a38',
          100: '#ffedd5',
        },
        cream: {
          50: '#fffdf7',
          100: '#fbf6ea',
          200: '#f4ead2',
          300: '#e9d8b4',
        },
        bark: {
          800: '#3b2618',
          700: '#533725',
          600: '#6e4c36',
        },
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
      },
      boxShadow: {
        glow: '0 20px 50px -15px rgba(18, 53, 32, 0.28)',
        gold: '0 14px 36px -10px rgba(230, 155, 18, 0.38)',
        glass: '0 8px 32px rgba(11, 34, 20, 0.10)',
      },
      keyframes: {
        floatSlow: {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '50%': { transform: 'translateY(-10px) rotate(2deg)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        'float-slow': 'floatSlow 7s ease-in-out infinite',
        'float-slower': 'floatSlow 10s ease-in-out infinite reverse',
        'fade-up': 'fadeUp 0.7s ease-out forwards',
        shimmer: 'shimmer 3s linear infinite',
      },
    },
  },
  plugins: [],
};
