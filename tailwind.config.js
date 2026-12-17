/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'Manrope', 'system-ui', 'sans-serif'],
        display: ['Manrope', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'monospace'],
      },
      colors: {
        nexus: {
          bg: 'var(--nexus-bg)',
          surface: 'var(--nexus-surface)',
          elevated: 'var(--nexus-elevated)',
          border: 'var(--nexus-border)',
          text: 'var(--nexus-text)',
          muted: 'var(--nexus-muted)',
          violet: '#8B5CF6',
          blue: '#3B82F6',
          cyan: '#06B6D4',
          gold: '#EAB308',
          emerald: '#10B981',
          coral: '#F43F5E',
        },
      },
      boxShadow: {
        nexus: '0 8px 30px rgba(3, 7, 18, 0.35)',
        'nexus-soft': '0 4px 20px rgba(3, 7, 18, 0.18)',
        'glow-violet': '0 0 24px rgba(139, 92, 246, 0.22)',
        'glow-gold': '0 0 24px rgba(234, 179, 8, 0.18)',
        'glow-cyan': '0 0 24px rgba(6, 182, 212, 0.2)',
      },
    },
  },
  plugins: [],
};
