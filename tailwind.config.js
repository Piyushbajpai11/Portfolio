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
        background: '#0A0A0A',
        surface: '#141414',
        panel: '#0F172A',
        'text-primary': '#E5E5E5',
        'text-secondary': '#9CA3AF',
        'text-muted': '#6B7280',
        accent: {
          primary: '#6EE7B7',
          secondary: '#22C55E',
          info: '#38BDF8',
        },
        border: '#1F2937',
        'border-light': '#374151',
        danger: '#EF4444',
        warning: '#FACC15',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      animation: {
        'fade-up': 'fade-up 0.6s ease-out',
        'subtle-glow': 'subtle-glow 3s ease-in-out infinite',
        'grid-pulse': 'grid-pulse 8s ease-in-out infinite',
      },
      keyframes: {
        'fade-up': {
          from: {
            opacity: '0',
            transform: 'translateY(20px)',
          },
          to: {
            opacity: '1',
            transform: 'translateY(0)',
          },
        },
        'subtle-glow': {
          '0%, 100%': { opacity: '0.5' },
          '50%': { opacity: '0.8' },
        },
        'grid-pulse': {
          '0%, 100%': { opacity: '0.03' },
          '50%': { opacity: '0.06' },
        },
      },
      backdropBlur: {
        xs: '2px',
      },
    },
  },
  plugins: [],
}

