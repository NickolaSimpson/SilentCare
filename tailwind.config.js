/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // Optional custom colors (match your design)
        "indigo-600": "#4f46e5",
        "indigo-50": "#eef2ff",
        "purple-50": "#f5f3ff",
        "blue-50": "#eff6ff",
      },
    },
  },
  plugins: [],
};
