/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#1A1A1A',
        secondary: '#F5F3EF',
        accent: '#C9A961',
        surface: '#2A2A2A',
        'text-main': '#F5F3EF',
        'text-muted': '#A8A8A8',
        border: '#3A3A3A',
        success: '#4CAF50',
        'accent-light': '#D4B976',
      },
      fontFamily: {
        serif: ['Playfair Display', 'Georgia', 'serif'],
        sans: ['DM Sans', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'sans-serif'],
      },
      letterSpacing: {
        tighter: '-0.02em',
      },
      lineHeight: {
        'tight': '1.1',
      },
      boxShadow: {
        'card': '0 4px 24px rgba(0,0,0,0.4)',
        'card-hover': '0 8px 32px rgba(0,0,0,0.5)',
        'gold-glow': '0 0 30px rgba(201,169,97,0.3)',
      },
    },
  },
  plugins: [],
}
