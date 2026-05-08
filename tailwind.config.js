/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  safelist: [
    // Dynamic color classes used in the form
    { pattern: /^(bg|text|border|ring|from|to)-(violet|sky|rose|amber)-(50|100|200|300|400|500|600|700)$/ },
    { pattern: /^focus:(ring|border)-(violet|sky|rose|amber)-(100|400|500)$/ },
    { pattern: /^focus:ring-(violet|sky|rose|amber)-100$/ },
    { pattern: /^hover:(from|to)-(violet|sky|rose|amber)-(600|700)$/ },
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}
