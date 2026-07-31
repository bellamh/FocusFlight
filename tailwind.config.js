/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
    "./hooks/**/*.{js,ts,jsx,tsx}",
    "./lib/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        "ff-icy": "var(--ff-icy)",
        "ff-cornflower": "var(--ff-cornflower)",
        "ff-persian": "var(--ff-persian)",
        "ff-dusk": "var(--ff-dusk)",
        "ff-deep": "var(--ff-deep)",

        accent: "var(--accent)",
        "accent-strong": "var(--accent-strong)",
        surface: "var(--surface)",
        muted: "var(--muted)",
        text: "var(--text)",
      },
    },
  },
  plugins: [],
};
