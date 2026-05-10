/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        gold: { DEFAULT: '#f59e0b', light: '#fbbf24', dark: '#d97706' },
        dark: { DEFAULT: '#0a0a0a', card: '#111111', surface: '#161616', border: 'rgba(255,255,255,0.08)' },
      },
      fontFamily: {
        serif: ['Playfair Display', 'serif'],
        sans: ['Inter', 'sans-serif'],
      },
      animation: {
        'float': 'float 3s ease-in-out infinite',
        'pulse-gold': 'pulse-gold 2s infinite',
        'spin-slow': 'spin-slow 8s linear infinite',
        'fade-in': 'fadeIn 0.5s ease-in-out',
        'slide-up': 'slideUp 0.5s ease-out',
      },
      keyframes: {
        float: { '0%,100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-10px)' } },
        fadeIn: { '0%': { opacity: '0' }, '100%': { opacity: '1' } },
        slideUp: { '0%': { opacity: '0', transform: 'translateY(20px)' }, '100%': { opacity: '1', transform: 'translateY(0)' } },
      },
      backgroundImage: {
        'gold-gradient': 'linear-gradient(135deg, #f59e0b, #d97706)',
        'orange-gradient': 'linear-gradient(135deg, #f97316, #ea580c)',
        'dark-gradient': 'linear-gradient(135deg, #0a0a0a, #1a1a1a)',
      },
    },
  },
  plugins: [],
};
