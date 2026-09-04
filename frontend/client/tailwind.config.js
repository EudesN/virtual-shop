/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Deep darks — richer than before
        midnight: {
          DEFAULT: '#1A1412',
          warm: '#241E1C',
          soft: '#2C2523',
        },
        walnut: {
          DEFAULT: '#4A413C',
          dark: '#2C2523',
          deep: '#1C1917',
          light: '#5D524C',
        },
        // Warm accent — hero color
        amber: {
          DEFAULT: '#BB6C43',
          light: '#C8906D',
          hover: '#A55B34',
          glow: '#D4845A',
        },
        // Luxury gold accent — new
        gold: {
          DEFAULT: '#C9A96E',
          light: '#DCC48F',
          dark: '#A8873F',
          muted: '#B59B62',
        },
        terracotta: {
          DEFAULT: '#BC6C50',
          dark: '#5A2F25',
          soft: '#DDAD9C',
        },
        sand: {
          DEFAULT: '#CCB499',
          light: '#E5D8CA',
          taupe: '#997E67',
          stone: '#CCBEB1',
        },
        cream: {
          DEFAULT: '#F7F3EE',
          warm: '#F3EFEA',
          dark: '#EAE5DF',
          porcelain: '#EBEFEE',
          apricot: '#FFDBBB',
        },
        teal: {
          DEFAULT: '#304C53',
          light: '#AFE0E7',
          muted: '#3D5F67',
        },
        primary: '#BB6C43',
      },
      fontFamily: {
        sans: ['"Bricolage Grotesque"', 'sans-serif'],
        display: ['"Fraunces"', 'serif'],
        serif: ['"Cormorant"', 'serif'],
        editorial: ['"Fraunces"', 'serif'],
      },
      fontSize: {
        'hero': ['clamp(3rem, 8vw, 6.5rem)', { lineHeight: '0.9', letterSpacing: '-0.03em', fontWeight: '800' }],
        'section': ['clamp(1.75rem, 4vw, 3rem)', { lineHeight: '1.1', letterSpacing: '-0.02em', fontWeight: '700' }],
      },
      borderRadius: {
        '2xl': '1rem',
        '3xl': '1.5rem',
        '4xl': '2rem',
      },
      keyframes: {
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        scaleReveal: {
          '0%': { opacity: '0', transform: 'scale(0.95)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        slideDown: {
          '0%': { opacity: '0', transform: 'translateY(-16px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideInLeft: {
          '0%': { opacity: '0', transform: 'translateX(-32px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        slideInRight: {
          '0%': { opacity: '0', transform: 'translateX(32px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        shimmerGold: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-6px)' },
        },
        pulseGlow: {
          '0%, 100%': { boxShadow: '0 0 0 0 rgba(201, 169, 110, 0)' },
          '50%': { boxShadow: '0 0 20px 4px rgba(201, 169, 110, 0.15)' },
        },
      },
      animation: {
        'fade-in-up': 'fadeInUp 0.7s cubic-bezier(0.22, 1, 0.36, 1) both',
        'fade-in': 'fadeIn 0.5s ease both',
        'scale-reveal': 'scaleReveal 0.6s cubic-bezier(0.22, 1, 0.36, 1) both',
        'slide-down': 'slideDown 0.5s cubic-bezier(0.22, 1, 0.36, 1) both',
        'slide-left': 'slideInLeft 0.7s cubic-bezier(0.22, 1, 0.36, 1) both',
        'slide-right': 'slideInRight 0.7s cubic-bezier(0.22, 1, 0.36, 1) both',
        'shimmer': 'shimmerGold 3s linear infinite',
        'float': 'float 4s ease-in-out infinite',
        'pulse-glow': 'pulseGlow 3s ease-in-out infinite',
      },
      backgroundImage: {
        'grain': "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.04'/%3E%3C/svg%3E\")",
        'warm-radial': 'radial-gradient(ellipse at 30% 20%, rgba(201, 169, 110, 0.08) 0%, transparent 60%)',
        'hero-glow': 'radial-gradient(ellipse at 50% 80%, rgba(187, 108, 67, 0.12) 0%, transparent 50%)',
        'dark-gradient': 'linear-gradient(180deg, #1A1412 0%, #241E1C 50%, #2C2523 100%)',
      },
      boxShadow: {
        'warm': '0 4px 20px -2px rgba(26, 20, 18, 0.08), 0 2px 8px -2px rgba(187, 108, 67, 0.06)',
        'warm-lg': '0 8px 32px -4px rgba(26, 20, 18, 0.12), 0 4px 16px -4px rgba(187, 108, 67, 0.08)',
        'warm-xl': '0 16px 48px -8px rgba(26, 20, 18, 0.16), 0 8px 24px -6px rgba(187, 108, 67, 0.1)',
        'gold': '0 4px 16px -2px rgba(201, 169, 110, 0.2)',
        'inner-warm': 'inset 0 2px 8px rgba(26, 20, 18, 0.04)',
      },
    },
  },
  plugins: [],
}