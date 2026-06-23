export const DESIGN_TOKENS = {
  colors: {
    accent: '#ff4d2e',
    'accent-dark': '#cc3a1f',
    dark: '#000000',
    light: '#ffffff',
    muted: '#9a9a9a',
    subtle: '#e0e0e0',
    'border-light': 'rgba(255,255,255,0.1)',
    'border-dark': 'rgba(0,0,0,0.1)',
  },
  fonts: {
    heading: 'var(--font-heading)',
    mono: 'var(--font-mono)',
  },
  radius: {
    card: '12px',
    pill: '9999px',
  },
  animation: {
    textReveal: '0.9s cubic-bezier(0.16, 1, 0.3, 1)',
    spring: { stiffness: 100, damping: 15 },
    transition: { duration: 0.9, ease: [0.16, 1, 0.3, 1] },
  },
  breakpoints: {
    mobile: 767,
    tablet: 1023,
    desktop: 1439,
  },
  grid: {
    cols: 8,
  },
} as const;
