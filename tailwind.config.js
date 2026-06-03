/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['var(--font-noto)', 'Noto Sans JP', 'sans-serif'],
        display: ['var(--font-playfair)', 'Playfair Display', 'serif'],
      },
      colors: {
        ink: {
          50: '#f5f4f0',
          100: '#e8e5dc',
          200: '#cec9bb',
          300: '#b0a894',
          400: '#948a73',
          500: '#7d7260',
          600: '#665e4f',
          700: '#514b3f',
          800: '#3d3930',
          900: '#2a2720',
          950: '#1a1814',
        },
        gold: {
          400: '#d4a843',
          500: '#c49a2f',
          600: '#a8831e',
        },
      },
    },
  },
  plugins: [],
}
