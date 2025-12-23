/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
      "./app/**/*.{js,ts,jsx,tsx,mdx}",
      "./components/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    theme: {
      extend: {
        colors: {
          taupe: { 700: "#1a1916" },
          espresso: { 950: "#0c0b09" },
          opv: {
            bone: "#ece7df",
            sand: "#b9b0a6",
            gold: "#e2d5c6",
            cream: "#eee6db",
          },
        },
      },
    },
    plugins: [],
  };
  