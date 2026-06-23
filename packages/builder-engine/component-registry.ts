// ================================================
// RAG Component Registry Index
// The AI Art Director searches this to find components
// ================================================

export interface ComponentMeta {
  id: string;
  name: string;
  description: string;
  tags: string[];
  usage: string;
  importPath: string;
  props: Record<string, string>;
  preview?: string;
}

export const COMPONENT_REGISTRY: ComponentMeta[] = [
  {
    id: 'wireframe-globe',
    name: 'Wireframe Globe',
    description: '3D wireframe sphere with distort material, rotates automatically',
    tags: ['3d', 'globe', 'wireframe', 'tech', 'hero', 'centerpiece'],
    usage: 'Hero section centerpiece, tech startups, SaaS products',
    importPath: '@3d-builder/engine',
    props: { color: 'string (#ff4d2e)', size: 'number (2)' },
  },
  {
    id: 'floating-torus-knot',
    name: 'Floating Torus Knot',
    description: 'Animated floating 3D torus knot with distort material',
    tags: ['3d', 'torus', 'knot', 'floating', 'hero', 'abstract'],
    usage: 'Hero background, creative/tech sites, decorative element',
    importPath: '@3d-builder/engine',
    props: { color: 'string (#ff4d2e)', position: '[number,number,number]', size: 'number (1.2)' },
  },
  {
    id: 'glass-button',
    name: 'Glass Button',
    description: 'Pill-shaped button with glass morphism or solid accent, animated arrow on hover',
    tags: ['button', 'glass', 'pill', 'cta', 'accent', 'animated'],
    usage: 'Primary CTAs, action buttons, navigation',
    importPath: '@3d-builder/engine',
    props: { variant: "'primary' | 'glass'", href: 'string', children: 'ReactNode' },
  },
  {
    id: 'animated-counter',
    name: 'Animated Counter',
    description: 'Number counter with scroll-triggered animation',
    tags: ['stats', 'counter', 'animation', 'numbers', 'scroll'],
    usage: 'Stats section, results, KPIs, metrics display',
    importPath: '@/components/shared/MotionWrap',
    props: { value: 'number', suffix: 'string', label: 'string' },
  },
  {
    id: 'gradient-text',
    name: 'Gradient Text',
    description: 'Text with animated gradient from accent to purple to blue',
    tags: ['text', 'gradient', 'heading', 'hero', 'title', 'accent'],
    usage: 'Hero headings, featured section titles, brand highlights',
    importPath: '@/components/shared/MotionWrap',
    props: { text: 'string', className: 'string' },
  },
  {
    id: 'draggable-marquee',
    name: 'Draggable Marquee',
    description: 'Interactive draggable horizontal scroll with duplicated items',
    tags: ['marquee', 'draggable', 'scroll', 'logos', 'brands', 'interactive'],
    usage: 'Client logos, technology stack, feature labels',
    importPath: '@/components/shared/MotionWrap',
    props: { items: 'string[]' },
  },
  {
    id: 'pill-tags',
    name: 'Pill Tags',
    description: 'Floating pill-shaped tags with staggered entrance and hover effect',
    tags: ['pills', 'tags', 'floating', 'labels', 'badges', 'skills'],
    usage: 'Skills display, technologies, floating around headings',
    importPath: '@/components/shared/MotionWrap',
    props: { tags: 'string[]' },
  },
  {
    id: 'hover-lift-card',
    name: 'Hover Lift Card',
    description: 'Card with glass morphism, border, and lift animation on hover',
    tags: ['card', 'hover', 'lift', 'glass', 'feature', 'pricing'],
    usage: 'Feature grids, pricing tiers, team members, testimonials',
    importPath: '@/components/shared/MotionWrap',
    props: { children: 'ReactNode', className: 'string' },
  },
  {
    id: 'text-reveal',
    name: 'Text Reveal',
    description: 'Per-word text animation with blur + translateY on scroll reveal',
    tags: ['text', 'reveal', 'animation', 'scroll', 'heading', 'title'],
    usage: 'Section headings, hero titles, any prominent text',
    importPath: '@/components/shared/MotionWrap',
    props: { text: 'string', delay: 'number (0)', stagger: 'number (0.03)' },
  },
  {
    id: 'motion-wrap',
    name: 'Motion Wrap',
    description: 'Generic Framer Motion wrapper with preset animation variants',
    tags: ['animation', 'wrapper', 'framer-motion', 'scroll', 'entrance'],
    usage: 'Wrap any section or element to add scroll-triggered entrance animation',
    importPath: '@/components/shared/MotionWrap',
    props: { variant: 'AnimationVariant', delay: 'number', children: 'ReactNode' },
  },
  {
    id: 'particle-background',
    name: 'Particle Background',
    description: 'Animated 3D particle field with rotation',
    tags: ['particles', 'background', '3d', 'animated', 'ambient'],
    usage: 'Hero backgrounds, CTA sections, ambient decorative elements',
    importPath: '@3d-builder/engine',
    props: { count: 'number (100)', color: 'string (#ff4d2e)' },
  },
  {
    id: 'noise-overlay',
    name: 'Noise Texture Overlay',
    description: 'Subtle film grain SVG noise texture overlay',
    tags: ['noise', 'texture', 'overlay', 'grain', 'effect', 'film'],
    usage: 'Subtle texture over any section for premium feel',
    importPath: '@/components/shared/MotionWrap',
    props: {},
  },
  {
    id: 'grid-overlay',
    name: 'Grid Overlay',
    description: 'Subtle column grid lines overlay for structured backgrounds',
    tags: ['grid', 'overlay', 'layout', 'design', 'background', 'lines'],
    usage: 'Subtle background pattern for agency/designer sites',
    importPath: '@/components/shared/MotionWrap',
    props: { cols: 'number (8)' },
  },
];

// Section-level components (assembled from primitives)
export const SECTION_REGISTRY: ComponentMeta[] = [
  {
    id: 'hero-tech',
    name: 'Hero: Tech 3D',
    description: 'Fullscreen dark hero with 3D scene, gradient heading, CTA',
    tags: ['hero', 'tech', '3d', 'dark', 'fullscreen', 'full-viewport'],
    usage: 'Landing page hero for tech startups, SaaS, developer tools',
    importPath: '@/components/shared/MotionWrap',
    props: { heading: 'string', subtitle: 'string', cta: '{text, url}' },
  },
  {
    id: 'hero-minimal',
    name: 'Hero: Minimal Dark',
    description: 'Centered minimal hero with clean typography on dark background',
    tags: ['hero', 'minimal', 'dark', 'elegant', 'centered', 'clean'],
    usage: 'Agency sites, creative portfolios, professional services',
    importPath: '@/components/shared/MotionWrap',
    props: { heading: 'string', subtitle: 'string', cta: '{text, url}' },
  },
  {
    id: 'features-grid',
    name: 'Features: Grid Cards',
    description: '3-column grid of animated feature cards with hover lift',
    tags: ['features', 'grid', 'cards', 'hover', 'animated', '3-column'],
    usage: 'Features section, benefits, capabilities showcase',
    importPath: '@/components/shared/MotionWrap',
    props: { heading: 'string', subtitle: 'string' },
  },
  {
    id: 'case-study-showcase',
    name: 'Case Study Showcase',
    description: 'Dark section with project cards, image placeholders, hover effects',
    tags: ['work', 'showcase', 'portfolio', 'case-study', 'cards', 'dark'],
    usage: 'Portfolio, work showcase, case studies, project grid',
    importPath: '@/components/shared/MotionWrap',
    props: { heading: 'string', subtitle: 'string' },
  },
  {
    id: 'cta-particles',
    name: 'CTA: Particle Background',
    description: 'Call-to-action section with gradient radial background and animated entrance',
    tags: ['cta', 'call-to-action', 'particles', 'conversion', 'dark'],
    usage: 'Bottom-of-page CTA, newsletter signup, trial promotion',
    importPath: '@/components/shared/MotionWrap',
    props: { heading: 'string', subtitle: 'string', cta: '{text, url}' },
  },
];

export function searchComponents(query: string, limit = 5): ComponentMeta[] {
  const q = query.toLowerCase();
  const all = [...COMPONENT_REGISTRY, ...SECTION_REGISTRY];
  
  // Score by tag match
  const scored = all.map(c => {
    let score = 0;
    const tagMatch = c.tags.some(t => q.includes(t.toLowerCase()) || t.toLowerCase().includes(q));
    if (tagMatch) score += 10;
    if (c.name.toLowerCase().includes(q)) score += 5;
    if (c.description.toLowerCase().includes(q)) score += 3;
    if (c.usage.toLowerCase().includes(q)) score += 2;
    return { ...c, score };
  });

  return scored.sort((a, b) => b.score - a.score).slice(0, limit);
}

export function getComponent(id: string): ComponentMeta | undefined {
  return [...COMPONENT_REGISTRY, ...SECTION_REGISTRY].find(c => c.id === id);
}
