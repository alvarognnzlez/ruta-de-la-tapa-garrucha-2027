module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx}',
    './src/components/**/*.{js,ts,jsx,tsx}',
    './src/app/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        'primary': '#002366',
        'primary-dark': '#001a4d',
        'primary-light': '#0047ab',
        // Amarillo dorado andaluz — reemplaza el rojo anterior
        'secondary': '#C9A84C',
        'secondary-light': '#dfc06e',
        'secondary-dark': '#a8873a',
        'neutral': '#faf8f4',
        'accent': '#F4A460',
        'text-dark': '#1a1a1a',
        'text-light': '#666666',
      },
      fontFamily: {
        'display': ['"Playfair Display"', 'serif'],
        'body': ['"Playfair Display"', 'serif'],
        'accent': ['Montserrat', 'sans-serif'],
      },
      backgroundImage: {
        'gradient-primary': 'linear-gradient(135deg, #002366 0%, #0047ab 100%)',
        'gradient-warm': 'linear-gradient(135deg, #C9A84C 0%, #dfc06e 100%)',
        // Azulejo andaluz SVG — patrón geométrico azul/blanco
        'azulejo': `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='80' height='80' viewBox='0 0 80 80'%3E%3Crect width='80' height='80' fill='%23ffffff'/%3E%3Crect x='0' y='0' width='40' height='40' fill='%23ffffff' stroke='%23003580' stroke-width='1'/%3E%3Crect x='40' y='40' width='40' height='40' fill='%23ffffff' stroke='%23003580' stroke-width='1'/%3E%3Ccircle cx='20' cy='20' r='12' fill='none' stroke='%23003580' stroke-width='1.5'/%3E%3Ccircle cx='60' cy='60' r='12' fill='none' stroke='%23003580' stroke-width='1.5'/%3E%3Cpath d='M8 20 Q20 8 32 20 Q20 32 8 20Z' fill='%23e8f0fb' stroke='%23003580' stroke-width='1'/%3E%3Cpath d='M48 60 Q60 48 72 60 Q60 72 48 60Z' fill='%23e8f0fb' stroke='%23003580' stroke-width='1'/%3E%3Cline x1='40' y1='0' x2='40' y2='40' stroke='%23003580' stroke-width='0.5'/%3E%3Cline x1='0' y1='40' x2='40' y2='40' stroke='%23003580' stroke-width='0.5'/%3E%3Ccircle cx='20' cy='20' r='4' fill='%23003580'/%3E%3Ccircle cx='60' cy='60' r='4' fill='%23003580'/%3E%3Crect x='40' y='0' width='40' height='40' fill='%23edf3fc' stroke='%23003580' stroke-width='1'/%3E%3Crect x='0' y='40' width='40' height='40' fill='%23edf3fc' stroke='%23003580' stroke-width='1'/%3E%3Ccircle cx='60' cy='20' r='12' fill='none' stroke='%23003580' stroke-width='1.5'/%3E%3Ccircle cx='20' cy='60' r='12' fill='none' stroke='%23003580' stroke-width='1.5'/%3E%3Cpath d='M48 20 Q60 8 72 20 Q60 32 48 20Z' fill='%23ffffff' stroke='%23003580' stroke-width='1'/%3E%3Cpath d='M8 60 Q20 48 32 60 Q20 72 8 60Z' fill='%23ffffff' stroke='%23003580' stroke-width='1'/%3E%3Ccircle cx='60' cy='20' r='4' fill='%23003580'/%3E%3Ccircle cx='20' cy='60' r='4' fill='%23003580'/%3E%3C/svg%3E")`,
      },
      spacing: {
        'hero': '600px',
        'container': '1200px',
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-in',
        'slide-up': 'slideUp 0.6s ease-out',
        'pulse-glow': 'pulseGlow 2s ease-in-out infinite',
        'float': 'float 3s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        pulseGlow: {
          '0%, 100%': { boxShadow: '0 0 0 0 rgba(201, 168, 76, 0.7)' },
          '50%': { boxShadow: '0 0 0 10px rgba(201, 168, 76, 0)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
      boxShadow: {
        'card': '0 10px 30px rgba(0, 35, 102, 0.1)',
        'card-hover': '0 15px 40px rgba(0, 35, 102, 0.2)',
        'glow-primary': '0 0 20px rgba(0, 35, 102, 0.4)',
        'gold': '0 4px 20px rgba(201, 168, 76, 0.4)',
      },
      borderRadius: {
        'card': '12px',
        'button': '8px',
        'input': '6px',
      },
    },
  },
  plugins: [],
};
