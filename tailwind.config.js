/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          950: '#020617',
          900: '#07111f',
          800: '#0f1d33'
        },
        emeraldGlow: '#34d399',
        cyanGlow: '#22d3ee'
      },
      boxShadow: {
        glow: '0 0 45px rgba(34, 211, 238, 0.18)',
        emerald: '0 0 35px rgba(52, 211, 153, 0.2)'
      },
      animation: {
        blob: 'blob 12s infinite ease-in-out',
        float: 'float 7s infinite ease-in-out'
      },
      keyframes: {
        blob: {
          '0%, 100%': { transform: 'translate(0, 0) scale(1)' },
          '33%': { transform: 'translate(28px, -36px) scale(1.08)' },
          '66%': { transform: 'translate(-24px, 28px) scale(0.95)' }
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-12px)' }
        }
      }
    },
  },
  plugins: [],
};
