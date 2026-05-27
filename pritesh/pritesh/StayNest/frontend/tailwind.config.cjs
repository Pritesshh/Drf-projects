/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Satoshi', 'General Sans', 'system-ui', 'sans-serif'],
        display: ['Satoshi', 'General Sans', 'system-ui', 'sans-serif'],
      },

      /* ─── Color Palette ─── */
      colors: {
        charcoal: {
          50: '#f2f2f2', 100: '#e0e0e0', 200: '#c4c4c4',
          300: '#a3a3a3', 400: '#7a7a7a', 500: '#5a5a5a',
          600: '#4a4a4a', 700: '#3a3a3a', 800: '#2a2a2a',
          900: '#1a1a1a', 950: '#0f0f0f',
        },
        slate: {
          50: '#f8fafc', 100: '#f1f5f9', 200: '#e2e8f0',
          300: '#cbd5e1', 400: '#94a3b8', 500: '#64748b',
          600: '#475569', 700: '#334155', 800: '#1e293b',
          900: '#0f172a', 950: '#020617',
        },
        navy: {
          50: '#f0f3f8', 100: '#d9e0ed', 200: '#b3c0db',
          300: '#8da1c9', 400: '#6681b7', 500: '#4061a5',
          600: '#334e84', 700: '#263a63', 800: '#1a2742',
          900: '#0d1321', 950: '#070a11',
        },
        beige: {
          50: '#fefcf8', 100: '#fcf7ee', 200: '#f8edd8',
          300: '#f0ddb8', 400: '#e8cc98', 500: '#dbb878',
          600: '#c9a25c', 700: '#a88344', 800: '#876834',
          900: '#6e552a', 950: '#3d2e16',
        },
        cyan: {
          50: '#ecfeff', 100: '#cffafe', 200: '#a5f3fc',
          300: '#67e8f9', 400: '#22d3ee', 500: '#06b6d4',
          600: '#0891b2', 700: '#0e7490', 800: '#155e75',
          900: '#164e63', 950: '#083344',
        },
      },

      /* ─── Border Radius System ─── */
      borderRadius: {
        xs: '4px',
        sm: '6px',
        md: '10px',
        lg: '14px',
        xl: '18px',
        '2xl': '24px',
        '3xl': '32px',
        '4xl': '40px',
      },

      /* ─── Custom Shadows ─── */
      boxShadow: {
        'soft': '0 2px 8px rgba(0, 0, 0, 0.06), 0 1px 2px rgba(0, 0, 0, 0.04)',
        'elevated': '0 8px 30px rgba(0, 0, 0, 0.08), 0 2px 8px rgba(0, 0, 0, 0.04)',
        'deep': '0 20px 60px rgba(0, 0, 0, 0.12), 0 8px 20px rgba(0, 0, 0, 0.06)',
        'card': '0 4px 20px rgba(0, 0, 0, 0.06), 0 1px 4px rgba(0, 0, 0, 0.04)',
        'card-hover': '0 16px 48px rgba(0, 0, 0, 0.1), 0 4px 12px rgba(0, 0, 0, 0.06)',
        'glow-cyan': '0 0 20px rgba(34, 211, 238, 0.15), 0 0 60px rgba(34, 211, 238, 0.05)',
        'glow-beige': '0 0 20px rgba(219, 184, 120, 0.2), 0 0 60px rgba(219, 184, 120, 0.08)',
        'inner-soft': 'inset 0 1px 0 rgba(255, 255, 255, 0.06)',
        'inner-deep': 'inset 0 1px 0 rgba(255, 255, 255, 0.1)',
        'glass': '0 8px 32px rgba(0, 0, 0, 0.12)',
        'premium': '0 20px 60px rgba(0, 0, 0, 0.08), 0 8px 20px rgba(0, 0, 0, 0.06)',
        'premium-lg': '0 30px 80px rgba(0, 0, 0, 0.12), 0 10px 30px rgba(0, 0, 0, 0.08)',
      },

      /* ─── Transitions ─── */
      transitionTimingFunction: {
        'out-expo': 'cubic-bezier(0.19, 1, 0.22, 1)',
        'out-quart': 'cubic-bezier(0.25, 1, 0.5, 1)',
        'in-out-quart': 'cubic-bezier(0.76, 0, 0.24, 1)',
        'spring': 'cubic-bezier(0.34, 1.56, 0.64, 1)',
        'magnetic': 'cubic-bezier(0.18, 0.89, 0.32, 1.28)',
      },

      /* ─── Premium Spacing ─── */
      spacing: {
        '18': '4.5rem',
        '22': '5.5rem',
        '30': '7.5rem',
        '34': '8.5rem',
        '38': '9.5rem',
        '42': '10.5rem',
        '44': '11rem',
        '46': '11.5rem',
        '50': '12.5rem',
        '54': '13.5rem',
        '58': '14.5rem',
        '60': '15rem',
        '62': '15.5rem',
        '66': '16.5rem',
        '68': '17rem',
        '72': '18rem',
        '76': '19rem',
        '80': '20rem',
        '84': '21rem',
        '88': '22rem',
        '92': '23rem',
        '96': '24rem',
        '128': '32rem',
        '140': '35rem',
        '160': '40rem',
        '192': '48rem',
      },

      /* ─── Extended Blur ─── */
      blur: {
        xs: '2px',
        sm: '4px',
        md: '8px',
        lg: '12px',
        xl: '16px',
        '2xl': '24px',
        '3xl': '32px',
        '4xl': '48px',
      },

      /* ─── Custom Backdrop Blur ─── */
      backdropBlur: {
        xs: '2px',
        sm: '4px',
        md: '8px',
        lg: '12px',
        xl: '16px',
        '2xl': '24px',
        '3xl': '32px',
        '4xl': '48px',
      },

      /* ─── Animations ─── */
      animation: {
        'fade-in': 'fadeIn 0.8s cubic-bezier(0.25, 1, 0.5, 1) forwards',
        'fade-up': 'fadeUp 0.8s cubic-bezier(0.25, 1, 0.5, 1) forwards',
        'fade-down': 'fadeDown 0.8s cubic-bezier(0.25, 1, 0.5, 1) forwards',
        'scale-in': 'scaleIn 0.6s cubic-bezier(0.34, 1.56, 0.64, 1) forwards',
        'scale-out': 'scaleOut 0.4s cubic-bezier(0.25, 1, 0.5, 1) forwards',
        'slide-up': 'slideUp 0.7s cubic-bezier(0.25, 1, 0.5, 1) forwards',
        'slide-down': 'slideDown 0.5s cubic-bezier(0.25, 1, 0.5, 1) forwards',
        'slide-left': 'slideLeft 0.5s cubic-bezier(0.25, 1, 0.5, 1) forwards',
        'slide-right': 'slideRight 0.5s cubic-bezier(0.25, 1, 0.5, 1) forwards',
        'float': 'float 6s ease-in-out infinite',
        'float-slow': 'float 8s ease-in-out infinite',
        'pulse-soft': 'pulseSoft 4s ease-in-out infinite',
        'pulse-glow': 'pulseGlow 3s ease-in-out infinite',
        'spin-slow': 'spin 8s linear infinite',
        'breath': 'breath 4s ease-in-out infinite',
        'shimmer': 'shimmer 2.5s linear infinite',
        'magnetic-pop': 'magneticPop 0.3s cubic-bezier(0.18, 0.89, 0.32, 1.28) forwards',
        'glow-pulse': 'glowPulse 2s ease-in-out infinite',
      },

      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeDown: {
          '0%': { opacity: '0', transform: 'translateY(-24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        scaleIn: {
          '0%': { opacity: '0', transform: 'scale(0.92)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        scaleOut: {
          '0%': { opacity: '1', transform: 'scale(1)' },
          '100%': { opacity: '0', transform: 'scale(0.92)' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(40px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideDown: {
          '0%': { opacity: '0', transform: 'translateY(-20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideLeft: {
          '0%': { opacity: '0', transform: 'translateX(20px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        slideRight: {
          '0%': { opacity: '0', transform: 'translateX(-20px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-16px)' },
        },
        pulseSoft: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.6' },
        },
        pulseGlow: {
          '0%, 100%': { opacity: '0.4', transform: 'scale(1)' },
          '50%': { opacity: '0.8', transform: 'scale(1.05)' },
        },
        breath: {
          '0%, 100%': { transform: 'scale(1)' },
          '50%': { transform: 'scale(1.03)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        magneticPop: {
          '0%': { transform: 'scale(1)' },
          '50%': { transform: 'scale(1.08)' },
          '100%': { transform: 'scale(1)' },
        },
        glowPulse: {
          '0%, 100%': { boxShadow: '0 0 8px rgba(34, 211, 238, 0.2)' },
          '50%': { boxShadow: '0 0 24px rgba(34, 211, 238, 0.4)' },
        },
      },

      /* ─── Background Patterns ─── */
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'noise': "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.03'/%3E%3C/svg%3E\")",
        'noise-heavy': "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.05'/%3E%3C/svg%3E\")",
      },

      /* ─── Z-Index Scale ─── */
      zIndex: {
        '1': '1',
        '2': '2',
        '3': '3',
        'modal': '100',
        'overlay': '200',
        'dropdown': '50',
        'sticky': '30',
        'header': '40',
      },
    },
  },
  plugins: [require('tailwindcss-animate')],
}
