/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'retro-green': '#00ff41',
        'retro-dark': '#0a0e27',
        'retro-darker': '#050714',
        'neon-pink': '#ff006e',
        'neon-blue': '#00d9ff',
      },
      fontFamily: {
        'retro': ['"Press Start 2P"', 'monospace'],
        'mono': ['monospace'],
      },
    },
  },
  plugins: [],
}



