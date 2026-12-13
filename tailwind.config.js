/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Navy scale (fondo oscuro)
        navy: {
          950: '#070D24',
          900: '#0A1230',
          800: '#0D1A40',
          700: '#14224F',
        },
        // Alianza blue (primario)
        alianza: '#0B3A8F',
        bright: '#1456C8',
        // Sky blue (acentos)
        sky: '#8FB4FF',
        'sky-soft': '#C9DAFF',
        // Ivory (única banda clara)
        ivory: '#F4F6FB',
        ink: '#0A1230',
        // Borde
        border: 'rgba(255,255,255,0.13)',
        muted: 'rgba(255,255,255,0.74)',
        // Stripe gradient (franja azul/blanco)
        stripe: 'linear-gradient(90deg, #1456C8 0 50%, #fff 50% 100%)',
      },
      fontFamily: {
        display: ['"Barlow Condensed"', 'sans-serif'],
        sans: ['Barlow', 'system-ui', 'sans-serif'],
        body: ['Barlow', 'sans-serif'],
      },
      fontSize: {
        // Escala fluida con clamp() según maqueta
        'display-xl': 'clamp(2.8rem, min(6.8vw, 11.4vh), 6.6rem)',
        'display-lg': 'clamp(2.3rem, min(4.8vw, 8.4vh), 4.4rem)',
        'h2': 'clamp(2.3rem, min(4.8vw, 8.4vh), 4.4rem)',
        'h3': 'clamp(1.5rem, 3vw, 2rem)',
        'body': 'clamp(1rem, 1.5vh + 0.4rem, 1.15rem)',
        'small': 'clamp(0.875rem, 1vw, 1rem)',
        'eyebrow': '14px',
      },
      spacing: {
        // Espaciado de secciones según maqueta
        'wrap': '1320px',
        'pad': '32px',
        'nav-h': '76px',
      },
      borderRadius: {
        'base': '12px',
        'card': '20px',
      },
      boxShadow: {
        'sm': '0 1px 2px rgba(0,0,0,0.1)',
        'md': '0 4px 6px rgba(0,0,0,0.1), 0 2px 4px rgba(0,0,0,0.06)',
        'lg': '0 10px 15px rgba(0,0,0,0.1), 0 4px 6px rgba(0,0,0,0.05)',
      },
      transitionDuration: {
        '200': '200ms',
        '400': '400ms',
        '700': '700ms',
      },
      transitionTimingFunction: {
        'custom': 'cubic-bezier(0.2, 0.7, 0.2, 1)',
      },
    },
  },
  plugins: [],
}
