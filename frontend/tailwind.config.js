import { colorTokens } from './tailwind.colors.js';

/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: colorTokens,
    },
  },
  plugins: [
    require('@tailwindcss/typography'),
  ],
}
