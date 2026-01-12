/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'app-border': "hsl(var(--border))",
        'app-background': "hsl(var(--background))",
        'app-foreground': "hsl(var(--foreground))",
        'app-card': "hsl(var(--card))",
        'app-primary': "hsl(var(--primary))",
        'app-primary-foreground': "hsl(var(--primary-foreground))",
      },
      keyframes: {
        'float': {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        'pulse-subtle': {
          '0%, 100%': { opacity: 1 },
          '50%': { opacity: 0.8 },
        },
        'fade-in': {
          from: { opacity: 0, transform: 'translateY(20px)' },
          to: { opacity: 1, transform: 'translateY(0px)' },
        },
        meteor: {
          '0%': {
            opacity: 1,
            // Keeping fixed angle, but the starting position is now random
            transform: 'rotate(215deg) translate(1000px)',
          },
          '70%': {
            opacity: 1,
          },
          '100%': {
            opacity: 0,
            // FIX: Increase translation distance to ensure it leaves the viewport
            transform: 'rotate(215deg) translate(-1000px)',
          },
        },
        bounce: {
          '0%': { transform: 'translateY(-50%)' },
          '25%': { transform: 'translateY(0) scaleY(1)' },
          '40%': { transform: 'translateY(-40%)' },
          '55%': { transform: 'translateY(0) scaleY(1)' },
          '65%': { transform: 'translateY(-20%)' },
          '75%': { transform: 'translateY(0) scaleY(1)' },
          '85%': { transform: 'translateY(-5%)' },
          '100%': { transform: 'translateY(0)' },
        },
      },

    },
    animation: {
      'float': 'float 6s ease-in-out infinite',
      'pulse-subtle': 'pulse-subtle 4s ease-in-out infinite',
      'fade-in': 'fade-in 0.7s ease-out forwards',
      'fade-in-delay-1': 'fade-in 0.7s ease-out 0.2s forwards',
      'fade-in-delay-2': 'fade-in 0.7s ease-out 0.4s forwards',
      'fade-in-delay-3': 'fade-in 0.7s ease-out 0.6s forwards',
      'fade-in-delay-4': 'fade-in 0.7s ease-out 0.8s forwards',
      'meteor': 'meteor 5s linear infinite',
      'bounce': 'bounce 2s ease-in-out infinite',
    }
  },
  plugins: []
}