import type { SceneConfig } from '@/components/3d/types';

export const VIBRANT_STARTUP: SceneConfig = {
  nodes: [],
  sections: [
    {
      id: 'hero-1',
      type: 'hero',
      heading: 'Build the Future',
      subtitle: 'Create stunning 3D web experiences with AI-powered design',
      cta: { text: 'Get Started', url: '/login' },
      backgroundType: 'particles',
      animations: [{ type: 'fadeInUp', duration: 0.9, stagger: 0.1 }],
      nodes: [
        {
          id: 'hero-torus',
          type: 'mesh',
          position: [0, 0, 0],
          rotation: [0, 0, 0],
          scale: [1, 1, 1],
          properties: { color: '#ff4d2e', roughness: 0.3, metalness: 0.8 },
          animations: [{ type: 'floating', duration: 2 }],
          children: [],
        },
      ],
    },
    {
      id: 'features-1',
      type: 'features',
      heading: 'Features',
      subtitle: 'Everything you need',
      animations: [{ type: 'staggerChildren', duration: 0.6, stagger: 0.1 }],
      nodes: [],
    },
    {
      id: 'cta-1',
      type: 'cta',
      heading: 'Ready to Start?',
      subtitle: 'Join thousands of creators building 3D websites',
      cta: { text: 'Start Free', url: '/login' },
      backgroundType: 'particles',
      animations: [{ type: 'fadeInUp', duration: 0.9 }],
      nodes: [],
    },
  ],
  settings: {
    background: '#000000',
    environment: 'studio',
    postProcessing: ['bloom', 'toneMapping'],
  },
};

export const DARK_AGENCY: SceneConfig = {
  nodes: [],
  sections: [
    {
      id: 'hero-dark',
      type: 'hero',
      heading: 'Digital Agency',
      subtitle: 'We craft immersive 3D brand experiences',
      cta: { text: 'Our Work', url: '#work' },
      backgroundType: '3dScene',
      animations: [{ type: 'fadeInUp', duration: 1 }],
      nodes: [
        {
          id: 'hero-ring',
          type: 'mesh',
          position: [0, 0, 0],
          rotation: [0, 0, 0],
          scale: [1, 1, 1],
          properties: { color: '#ff4d2e', roughness: 0.2, metalness: 0.9 },
          animations: [{ type: 'floating', duration: 3 }],
          children: [],
        },
      ],
    },
    {
      id: 'work-1',
      type: 'case-study',
      heading: 'Selected Work',
      subtitle: 'Projects we are proud of',
      animations: [{ type: 'fadeInUp', duration: 0.8 }],
      nodes: [],
    },
    {
      id: 'marquee-1',
      type: 'marquee',
      animations: [{ type: 'marquee' }],
      nodes: [],
    },
    {
      id: 'pricing-1',
      type: 'pricing',
      heading: 'Pricing',
      subtitle: 'Simple, transparent pricing',
      animations: [{ type: 'fadeInUp', duration: 0.9 }],
      nodes: [],
    },
  ],
  settings: {
    background: '#000000',
    environment: 'night',
    postProcessing: ['bloom', 'toneMapping', 'vignette'],
  },
};

export const TEMPLATES = {
  'vibrant-startup': VIBRANT_STARTUP,
  'dark-agency': DARK_AGENCY,
} as const;

export function getTemplate(name: string): SceneConfig | null {
  return (TEMPLATES as any)[name] || null;
}

export function getAllTemplates() {
  return Object.entries(TEMPLATES).map(([id, scene]) => ({
    id,
    name: id.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' '),
    scene,
  }));
}
