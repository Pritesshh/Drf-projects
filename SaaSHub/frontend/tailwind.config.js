/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Spline Sans"', 'Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['"Spline Sans"', 'Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        inter: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      colors: {
        midnight: {
          50: '#f0f1f5',
          100: '#d6d8e0',
          200: '#adb0c2',
          300: '#8489a3',
          400: '#5b6185',
          500: '#3d4363',
          600: '#31364f',
          700: '#25293b',
          800: '#191b28',
          900: '#0d0e15',
          950: '#07080d',
        },
        graphite: {
          50: '#f5f6f8',
          100: '#e8e9ef',
          200: '#d0d2de',
          300: '#a9adc1',
          400: '#7d82a0',
          500: '#626784',
          600: '#4e526b',
          700: '#414458',
          800: '#383b4b',
          900: '#1e202b',
          950: '#12141d',
        },
        nebula: {
          50: '#f2f0ff',
          100: '#e8e4ff',
          200: '#d3ccff',
          300: '#b3a8ff',
          400: '#8c7aff',
          500: '#6d5ef7',
          600: '#5a48e8',
          700: '#4c39cc',
          800: '#3f31a5',
          900: '#362d87',
          950: '#1f1a4e',
        },
        cyber: {
          50: '#ebfffe',
          100: '#cdfffd',
          200: '#a1fffb',
          300: '#60fef8',
          400: '#18f4ed',
          500: '#00d9ff',
          600: '#00b8d4',
          700: '#0095ad',
          800: '#007386',
          900: '#005868',
          950: '#003240',
        },
        aurora: {
          50: '#ecfdf5',
          100: '#d1fae5',
          200: '#a7f3d0',
          300: '#6ee7b7',
          400: '#34d399',
          500: '#10b981',
          600: '#059669',
          700: '#047857',
          800: '#065f46',
          900: '#064e3b',
          950: '#022c22',
        },
        solar: {
          50: '#fffbeb',
          100: '#fef3c7',
          200: '#fde68a',
          300: '#fcd34d',
          400: '#fbbf24',
          500: '#f59e0b',
          600: '#d97706',
          700: '#b45309',
          800: '#92400e',
          900: '#78350f',
          950: '#451a03',
        },
        magma: {
          50: '#fff1f2',
          100: '#ffe4e6',
          200: '#fecdd3',
          300: '#fda4af',
          400: '#fb7185',
          500: '#f43f5e',
          600: '#e11d48',
          700: '#be123c',
          800: '#9f1239',
          900: '#881337',
          950: '#4c0519',
        },
        silver: {
          50: '#f8fafc',
          100: '#f1f5f9',
          200: '#e2e8f0',
          300: '#cbd5e1',
          400: '#94a3b8',
          500: '#64748b',
          600: '#475569',
          700: '#334155',
          800: '#1e293b',
          900: '#0f172a',
          950: '#020617',
        },
        emerald: {
          50: '#ecfdf5',
          100: '#d1fae5',
          200: '#bbf7d0',
          300: '#86efac',
          400: '#4ade80',
          500: '#22c55e',
          600: '#16a34a',
          700: '#15803d',
          800: '#166534',
          900: '#14532d',
          950: '#052e16',
        },
      },
      boxShadow: {
        'glass-sm': '0 2px 8px 0 rgba(0, 0, 0, 0.32), 0 0 0 1px rgba(255, 255, 255, 0.04)',
        'glass': '0 8px 32px 0 rgba(0, 0, 0, 0.36), 0 0 0 1px rgba(255, 255, 255, 0.04)',
        'glass-lg': '0 16px 48px 0 rgba(0, 0, 0, 0.44), 0 0 0 1px rgba(255, 255, 255, 0.04)',
        'glow-sm': '0 0 12px rgba(109, 94, 247, 0.2)',
        'glow': '0 0 24px rgba(109, 94, 247, 0.25)',
        'glow-lg': '0 0 48px rgba(109, 94, 247, 0.15)',
        'glow-cyber': '0 0 24px rgba(0, 216, 211, 0.2)',
        'inner-light': 'inset 0 1px 0 0 rgba(255, 255, 255, 0.06)',
        'inner-dark': 'inset 0 -1px 0 0 rgba(0, 0, 0, 0.2)',
        'neon': '0 0 20px rgba(109, 94, 247, 0.3), 0 0 40px rgba(109, 94, 247, 0.1)',
        'soft': '0 4px 20px rgba(0, 0, 0, 0.2)',
      },
      backdropBlur: {
        xs: '2px',
        glass: '20px',
        heavy: '40px',
      },
      borderRadius: {
        '2xl': '12px',
        '3xl': '16px',
        '4xl': '24px',
      },
      spacing: {
        '18': '4.5rem',
        '30': '7.5rem',
        '88': '22rem',
        '128': '32rem',
      },
      animation: {
        /* ===== Content Reveal (deterministic, fill-mode: both) ===== */
        'reveal-up': 'reveal-up 0.7s cubic-bezier(0.16, 1, 0.3, 1) both',
        'reveal-down': 'reveal-down 0.7s cubic-bezier(0.16, 1, 0.3, 1) both',
        'reveal-left': 'reveal-left 0.7s cubic-bezier(0.16, 1, 0.3, 1) both',
        'reveal-right': 'reveal-right 0.7s cubic-bezier(0.16, 1, 0.3, 1) both',
        'reveal-scale': 'reveal-scale 0.6s cubic-bezier(0.16, 1, 0.3, 1) both',
        'reveal-blur': 'reveal-blur 0.8s cubic-bezier(0.16, 1, 0.3, 1) both',
        'reveal-stagger-1': 'reveal-up 0.7s cubic-bezier(0.16, 1, 0.3, 1) both',
        'reveal-stagger-2': 'reveal-up 0.7s cubic-bezier(0.16, 1, 0.3, 1) 0.1s both',
        'reveal-stagger-3': 'reveal-up 0.7s cubic-bezier(0.16, 1, 0.3, 1) 0.2s both',
        'reveal-stagger-4': 'reveal-up 0.7s cubic-bezier(0.16, 1, 0.3, 1) 0.3s both',
        'reveal-stagger-5': 'reveal-up 0.7s cubic-bezier(0.16, 1, 0.3, 1) 0.4s both',

        /* ===== Shimmer System (finite loading states) ===== */
        'shimmer': 'shimmer 2.2s cubic-bezier(0.4, 0, 0.2, 1) both',
        'shimmer-sweep': 'shimmer-sweep 2.4s cubic-bezier(0.4, 0, 0.6, 1) both',
        'shimmer-pulse': 'shimmer-pulse 1.8s ease-in-out both',
        'skeleton-pulse': 'skeleton-pulse 1.5s ease-in-out both',
        'skeleton-wave': 'skeleton-wave 2s cubic-bezier(0.4, 0, 0.2, 1) both',

        /* ===== Ambient Decorative (finite cycles) ===== */
        'ambient-float': 'ambient-float 4s ease-in-out both',
        'ambient-float-slow': 'ambient-float 6s ease-in-out both',
        'ambient-drift': 'ambient-drift 5s ease-in-out both',
        'ambient-glow-pulse': 'ambient-glow-pulse 2.5s ease-in-out both',
        'ambient-ring-expand': 'ambient-ring-expand 2s cubic-bezier(0, 0, 0.2, 1) both',

        /* ===== Interactive (trigger-based) ===== */
        'card-lift': 'card-lift 0.35s cubic-bezier(0.16, 1, 0.3, 1) both',
        'sidebar-reveal': 'sidebar-reveal 0.5s cubic-bezier(0.16, 1, 0.3, 1) both',
        'modal-enter': 'modal-enter 0.4s cubic-bezier(0.16, 1, 0.3, 1) both',
        'toast-enter': 'toast-enter 0.45s cubic-bezier(0.16, 1, 0.3, 1) both',
        'toast-exit': 'toast-exit 0.3s cubic-bezier(0.4, 0, 1, 1) both',

        /* ===== Decorative Background ===== */
        'gradient-shift': 'gradient-shift 6s ease-in-out both',
        'analytics-bar': 'analytics-bar 1.2s cubic-bezier(0.16, 1, 0.3, 1) both',
        'particle-float': 'particle-float 3s ease-in-out both',
        'hero-glow': 'hero-glow 4s ease-in-out both',
        'border-trail': 'border-trail 2s linear both',

        /* Legacy - kept for compatibility */
        'fade-in': 'fadeIn 0.5s ease-out both',
        'fade-up': 'fadeUp 0.6s cubic-bezier(0.16, 1, 0.3, 1) both',
        'scale-in': 'scaleIn 0.35s cubic-bezier(0.16, 1, 0.3, 1) both',
        'float': 'ambient-float 4s ease-in-out infinite',
        'pulse-soft': 'pulseSoft 3s ease-in-out infinite',
      },
      keyframes: {
        /* ===== Content Reveal ===== */
        'reveal-up': {
          '0%': { opacity: '0', transform: 'translateY(24px) scale(0.98)' },
          '100%': { opacity: '1', transform: 'translateY(0) scale(1)' },
        },
        'reveal-down': {
          '0%': { opacity: '0', transform: 'translateY(-16px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'reveal-left': {
          '0%': { opacity: '0', transform: 'translateX(24px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        'reveal-right': {
          '0%': { opacity: '0', transform: 'translateX(-24px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        'reveal-scale': {
          '0%': { opacity: '0', transform: 'scale(0.92)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        'reveal-blur': {
          '0%': { opacity: '0', transform: 'translateY(12px)', filter: 'blur(8px)' },
          '100%': { opacity: '1', transform: 'translateY(0)', filter: 'blur(0)' },
        },

        /* ===== Shimmer System ===== */
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        'shimmer-sweep': {
          '0%': { backgroundPosition: '200% 0' },
          '60%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '-200% 0' },
        },
        'shimmer-pulse': {
          '0%': { opacity: '0.4' },
          '50%': { opacity: '0.8' },
          '100%': { opacity: '0.4' },
        },
        'skeleton-pulse': {
          '0%': { opacity: '0.3' },
          '50%': { opacity: '0.6' },
          '100%': { opacity: '0.3' },
        },
        'skeleton-wave': {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },

        /* ===== Ambient Decorative ===== */
        'ambient-float': {
          '0%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-12px)' },
          '100%': { transform: 'translateY(0)' },
        },
        'ambient-drift': {
          '0%': { transform: 'translate(0, 0) rotate(0deg)' },
          '25%': { transform: 'translate(8px, -4px) rotate(0.5deg)' },
          '50%': { transform: 'translate(0, -8px) rotate(0deg)' },
          '75%': { transform: 'translate(-6px, -2px) rotate(-0.5deg)' },
          '100%': { transform: 'translate(0, 0) rotate(0deg)' },
        },
        'ambient-glow-pulse': {
          '0%': { opacity: '0.3', transform: 'scale(1)' },
          '50%': { opacity: '0.8', transform: 'scale(1.05)' },
          '100%': { opacity: '0.3', transform: 'scale(1)' },
        },
        'ambient-ring-expand': {
          '0%': { transform: 'scale(0.8)', opacity: '0.6' },
          '100%': { transform: 'scale(1.4)', opacity: '0' },
        },

        /* ===== Interactive ===== */
        'card-lift': {
          '0%': { transform: 'translateY(0)', boxShadow: '0 2px 8px rgba(0,0,0,0.32)' },
          '100%': { transform: 'translateY(-4px)', boxShadow: '0 12px 32px rgba(0,0,0,0.44), 0 0 0 1px rgba(255,255,255,0.06)' },
        },
        'sidebar-reveal': {
          '0%': { transform: 'translateX(-100%)', opacity: '0' },
          '100%': { transform: 'translateX(0)', opacity: '1' },
        },
        'modal-enter': {
          '0%': { opacity: '0', transform: 'translate(-50%, -48%) scale(0.94)' },
          '100%': { opacity: '1', transform: 'translate(-50%, -50%) scale(1)' },
        },
        'toast-enter': {
          '0%': { opacity: '0', transform: 'translateX(100%) scale(0.94)' },
          '100%': { opacity: '1', transform: 'translateX(0) scale(1)' },
        },
        'toast-exit': {
          '0%': { opacity: '1', transform: 'translateX(0) scale(1)' },
          '100%': { opacity: '0', transform: 'translateX(100%) scale(0.94)' },
        },

        /* ===== Decorative Background ===== */
        'gradient-shift': {
          '0%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
          '100%': { backgroundPosition: '0% 50%' },
        },
        'analytics-bar': {
          '0%': { transform: 'scaleY(0.02)', opacity: '0' },
          '40%': { opacity: '1' },
          '100%': { transform: 'scaleY(1)', opacity: '1' },
        },
        'particle-float': {
          '0%': { transform: 'translateY(0) translateX(0) scale(1)', opacity: '0' },
          '20%': { opacity: '1' },
          '80%': { opacity: '0.6' },
          '100%': { transform: 'translateY(-60px) translateX(20px) scale(0)', opacity: '0' },
        },
        'hero-glow': {
          '0%': { transform: 'scale(1)', opacity: '0.15' },
          '50%': { transform: 'scale(1.12)', opacity: '0.25' },
          '100%': { transform: 'scale(1)', opacity: '0.15' },
        },
        'border-trail': {
          '0%': { '--border-pos': '0%' },
          '100%': { '--border-pos': '100%' },
        },

        /* ===== Legacy Compatibility ===== */
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(16px) scale(0.98)' },
          '100%': { opacity: '1', transform: 'translateY(0) scale(1)' },
        },
        scaleIn: {
          '0%': { opacity: '0', transform: 'scale(0.92)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        pulseSoft: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.6' },
        },
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic': 'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
        'glass-gradient': 'linear-gradient(135deg, rgba(255,255,255,0.06) 0%, rgba(255,255,255,0.02) 100%)',
        'glass-gradient-hover': 'linear-gradient(135deg, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0.03) 100%)',
        'ambient-glow': 'radial-gradient(ellipse at 50% 0%, rgba(109,94,247,0.15) 0%, transparent 70%)',
        'ambient-cyber': 'radial-gradient(ellipse at 50% 100%, rgba(0,216,211,0.1) 0%, transparent 70%)',
        'ambient-warm': 'radial-gradient(ellipse at 80% 20%, rgba(245,158,11,0.08) 0%, transparent 60%)',
        'noise': 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 256 256\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'noiseFilter\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.6\' numOctaves=\'3\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23noiseFilter)\' opacity=\'0.015\'/%3E%3C/svg%3E")',
        'gradient-brand': 'linear-gradient(135deg, #6d5ef7, #a78bfa, #60fef8)',
        'gradient-warm': 'linear-gradient(135deg, #f59e0b, #f43f5e, #a78bfa)',
        'shimmer-light': 'linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.04) 50%, transparent 100%)',
        'shimmer-dark': 'linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.02) 50%, transparent 100%)',
      },
      transitionTimingFunction: {
        'out-expo': 'cubic-bezier(0.16, 1, 0.3, 1)',
        'out-quart': 'cubic-bezier(0.25, 1, 0.5, 1)',
        'out-back': 'cubic-bezier(0.34, 1.56, 0.64, 1)',
      },
      transitionDuration: {
        '250': '250ms',
        '400': '400ms',
        '600': '600ms',
      },
    },
  },
  plugins: [],
}
