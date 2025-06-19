/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        'brand-dark': '#0D1117',
        primary: '#32CD32', // LimeGreen, as per the design
        'brand-red': '#DC2626', // red-600
      },
    },
  },
  plugins: [],
} 