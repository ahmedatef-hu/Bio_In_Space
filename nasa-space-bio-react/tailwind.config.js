/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#6c63ff',
        'primary-dark': '#5649e6',
        secondary: '#00b4d8',
        dark: '#0b0f1a',
        darker: '#070b16',
        light: '#f8f9fa',
        'gray-custom': '#6c757d',
        success: '#2ecc71',
        warning: '#f39c12',
        danger: '#e74c3c',
      },
      fontFamily: {
        primary: ['Roboto', 'sans-serif'],
        heading: ['Orbitron', 'sans-serif'],
      },
      borderRadius: {
        'custom': '12px',
      },
      boxShadow: {
        'custom': '0 10px 30px rgba(0, 0, 0, 0.2)',
      },
      backgroundImage: {
        'gradient-primary': 'linear-gradient(135deg, #6c63ff, #00b4d8)',
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'pulse-custom': 'pulse-custom 2s infinite',
        'twinkle': 'twinkle 2s infinite alternate',
        'fade-in': 'fadeIn 0.3s ease-out',
        'fade-in-up': 'fadeInUp 0.6s ease forwards',
        'shooting': 'shooting 0.8s linear',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-15px)' },
        },
        'pulse-custom': {
          '0%': { boxShadow: '0 0 0 0 rgba(108, 99, 255, 0.7)' },
          '70%': { boxShadow: '0 0 0 15px rgba(108, 99, 255, 0)' },
          '100%': { boxShadow: '0 0 0 0 rgba(108, 99, 255, 0)' },
        },
        twinkle: {
          'from': { opacity: '0.2' },
          'to': { opacity: '1' },
        },
        fadeIn: {
          'from': { opacity: '0', transform: 'translateY(10px)' },
          'to': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeInUp: {
          'from': { opacity: '0', transform: 'translateY(30px)' },
          'to': { opacity: '1', transform: 'translateY(0)' },
        },
        shooting: {
          '0%': { transform: 'translateX(0) rotate(var(--angle, 0))', opacity: '1' },
          '100%': { transform: 'translateX(-1000px) rotate(var(--angle, 0))', opacity: '0' },
        },
      },
    },
  },
  plugins: [],
}
