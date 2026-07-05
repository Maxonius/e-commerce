/** @type {import('tailwindcss').Config} */

const colors = require('tailwindcss/colors')

const constants = {
  red: '#FF4A55',
  green: '#00A389',
  black: '#22242C',
  white: '#ffffff',
  gray: '#8E8EA1',
  blue: '#3396ff',
  'light-gray': '#F5F5F5',
  'light-blue': '#99caff',
  'beige': '#F5F5DC',
  'dark-blue': '#0000E8'
}

module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./**/*.scss", 
  ],
  theme: {
    colors: {
      transparent: colors.transparent,
      ...constants
    },
    extend: {},
  },
  plugins: [],
}

