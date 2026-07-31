/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          darkGreen: '#004A56', // Düymələrdəki və loqodakı tünd göy-yaşıl ton
          lightBlue: '#4EC3E0', // Loqonun xarici dairəsi
          bgLight: '#F4FAFB',   // Səhifənin bəzi yerlərindəki yumşaq arxa plan
        }
      },
      fontFamily: {
        sans: ['Inter', 'Montserrat', 'sans-serif'],
        display: ['Playfair Display', 'serif'],
      }
    },
  },
  plugins: [],
}