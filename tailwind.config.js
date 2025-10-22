/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        'epagri-red': '#C8102E',
        'epagri-silver': '#C0C0C0',
        'epagri-dark': '#1a1a1a',
      },
    },
  },
  plugins: [],
}
