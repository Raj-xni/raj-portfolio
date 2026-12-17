/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        bg: '#0a0a0a',
        panel: '#141414',
        pill: '#2a2a2a',
        divider: '#d9d9d9',
        placeholder: '#dcdcdc',
      },
      fontFamily: {
        pixel: ['"Bitcount Grid Single"', 'monospace'],
        logo: ['Audiowide', 'monospace'],
        body: ['Inter', 'Helvetica Neue', 'Arial', 'sans-serif'],
      },
      borderRadius: {
        card: '16px',
        pcard: '44px',
      },
    },
  },
  plugins: [],
};
