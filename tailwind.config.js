/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
        display: ['"Space Grotesk"', '"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
      },
      colors: {
        obsidian: {
          950: '#050711',
          900: '#090E20',
          850: '#0E152E',
          800: '#151F40',
        },
        royal: '#5271FF',
        indigoX: {
          400: '#7B93FF',
          500: '#5271FF',
          600: '#425CE6',
        },
        violetX: {
          400: '#A78BFA',
          500: '#8B5CF6',
        },
        skyX: {
          300: '#7EE8FF',
          400: '#42D9FF',
          500: '#06B6D4',
        },
        goldX: {
          200: '#F5E8C8',
          300: '#E5CFA0',
          400: '#D4B47B',
          500: '#B89456',
        },
      },
      opacity: {
        7: '0.07',
        8: '0.08',
        12: '0.12',
        14: '0.14',
        18: '0.18',
        22: '0.22',
        24: '0.24',
        28: '0.28',
        32: '0.32',
      },
    },
  },
  plugins: [],
};
