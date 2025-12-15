/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: 'var(--primary-color)',
        secondary: 'var(--secondary-color)',
        accent: 'var(--accent)',
        'dark-bg': 'var(--dark-bg)',
        'dark-secondary': 'var(--dark-secondary)',
        'text-primary': 'var(--text-primary)',
        'text-secondary': 'var(--text-secondary)',
        'border-color': 'var(--border-color)',
      },
      backgroundImage: {
        'gradient-primary': 'linear-gradient(135deg, var(--primary-color), var(--secondary-color))',
        'gradient-accent': 'linear-gradient(135deg, var(--primary-color), var(--accent))',
      },
    },
  },
  plugins: [],
}

