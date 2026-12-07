/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: '#101C2C',
          950: '#0A1420',
          900: '#101C2C',
          800: '#16263A',
          700: '#1C3049',
        },
        slateblue: {
          DEFAULT: '#285B75',
          light: '#3A7291',
          dark: '#1E4358',
        },
        teal: {
          brand: '#24B8A6',
          soft: '#5ED4C5',
          deep: '#188A7C',
        },
        mist: '#E9EDF0',
      },
      fontFamily: {
        display: ['Sora', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
      },
      spacing: {
        18: '4.5rem',
        22: '5.5rem',
      },
      backgroundImage: {
        'hero-radial':
          'radial-gradient(ellipse 80% 60% at 70% 20%, rgba(40,91,117,0.55), transparent 60%), radial-gradient(ellipse 60% 50% at 20% 80%, rgba(36,184,166,0.12), transparent 60%)',
      },
    },
  },
  plugins: [],
};
