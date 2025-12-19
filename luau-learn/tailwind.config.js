/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{html,js,svelte,ts}'],
  theme: {
    extend: {
      colors: {
        // Duolingo/Brilliant inspired palette (Dark Mode)
        brand: {
          green: '#58cc02', // Success / Main Action
          blue: '#1cb0f6', // Info / Secondary
          yellow: '#ffc800', // Streak / Warning
          red: '#ff4b4b', // Error
          purple: '#ce82ff',
          dark: '#131f24', // Main Background
          card: '#202f36', // Card Background
          text: '#ffffff',
          subtext: '#afb6bd'
        }
      },
      fontFamily: {
        sans: ['Nunito', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        'xl': '1rem',
        '2xl': '1.5rem', // Super rounded
      }
    },
  },
  plugins: [],
}