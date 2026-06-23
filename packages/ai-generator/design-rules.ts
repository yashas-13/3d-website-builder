export const DESIGN_RULES = {
  colors: {
    accent: '#ff4d2e',
    dark: '#000000',
    light: '#ffffff',
    textSecondary: '#e0e0e0',
    textMuted: '#9a9a9a',
    borderLight: 'rgba(255,255,255,0.1)',
    borderDark: 'rgba(0,0,0,0.1)',
  },
  typography: {
    headingLetterSpacing: '-0.02em',
    fontSizeH1: 'clamp(3rem, 7vw, 5rem)',
    fontSizeH2: 'clamp(2rem, 4vw, 3rem)',
    fontSizeH3: 'clamp(1.5rem, 3vw, 2.25rem)',
  },
  animations: {
    textReveal: {
      duration: '0.9s',
      easing: 'cubic-bezier(0.16, 1, 0.3, 1)',
      blurStart: '14px',
      translateY: '20px',
    },
    cardHover: {
      translateY: '-2px',
      duration: '0.3s',
    },
  },
  layout: {
    gridColumns: 8,
    borderRadius: {
      card: '12px',
      pill: '9999px',
      button: '9999px',
    },
    breakpoints: {
      mobile: 767,
      tablet: 1023,
      desktop: 1439,
    },
  },
  sections: {
    minimumPerPage: 5,
    uniqueDesignRequired: true,
    alternatingBackgrounds: true,
  },
  effects: {
    glassMorphism: 'backdrop-blur-md bg-white/5',
    pageTransition: 'column-split animation',
    marqueeDraggable: true,
    particleBackgrounds: true,
    postProcessing: ['bloom', 'toneMapping'],
  },
} as const;

export function validateDesignRules(scene: any): { valid: boolean; issues: string[] } {
  const issues: string[] = [];
  
  if (!scene.sections || scene.sections.length < 5) {
    issues.push(`Minimum 5 sections required, got ${scene.sections?.length || 0}`);
  }
  
  if (scene.sections) {
    const types = scene.sections.map((s: any) => s.type);
    const uniqueTypes = new Set(types);
    if (types.length === uniqueTypes.size && types.length > 1) {
      // All unique types - good
    } else {
      issues.push('Each section should have a unique type/layout');
    }
  }
  
  return { valid: issues.length === 0, issues };
}
