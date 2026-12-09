/** @type {import('tailwindcss').Config} */

/*
 * Tokens de design da loja.
 * Os nomes (ink, brand, surface, line, pix) são usados em todo o projeto:
 * trocar os valores aqui muda o visual de todas as páginas de uma vez.
 *
 * Conceito: "ateliê". Preto-café no lugar do preto puro, couro conhaque como
 * destaque, pedra para superfícies e tipografia Didone (Bodoni) nos títulos.
 */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    container: {
      center: true,
      padding: { DEFAULT: '1rem', sm: '1.5rem', lg: '2rem' },
      screens: { '2xl': '1320px' },
    },
    extend: {
      colors: {
        ink: {
          DEFAULT: '#1A1411', // preto-café (texto principal, botões escuros, rodapé)
          soft: '#3B2F27',
          muted: '#7A6D62',
        },
        line: '#E2DAD0',
        surface: '#EFEAE3', // pedra (painéis e faixas)
        brand: {
          50: '#F6EEE7',
          100: '#EBDCCD',
          200: '#D9BFA4',
          400: '#A9744B',
          DEFAULT: '#8B5A36', // couro conhaque (etiquetas, destaques pequenos)
          600: '#6F4527',
          700: '#573520',
        },
        pix: '#4E7A5B',
      },
      fontFamily: {
        sans: ['"Instrument Sans"', 'system-ui', 'sans-serif'],
        display: ['"Bodoni Moda"', 'Didot', 'Georgia', 'serif'],
      },
      boxShadow: {
        card: '0 1px 2px rgba(26,20,17,.05), 0 8px 24px -12px rgba(26,20,17,.18)',
        pop: '0 24px 56px -16px rgba(26,20,17,.35)',
      },
      keyframes: {
        'fade-in': { from: { opacity: 0 }, to: { opacity: 1 } },
        'slide-in-right': { from: { transform: 'translateX(100%)' }, to: { transform: 'translateX(0)' } },
        'slide-in-left': { from: { transform: 'translateX(-100%)' }, to: { transform: 'translateX(0)' } },
        'slide-up': { from: { opacity: 0, transform: 'translateY(12px)' }, to: { opacity: 1, transform: 'translateY(0)' } },
      },
      animation: {
        'fade-in': 'fade-in .25s ease-out both',
        'slide-in-right': 'slide-in-right .3s cubic-bezier(.22,1,.36,1) both',
        'slide-in-left': 'slide-in-left .3s cubic-bezier(.22,1,.36,1) both',
        'slide-up': 'slide-up .35s cubic-bezier(.22,1,.36,1) both',
      },
    },
  },
  plugins: [],
}
