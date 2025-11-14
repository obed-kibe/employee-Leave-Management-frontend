// tailwind.config.js - FINAL VERSION
/** @type {import('tailwindcss').Config} */
export default {
  // CRITICAL: Ensure 'content' covers all files using Tailwind classes
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {},
  },
  // Daisy UI configuration
  plugins: [require("daisyui")],
  daisyui: {
    themes: ["corporate"], // Use the theme we set in Layout.tsx
  },
}