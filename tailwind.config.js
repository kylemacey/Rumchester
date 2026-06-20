/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#1d1812",
        molasses: "#3a2417",
        bottle: "#173d32",
        river: "#2d5d6a",
        rum: "#c6792c",
        cane: "#f6e4bb",
        hibiscus: "#d85a47",
        parchment: "#f2ddaf",
      },
      fontFamily: {
        display: ["Georgia", "Cambria", "Times New Roman", "serif"],
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      boxShadow: {
        warm: "0 20px 60px rgba(58, 36, 23, 0.22)",
      },
    },
  },
  plugins: [],
};
