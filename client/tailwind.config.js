import typography from '@tailwindcss/typography';

export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Satoshi', 'Inter', 'system-ui', 'sans-serif']
      },
      colors: {
        surface: {
          900: '#04060E',
          800: '#0F172A',
          700: '#141A2A',
          600: '#17263A'
        },
        accent: {
          blue: '#66B2FF',
          violet: '#B48DFF',
          cyan: '#5EEAD4',
          rose: '#FF8BA7',
          slate: '#8BA9FF'
        }
      },
      boxShadow: {
        glow: '0 30px 90px rgba(102, 178, 255, 0.18)',
        soft: '0 18px 45px rgba(0, 0, 0, 0.14)'
      },
      backgroundImage: {
        'aurora-light': 'radial-gradient(circle at top left, rgba(102,178,255,0.22), transparent 38%), radial-gradient(circle at bottom right, rgba(180,141,255,0.18), transparent 30%)',
        'aurora-dark': 'radial-gradient(circle at top left, rgba(102,178,255,0.12), transparent 40%), radial-gradient(circle at bottom right, rgba(180,141,255,0.1), transparent 38%)'
      }
    }
  },
  plugins: [typography]
};
