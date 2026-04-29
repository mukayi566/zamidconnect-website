/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        navy: { DEFAULT: '#0A0E27', 50: '#F0F4FF', 100: '#E0E8FF', 900: '#050812' },
        teal: { DEFAULT: '#00C9B1', dark: '#00A896', light: '#7FFFEF' },
        gold: { DEFAULT: '#FFC107', dark: '#E6AC00' },
        zamgreen: { DEFAULT: '#1B5E20', light: '#00E676' },
      },
      fontFamily: {
        display: ['"DM Serif Display"', 'Georgia', 'serif'],
        body: ['"DM Sans"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', '"Fira Code"', 'monospace'],
      },
      backgroundImage: {
        'grid-pattern': 'linear-gradient(rgba(0,201,177,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(0,201,177,0.05) 1px, transparent 1px)',
      },
      backgroundSize: {
        'grid': '40px 40px',
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'pulse-slow': 'pulse 3s ease-in-out infinite',
        'slide-up': 'slideUp 0.6s ease-out',
        'fade-in': 'fadeIn 0.5s ease-out',
        'glow': 'glow 2s ease-in-out infinite',
      },
      keyframes: {
        float: { '0%,100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-12px)' } },
        slideUp: { from: { opacity: '0', transform: 'translateY(24px)' }, to: { opacity: '1', transform: 'translateY(0)' } },
        fadeIn: { from: { opacity: '0' }, to: { opacity: '1' } },
        glow: { '0%,100%': { boxShadow: '0 0 20px rgba(0,201,177,0.3)' }, '50%': { boxShadow: '0 0 40px rgba(0,201,177,0.6)' } },
      },
    },
  },
  plugins: [],
}
