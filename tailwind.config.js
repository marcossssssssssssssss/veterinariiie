/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#f0fdf9',
          100: '#ccfbef',
          200: '#99f6df',
          300: '#5fe9cc',
          400: '#2ed2b5',
          500: '#14b89c',
          600: '#0d9483',
          700: '#0f776d',
          800: '#115e58',
          900: '#134e4a',
          950: '#042f2c',
        },
        sand: {
          50: '#fafaf8',
          100: '#f5f4f0',
          200: '#e9e7df',
          300: '#d6d2c5',
          400: '#b8b2a0',
          500: '#9a9278',
          600: '#7d7560',
          700: '#635d4e',
          800: '#4a453b',
          900: '#332f29',
        },
      },
      fontFamily: {
        display: ['Fraunces', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        'display-xl': ['clamp(2.5rem, 6vw, 4.5rem)', { lineHeight: '1.1', letterSpacing: '-0.02em' }],
        'display-lg': ['clamp(2rem, 5vw, 3.5rem)', { lineHeight: '1.15', letterSpacing: '-0.02em' }],
        'display-md': ['clamp(1.75rem, 4vw, 2.5rem)', { lineHeight: '1.2', letterSpacing: '-0.01em' }],
      },
      maxWidth: {
        '8xl': '88rem',
      },
      animation: {
        'fade-in': 'fadeIn 0.8s ease-out forwards',
        'fade-in-up': 'fadeInUp 0.8s ease-out forwards',
        'float': 'float 3s ease-in-out infinite',
        'scroll-indicator': 'scrollIndicator 2s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        scrollIndicator: {
          '0%': { transform: 'translateY(0)', opacity: '1' },
          '100%': { transform: 'translateY(12px)', opacity: '0' },
        },
      },
      boxShadow: {
        'soft': '0 2px 15px -5px rgba(0, 0, 0, 0.08), 0 1px 3px -1px rgba(0, 0, 0, 0.05)',
        'card': '0 4px 25px -8px rgba(0, 0, 0, 0.1), 0 1px 4px -1px rgba(0, 0, 0, 0.04)',
        'card-hover': '0 12px 40px -12px rgba(13, 148, 131, 0.25), 0 2px 8px -2px rgba(0, 0, 0, 0.06)',
        'hero': '0 20px 60px -20px rgba(4, 47, 44, 0.5)',
      },
    },
  },
  plugins: [],
};
