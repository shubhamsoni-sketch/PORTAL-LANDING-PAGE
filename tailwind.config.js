/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#00D4AA',
          dark: '#00A882',
          light: '#7FFFDF',
        },
        accent: {
          DEFAULT: '#F5A623',
          light: '#FFD166',
        },
        bg: {
          DEFAULT: '#060E1A',
          card: '#0D1B2E',
          card2: '#091526',
        },
        fg: {
          DEFAULT: '#E8F4FD',
          muted: '#7A9BB5',
          subtle: '#3D5A73',
        },
        danger: '#FF4D6D',
        warning: '#FFB347',
      },
      fontFamily: {
        sans: ['DM Sans', 'sans-serif'],
        serif: ['Fraunces', 'serif'],
      },
      borderRadius: {
        '4xl': '2rem',
        '5xl': '2.5rem',
      },
      boxShadow: {
        'glow-primary': '0 0 30px -8px rgba(0, 212, 170, 0.5)',
        'glow-accent': '0 0 30px -8px rgba(245, 166, 35, 0.4)',
        'glow-sm': '0 0 15px -4px rgba(0, 212, 170, 0.35)',
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'hero-mesh': 'radial-gradient(ellipse 80% 60% at 50% -10%, rgba(0,212,170,0.15) 0%, transparent 60%), radial-gradient(ellipse 60% 40% at 80% 80%, rgba(245,166,35,0.08) 0%, transparent 50%)',
      },
    },
  },
  plugins: [],
};