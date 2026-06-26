/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#2596BE',
          dark: '#1d7a9c',
          light: '#e8f4f9',
        },
        accent: '#111111',
        'gray-text': '#444444',
        'light-gray': '#F5F7F9',
      },
      fontFamily: {
        sans: ['Geist', 'Inter', 'ui-sans-serif', 'system-ui', '-apple-system', 'sans-serif'],
      },
      borderRadius: {
        'xl': '18px',
        '2xl': '24px',
      },
      boxShadow: {
        soft: '0 8px 30px rgba(17, 17, 17, 0.06)',
        card: '0 4px 20px rgba(37, 150, 190, 0.08)',
      },
    },
  },
  plugins: [],
}