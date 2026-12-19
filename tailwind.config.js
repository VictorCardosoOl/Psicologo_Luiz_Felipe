/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      screens: {
        '2xl': '1536px',
        '3xl': '1920px',
        '4xl': '2560px',
      },
      container: {
        center: true,
        padding: {
          DEFAULT: '1.25rem',
          sm: '1.5rem',
          md: '2.5rem',
          lg: '3rem',
          xl: '4rem',
          '2xl': '5rem',
          '3xl': '6rem',
          '4xl': '8rem',
        },
        screens: {
          sm: '640px',
          md: '768px',
          lg: '1024px',
          xl: '1280px',
          '2xl': '1536px',
          '3xl': '1920px',
          '4xl': '2560px',
        },
      },
      fontFamily: {
        sans: ['var(--font-base)'],
        serif: ['var(--font-editorial)'],
      },
      colors: {
        background: 'var(--bg-primary)',
        surface: 'var(--bg-secondary)',
        surfaceAlt: 'var(--bg-tertiary)',
        content: 'var(--text-primary)',
        muted: 'var(--text-secondary)',
        faded: 'var(--text-muted)',
        border: 'var(--border-color)',
        // Substituindo Slate por tons Stone/Warm Gray para acolhimento
        stone: {
          50: '#fafaf9',
          100: '#f5f5f4',
          200: '#e7e5e4',
          300: '#d6d3d1',
          400: '#a8a29e',
          500: '#78716c',
          600: '#57534e',
          700: '#44403c',
          800: '#292524',
          900: '#1c1917',
          950: '#0c0a09', // Adicionado tom ultra-dark
        },
        primary: {
          50: '#f0f4f8',
          100: '#d9e2ec',
          200: '#bcccdc',
          300: '#9fb3c8',
          400: '#829ab1',
          500: '#627d98', // Muted Slate Blue
          600: '#486581', // Deep Serene Blue
          700: '#334e68', // Authority
          800: '#243b53', // Dark Luxury
          900: '#102a43', // Midnight
          950: '#061625',
        },
        sage: {
          50: '#f4f7f4',
          100: '#e3ebe3',
          200: '#c5dac5',
          300: '#9cbca0',
          400: '#759e7a',
          500: '#55825b',
          600: '#406645',
          700: '#35523a',
          800: '#2d4231',
          900: '#253629',
        }
      },
      animation: {
        'fade-in-up': 'fadeInUp 0.8s ease-out forwards',
        'blob': 'blob 7s infinite',
      },
      keyframes: {
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        blob: {
          '0%': { transform: 'translate(0px, 0px) scale(1)' },
          '33%': { transform: 'translate(30px, -50px) scale(1.1)' },
          '66%': { transform: 'translate(-20px, 20px) scale(0.9)' },
          '100%': { transform: 'translate(0px, 0px) scale(1)' },
        }
      },
      boxShadow: {
        'soft': '0 10px 40px -10px rgba(0,0,0,0.05)',
        'glow': '0 0 20px rgba(12, 153, 235, 0.3)',
      }
    },
  },
  plugins: [],
}