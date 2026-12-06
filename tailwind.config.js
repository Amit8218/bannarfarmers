/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        sand: {
          50: '#F8FBF5', // Soft Meadow Cream
          100: '#EEF5E8', // Light Herb Sage
          200: '#DAE7D0', // Crisp Sage Border
          300: '#BDD3AE',
          400: '#6B8863', // Muted Moss Olive Text
        },
        gold: {
          100: '#FEF9DC', // Soft Harvest Butter
          200: '#FCEEA6',
          300: '#F4D348', // Bright Sunflower Yellow
          400: '#E6B422', // Signature Harvest Yellow
          500: '#D19B0D',
          600: '#9E7204', // Warm Turmeric Ochre
        },
        noir: {
          800: '#2D5A27', // Primary Organic Green
          900: '#21471D', // Deep Leaf Green
          950: '#153212', // Rich Harvest Evergreen
        },
        emerald: {
          900: '#1B4318',
          950: '#0F2B0D',
        }
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Cinzel', 'Playfair Display', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'Inter', 'sans-serif'],
      },
      letterSpacing: {
        widest: '.2em',
        ultra: '.3em',
      },
      animation: {
        'fade-in': 'fadeIn 0.3s ease-out forwards',
        'slide-up': 'slideUp 0.4s ease-out forwards',
        'slide-down': 'slideDown 0.3s ease-out forwards',
        'pulse-subtle': 'pulseSubtle 3s infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(15px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideDown: {
          '0%': { opacity: '0', transform: 'translateY(-15px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        pulseSubtle: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.85' },
        }
      }
    },
  },
  plugins: [],
}

