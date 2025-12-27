/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#0ea5e9',
        secondary: '#d4af37',
        dark: '#02040a',
        'dark-paper': '#0f111a',
      },
      fontFamily: {
        display: ['Playfair Display', 'serif'],
        body: ['Manrope', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      backdropBlur: {
        'xl': '24px',
      },
      boxShadow: {
        'glow-blue': '0 0 30px -5px rgba(14, 165, 233, 0.3)',
        'glow-gold': '0 0 15px -3px rgba(234, 179, 8, 0.2)',
      },
    },
  },
  plugins: [],
}
