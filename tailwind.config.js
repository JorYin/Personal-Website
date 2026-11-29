/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        "Karantina": ["Karantina", "sans-serif"],
        "Kay-Pho-Du": ["Kay Pho Du", "serif"]
      },
      backgroundColor: {
        "primary": "#f0ebd8",
        "secondary": "#0d3b66",
      },
      textColor: {
        "primary": "#0d3b66",
        "secondary": "#f0ebd8",
      },
      borderColor: {
        "primary": "#0d3b66",
        "secondary": "#f0ebd8"
      }
    },
  },
  plugins: [],
}

