/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,ts,tsx,vue,svelte}'],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: '#0B2A4A',
          light: '#113861',
        },
        brand: {
          red: '#FD121E',
        },
        ink: '#1A1A1A',
        mist: '#F4F6F8',
      },
      fontFamily: {
        sans: ['Manrope', 'system-ui', 'sans-serif'],
      },
      maxWidth: {
        '7xl': '80rem',
      },
    },
  },
  plugins: [],
};
