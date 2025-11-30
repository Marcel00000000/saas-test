import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './contexts/**/*.{ts,tsx}',
    './hooks/**/*.{ts,tsx}'
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#f5fbff',
          100: '#e0f3ff',
          200: '#b8e4ff',
          300: '#81cfff',
          400: '#28a2ff',
          500: '#007fe6',
          600: '#0062c2',
          700: '#004d99',
          800: '#003a73',
          900: '#002a52'
        },
        electric: {
          50: '#e6f2ff',
          100: '#b3d9ff',
          200: '#80bfff',
          300: '#4da6ff',
          400: '#1a8cff',
          500: '#0066FF',
          600: '#0052cc',
          700: '#003d99',
          800: '#002966',
          900: '#001433'
        },
        orange: {
          50: '#fff4f0',
          100: '#ffd9cc',
          200: '#ffbfa8',
          300: '#ffa485',
          400: '#ff8a61',
          500: '#FF6B35',
          600: '#cc562a',
          700: '#99401f',
          800: '#662b15',
          900: '#33150a'
        },
        grafit: {
          DEFAULT: '#111111',
          50: '#f8f8f8',
          100: '#e8e8e8',
          200: '#d1d1d1',
          300: '#9e9e9e',
          400: '#6b6b6b',
          500: '#383838',
          600: '#2a2a2a',
          700: '#1c1c1c',
          800: '#141414',
          900: '#111111'
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'sans-serif'],
        satoshi: ['Satoshi', 'Inter', 'sans-serif']
      },
      animation: {
        'fade-in': 'fadeIn 0.6s ease-out',
        'slide-up': 'slideUp 0.6s ease-out',
        'shimmer': 'shimmer 2s linear infinite',
        'float': 'float 3s ease-in-out infinite'
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' }
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' }
        },
        shimmer: {
          '0%': { backgroundPosition: '-1000px 0' },
          '100%': { backgroundPosition: '1000px 0' }
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' }
        }
      }
    }
  },
  plugins: []
};

export default config;
