/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        heading: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        sans: ['"Inter"', 'system-ui', 'sans-serif'],
      },
      colors: {
        keva: {
          mint: '#55B386',
          'mint-hover': '#439A70',
          deep: '#133A2E',
          'deep-grad': '#1B4D3E',
          'deep-dark': '#0E2B22',
          blue: '#469AE0',
          'sky-soft': '#EBF5FC',
          canvas: '#F3F8FB',
          yellow: '#FCE055',
          charcoal: '#444444',
          muted: '#6B7280',
          surface: '#F7FBF9',
        },
      },
      keyframes: {
        'float-slow': {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-7px)' },
        },
        'pulse-ring': {
          '0%': { transform: 'scale(1)', opacity: '0.6' },
          '100%': { transform: 'scale(1.55)', opacity: '0' },
        },
      },
      animation: {
        'float-slow': 'float-slow 5s ease-in-out infinite',
        'pulse-ring': 'pulse-ring 2.2s cubic-bezier(0.23, 1, 0.32, 1) infinite',
        'spin-slow': 'spin 18s linear infinite',
      },
    },
  },
  plugins: [],
};
