/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        stellar: {
          purple: '#7B3FE4',
          blue: '#00A7E1',
          green: '#0FE29C',
        }
      }
    },
  },
  plugins: [],
}

