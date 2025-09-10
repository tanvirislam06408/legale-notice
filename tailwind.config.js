/** @type {import('tailwindcss').Config} */
export default {
   content: ["./src//*.{html,js}"],
   theme: {
     extend: {
       colors: {
         clifford: '#da373d', // Custom red color
         'bt-color': 'rgba(182, 140, 90, 1)', // Custom rgba color
       },
     },
   },
   plugins: [],
}