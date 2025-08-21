/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#f8faf9',
          100: '#f1f5f2',
          200: '#dfe8e1',
          300: '#c3d4c6',
          400: '#9caf88',
          500: '#7a8f6e',
          600: '#5f7257',
          700: '#4d5d47',
          800: '#3f4c3b',
          900: '#2c3e35',
        },
        cream: '#faf9f6',
        sage: '#9caf88',
        charcoal: '#2c3e35',
      },
      fontFamily: {
        sans: ['Avenir', 'system-ui', 'sans-serif'],
        serif: ['Crimson Text', 'serif'],
      },
      spacing: {
        '18': '4.5rem',
        '88': '22rem',
      },
    },
  },
  plugins: [],
}