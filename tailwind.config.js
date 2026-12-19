/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        bg: '#0a0a0a',
        panel: '#141414',
        // Flat fallback only (e.g. non-blur contexts). The real nav/pill in
        // Figma is translucent + backdrop-blurred, not a flat fill — see
        // the GLASS_* style constants in src/lib/styles.js.
        pill: '#2a2a2a',
        divider: '#d9d9d9',
        placeholder: '#dcdcdc',
      },
      fontFamily: {
        // @fontsource-variable/bitcount-grid-single registers the
        // variable font under this exact family name.
        pixel: ['"Bitcount Grid Single Variable"', 'monospace'],
        logo: ['Audiowide', 'monospace'],
        body: ['Inter', 'Helvetica Neue', 'Arial', 'sans-serif'],
      },
      borderRadius: {
        card: '16px',
        pcard: '44px',
        nav: '20px',
      },
    },
  },
  plugins: [],
};
