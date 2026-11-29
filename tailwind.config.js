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
        "main": "#faf0ca",
        "primary": "#FF4422",
        "secondary": "#FDFDFD",
        "accent": "#C8ED00"
      },
      textColor: {
        "main-color": "#0d3b66",
        "second-color": "#FDFDFD",
        "accent-color": "#C8ED00",
      },
      borderColor: {
        "primary": "#FF4422",
        "accent": "#C8ED00"
      }
    },
  },
  plugins: [],
}

