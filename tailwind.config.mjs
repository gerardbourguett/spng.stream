/** @type {import('tailwindcss').Config} */
export default {
  content: ["./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}"],
  theme: {
    extend: {
      fontFamily: {
        inter: ["Inter", "system-ui", "sans-serif"],
      },
      colors: {
        lime: "#9AFF00",
        "lime-dark": "#7ACC00",
      },
      animation: {
        "slide-in": "slideIn 0.6s ease-out",
      },
    },
  },
  plugins: [],
};
