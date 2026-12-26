/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        emerald: {
          950: '#040F0A',
          900: '#071B12',
          850: '#0B2418',
          800: '#0F2F20',
          700: '#17442E',
          600: '#1F5C3F',
          500: '#2E7D57',
        },
        gold: {
          100: '#FAF3DF',
          200: '#F1E1B3',
          300: '#E5CA84',
          400: '#D4B263',
          500: '#C09A45',
          600: '#9E7B2E',
          700: '#775B1F',
        },
        ivory: {
          50: '#FDFBF6',
          100: '#F8F3E8',
          200: '#EFE7D4',
          300: '#E2D6BC',
        },
        charcoal: {
          900: '#151B18',
          800: '#222A26',
          700: '#37423C',
          600: '#4F5C55',
          500: '#6D7A73',
        },
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'Cinzel', 'Georgia', 'serif'],
        cinzel: ['Cinzel', '"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        gold: '0 10px 40px -12px rgba(212, 178, 99, 0.35)',
        emerald: '0 24px 60px -20px rgba(4, 15, 10, 0.55)',
        card: '0 12px 40px -16px rgba(11, 36, 24, 0.14)',
        'card-hover': '0 24px 55px -16px rgba(11, 36, 24, 0.24)',
      },
      backgroundImage: {
        'emerald-radial':
          'radial-gradient(ellipse at 65% 45%, rgba(23, 68, 46, 0.72) 0%, rgba(7, 27, 18, 0.94) 55%, rgba(4, 15, 10, 1) 100%)',
        'gold-gradient':
          'linear-gradient(135deg, #E8CF8E 0%, #C59E4B 50%, #A98232 100%)',
      },
    },
  },
  plugins: [],
};
