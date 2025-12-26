import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Brand Colors
        'brand-yellow': '#FDB815',    // Suntop/Primary accent
        'brand-orange': '#F7941D',    // Suncola accent
        'brand-red': '#E31837',       // Sunquick accent

        // Corporate Colors
        'corporate-blue': '#1A365D',  // Trust, headers
        'success-green': '#38A169',   // Certifications

        // Neutrals
        'neutral-dark': '#1A202C',    // Primary text
        'neutral-gray': '#718096',    // Secondary text
        'neutral-light': '#F7FAFC',   // Backgrounds
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        arabic: ['IBM Plex Sans Arabic', 'sans-serif'],
      },
      fontSize: {
        'h1': ['3.5rem', { lineHeight: '1.1', letterSpacing: '-0.02em', fontWeight: '700' }],
        'h1-mobile': ['3rem', { lineHeight: '1.1', letterSpacing: '-0.02em', fontWeight: '700' }],
        'h2': ['2.5rem', { lineHeight: '1.2', letterSpacing: '-0.02em', fontWeight: '700' }],
        'h2-mobile': ['2rem', { lineHeight: '1.2', letterSpacing: '-0.02em', fontWeight: '700' }],
        'h3': ['1.75rem', { lineHeight: '1.3', fontWeight: '600' }],
        'h3-mobile': ['1.5rem', { lineHeight: '1.3', fontWeight: '600' }],
      },
      spacing: {
        'section': '5rem',        // 80px section padding
        'section-mobile': '3rem', // 48px mobile section padding
      },
      maxWidth: {
        'container': '80rem', // 1280px
      },
      borderRadius: {
        'button': '0.5rem', // 8px
      },
      animation: {
        'fade-in': 'fadeIn 0.4s ease-out',
        'fade-up': 'fadeUp 0.4s ease-out',
        'slide-in': 'slideIn 0.5s ease-out',
        'count-up': 'countUp 2s ease-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideIn: {
          '0%': { transform: 'translateX(-100%)' },
          '100%': { transform: 'translateX(0)' },
        },
      },
    },
  },
  plugins: [],
};

export default config;
