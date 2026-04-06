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
        midnight: {
          DEFAULT: '#1e1b4b',
          dark: '#0f0e2e',
          light: '#312e81',
        },
        slate: {
          DEFAULT: '#64748b',
          light: '#94a3b8',
          muted: '#cbd5e1',
        },
        ivory: {
          DEFAULT: '#fafaf9',
          dark: '#f5f5f4',
        },
        coral: {
          DEFAULT: '#e85d4c',
          light: '#f07568',
          dark: '#c9453b',
        },
        foreground: '#1e1b4b',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        display: ['Playfair Display', 'serif'],
      },
      borderRadius: {
        '2xl': '1rem',
        '3xl': '1.5rem',
        '4xl': '2rem',
      },
      animation: {
        'underline-grow': 'underlineGrow 1.4s cubic-bezier(0.22, 1, 0.36, 1) 0.6s forwards',
        'arrow-bounce': 'arrowBounce 2s ease-in-out infinite',
        'coral-pulse': 'coralPulse 2.5s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};