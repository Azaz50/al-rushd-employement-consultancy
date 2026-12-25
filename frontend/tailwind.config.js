/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,jsx}',
    './components/**/*.{js,jsx}',
    './data/**/*.{js,jsx}',
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          50: '#f0f5fa',
          100: '#dbe7f3',
          200: '#b9cfe4',
          300: '#8aaad0',
          400: '#5a82b7',
          500: '#3a649f',
          600: '#2c4f83',
          700: '#25406a',
          800: '#1f3355',
          900: '#16243c',
          950: '#0b1526',
        },
        teal: {
          400: '#2dd4bf',
          500: '#14b8a6',
          600: '#0d9488',
        },
        gold: {
          300: '#f5d78e',
          400: '#eec25f',
          500: '#dfaa35',
          600: '#c18d22',
        },
      },
      fontFamily: {
        sans: ['var(--font-sans)', 'system-ui', 'sans-serif'],
        display: ['var(--font-display)', 'var(--font-sans)', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        glow: '0 0 24px rgba(20, 184, 166, 0.35)',
        'glow-gold': '0 0 24px rgba(223, 170, 53, 0.35)',
        glass: '0 8px 32px rgba(11, 21, 38, 0.18)',
      },
      backgroundImage: {
        'hero-radial':
          'radial-gradient(ellipse 80% 60% at 50% -10%, rgba(45, 212, 191, 0.18), transparent), radial-gradient(ellipse 60% 50% at 85% 110%, rgba(223, 170, 53, 0.12), transparent)',
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-12px)' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.5s ease-out both',
        float: 'float 5s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
