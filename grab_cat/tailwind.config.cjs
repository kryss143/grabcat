// tailwind.config.js
// Tailwind CSS v4 — JS config is loaded via @config in CSS.
// Primary theme configuration lives in src/styles/tailwind.css using @theme{} blocks.
// This file handles content paths, plugins, and design-token extensions.

/** @type {import('tailwindcss').Config} */
module.exports = {
  // Tailwind v4 scans content automatically via CSS @source directives,
  // but explicit paths are kept here for IDE IntelliSense.
  content: ['./src/**/*.{html,ts,css}', './src/**/*.component.{html,ts}'],

  // v4: darkMode is configured via CSS `@variant dark` — class strategy
  // declared in tailwind.css with `@custom-variant dark (&:where(.dark, .dark *))`
  darkMode: ['class', '[data-theme="grabcat-dark"]'],

  theme: {
    extend: {
      // GrabCat brand palette — maps to CSS custom properties in tailwind.css
      colors: {
        brand: {
          50: 'var(--color-brand-50)',
          100: 'var(--color-brand-100)',
          200: 'var(--color-brand-200)',
          300: 'var(--color-brand-300)',
          400: 'var(--color-brand-400)',
          500: 'var(--color-brand-500)',
          600: 'var(--color-brand-600)',
          700: 'var(--color-brand-700)',
          800: 'var(--color-brand-800)',
          900: 'var(--color-brand-900)',
          950: 'var(--color-brand-950)',
        },
        cat: {
          orange: 'var(--color-cat-orange)',
          cream: 'var(--color-cat-cream)',
          midnight: 'var(--color-cat-midnight)',
          paw: 'var(--color-cat-paw)',
        },
        surface: {
          DEFAULT: 'var(--color-surface)',
          raised: 'var(--color-surface-raised)',
          overlay: 'var(--color-surface-overlay)',
          sunken: 'var(--color-surface-sunken)',
        },
      },

      fontFamily: {
        display: ['var(--font-display)', 'system-ui', 'sans-serif'],
        body: ['var(--font-body)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-mono)', 'Menlo', 'monospace'],
      },

      borderRadius: {
        '4xl': '2rem',
        '5xl': '2.5rem',
      },

      spacing: {
        '18': '4.5rem',
        '22': '5.5rem',
        '26': '6.5rem',
        '30': '7.5rem',
        '88': '22rem',
        '92': '23rem',
        '96': '24rem',
        '128': '32rem',
      },

      boxShadow: {
        'brand-sm':
          '0 1px 3px 0 var(--color-brand-500/0.15), 0 1px 2px -1px var(--color-brand-500/0.1)',
        'brand-md':
          '0 4px 6px -1px var(--color-brand-500/0.2), 0 2px 4px -2px var(--color-brand-500/0.1)',
        'brand-lg':
          '0 10px 15px -3px var(--color-brand-500/0.25), 0 4px 6px -4px var(--color-brand-500/0.1)',
        card: '0 2px 8px 0 rgb(0 0 0 / 0.08), 0 0 1px 0 rgb(0 0 0 / 0.06)',
        'card-hover': '0 8px 24px 0 rgb(0 0 0 / 0.12), 0 0 1px 0 rgb(0 0 0 / 0.08)',
      },

      animation: {
        'fade-in': 'fadeIn 0.3s ease-out both',
        'fade-up': 'fadeUp 0.4s ease-out both',
        'slide-in-right': 'slideInRight 0.35s ease-out both',
        'slide-in-left': 'slideInLeft 0.35s ease-out both',
        pounce: 'pounce 0.6s cubic-bezier(0.34, 1.56, 0.64, 1) both',
        'spin-slow': 'spin 3s linear infinite',
        'pulse-brand': 'pulseBrand 2s ease-in-out infinite',
        'bounce-cat': 'bounceCat 1s ease-in-out infinite',
        shimmer: 'shimmer 1.5s ease-in-out infinite',
      },

      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(12px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideInRight: {
          '0%': { opacity: '0', transform: 'translateX(24px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        slideInLeft: {
          '0%': { opacity: '0', transform: 'translateX(-24px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        pounce: {
          '0%': { opacity: '0', transform: 'scale(0.7) translateY(-10px)' },
          '100%': { opacity: '1', transform: 'scale(1) translateY(0)' },
        },
        pulseBrand: {
          '0%, 100%': { boxShadow: '0 0 0 0 var(--color-brand-500/0.4)' },
          '50%': { boxShadow: '0 0 0 8px var(--color-brand-500/0)' },
        },
        bounceCat: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-6px)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },

      transitionTimingFunction: {
        spring: 'cubic-bezier(0.34, 1.56, 0.64, 1)',
        smooth: 'cubic-bezier(0.4, 0, 0.2, 1)',
        'ease-in-expo': 'cubic-bezier(0.95, 0.05, 0.795, 0.035)',
        'ease-out-expo': 'cubic-bezier(0.19, 1, 0.22, 1)',
      },

      zIndex: {
        sidebar: '100',
        header: '110',
        modal: '200',
        tooltip: '300',
        toast: '400',
        overlay: '500',
      },
    },
  },

  plugins: [],

  daisyui: {
    themes: [
      {
        grabcat: {
          // DaisyUI v5 semantic tokens mapped to GrabCat brand
          primary: '#f97316', // orange-500 — cat orange
          'primary-content': '#ffffff',
          secondary: '#1e293b', // slate-800 — midnight
          'secondary-content': '#f8fafc',
          accent: '#fb923c', // orange-400 — warm accent
          'accent-content': '#ffffff',
          neutral: '#334155', // slate-700
          'neutral-content': '#f1f5f9',
          'base-100': '#ffffff',
          'base-200': '#f8fafc',
          'base-300': '#f1f5f9',
          'base-content': '#0f172a',
          info: '#0ea5e9',
          'info-content': '#ffffff',
          success: '#22c55e',
          'success-content': '#ffffff',
          warning: '#f59e0b',
          'warning-content': '#ffffff',
          error: '#ef4444',
          'error-content': '#ffffff',
          '--rounded-box': '1rem',
          '--rounded-btn': '0.625rem',
          '--rounded-badge': '1.9rem',
          '--animation-btn': '0.25s',
          '--animation-input': '0.2s',
          '--btn-focus-scale': '0.97',
          '--border-btn': '1.5px',
          '--tab-border': '2px',
          '--tab-radius': '0.5rem',
        },
      },
      {
        'grabcat-dark': {
          primary: '#fb923c', // orange-400 — brighter for dark bg
          'primary-content': '#0f172a',
          secondary: '#94a3b8', // slate-400
          'secondary-content': '#0f172a',
          accent: '#f97316', // orange-500
          'accent-content': '#ffffff',
          neutral: '#1e293b', // slate-800
          'neutral-content': '#cbd5e1',
          'base-100': '#0f172a', // slate-900
          'base-200': '#1e293b', // slate-800
          'base-300': '#334155', // slate-700
          'base-content': '#f1f5f9',
          info: '#38bdf8',
          'info-content': '#0f172a',
          success: '#4ade80',
          'success-content': '#0f172a',
          warning: '#fbbf24',
          'warning-content': '#0f172a',
          error: '#f87171',
          'error-content': '#0f172a',
          '--rounded-box': '1rem',
          '--rounded-btn': '0.625rem',
          '--rounded-badge': '1.9rem',
          '--animation-btn': '0.25s',
          '--animation-input': '0.2s',
          '--btn-focus-scale': '0.97',
          '--border-btn': '1.5px',
          '--tab-border': '2px',
          '--tab-radius': '0.5rem',
        },
      },
    ],
    darkTheme: 'grabcat-dark',
    base: true,
    styled: true,
    utils: true,
    prefix: '',
    logs: false,
    themeRoot: ':root',
  },
};
