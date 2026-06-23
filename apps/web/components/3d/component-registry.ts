// ================================================
// EXPANDED: 50+ Premium Component Registry
// With semantic search, embeddings, and category browsing
// ================================================

export interface ComponentMeta {
  id: string;
  name: string;
  description: string;
  tags: string[];
  category: 'hero' | 'features' | 'showcase' | 'interactive' | 'conversion' | 'content' | 'navigation' | 'effect';
  complexity: 1 | 2 | 3; // 1=single element, 2=composite, 3=full section
  usage: string;
  importPath: string;
  props: Record<string, string>;
  embedding?: number[]; // Pre-computed for semantic search
}

export const COMPONENT_REGISTRY: ComponentMeta[] = [
  // ===== HEROES (8) =====
  {
    id: 'hero-tech-3d',
    name: 'Hero: Tech 3D',
    description: 'Fullscreen dark hero with animated torus knot, gradient heading, glow CTA',
    tags: ['hero', 'tech', '3d', 'dark', 'fullscreen', 'torus', 'knot', 'gradient', 'animated'],
    category: 'hero', complexity: 3,
    usage: 'Tech startups, SaaS products, developer tools',
    importPath: '@3d-builder/engine',
    props: { heading: 'string', subtitle: 'string', cta: '{text, url}', globeColor: '#ff4d2e' },
  },
  {
    id: 'hero-minimal-clean',
    name: 'Hero: Minimal Clean',
    description: 'Centered clean typography with subtle 3D wireframe accent, smooth fade entrance',
    tags: ['hero', 'minimal', 'clean', 'centered', 'elegant', 'wireframe'],
    category: 'hero', complexity: 2,
    usage: 'Agency sites, creative portfolios, professional services',
    importPath: '@/components/shared/MotionWrap',
    props: { heading: 'string', subtitle: 'string', cta: '{text, url}' },
  },
  {
    id: 'hero-video-mask',
    name: 'Hero: Video Mask',
    description: 'Fullscreen video background with 3D text overlay, dark gradient vignette',
    tags: ['hero', 'video', 'mask', 'fullscreen', 'cinematic', 'text-overlay'],
    category: 'hero', complexity: 3,
    usage: 'Film studios, gaming, entertainment, product launches',
    importPath: '@/components/shared/MotionWrap',
    props: { videoUrl: 'string', heading: 'string', cta: '{text, url}' },
  },
  {
    id: 'hero-split-screen',
    name: 'Hero: Split Screen',
    description: '50/50 split with 3D scene on one side, text + CTA on the other',
    tags: ['hero', 'split', '3d', 'interactive', 'dual'],
    category: 'hero', complexity: 2,
    usage: 'Agencies showcasing work, product demos, side-by-side comparisons',
    importPath: '@/components/shared/MotionWrap',
    props: { leftContent: 'ReactNode', rightScene: 'ReactNode', cta: '{text, url}' },
  },
  {
    id: 'hero-particle-field',
    name: 'Hero: Particle Field',
    description: 'Fullscreen interactive particle field that responds to mouse movement',
    tags: ['hero', 'particles', 'interactive', 'mouse', 'fullscreen', 'ambient'],
    category: 'hero', complexity: 3,
    usage: 'Creative agencies, tech showcases, immersive brand experiences',
    importPath: '@3d-builder/engine',
    props: { particleCount: 'number (200)', color: '#ff4d2e', heading: 'string' },
  },
  {
    id: 'hero-globe-spin',
    name: 'Hero: Globe Spin',
    description: '3D wireframe globe as centerpiece with orbiting geometry rings',
    tags: ['hero', 'globe', 'wireframe', 'spin', 'tech', 'world', 'orbital'],
    category: 'hero', complexity: 3,
    usage: 'Global companies, international brands, travel, logistics',
    importPath: '@3d-builder/engine',
    props: { heading: 'string', globeColor: '#ff4d2e', wireframeColor: '#ffffff' },
  },
  {
    id: 'hero-gradient-mesh',
    name: 'Hero: Gradient Mesh',
    description: 'Animated gradient mesh background with floating 3D geometry',
    tags: ['hero', 'gradient', 'mesh', 'animated', 'abstract', 'colorful'],
    category: 'hero', complexity: 2,
    usage: 'Creative studios, fashion, artists, modern brands',
    importPath: '@/components/shared/MotionWrap',
    props: { colors: 'string[]', heading: 'string', speed: 'number (1)' },
  },
  {
    id: 'hero-product-3d',
    name: 'Hero: Product 3D',
    description: '3D product showcase with auto-rotation, zoom on hover, specs overlay',
    tags: ['hero', 'product', '3d', 'showcase', 'ecommerce', 'rotate'],
    category: 'hero', complexity: 3,
    usage: 'E-commerce, product launches, hardware companies',
    importPath: '@3d-builder/engine',
    props: { modelUrl: 'string', productName: 'string', cta: '{text, url}', colors: 'string[]' },
  },

  // ===== FEATURES (8) =====
  {
    id: 'features-grid-cards',
    name: 'Features: Grid Cards',
    description: '3-column grid of animated cards with hover lift, icons, and staggered entrance',
    tags: ['features', 'grid', 'cards', 'hover', 'animated', '3-column', 'icons'],
    category: 'features', complexity: 2,
    usage: 'Feature highlights, benefits, capabilities, services',
    importPath: '@/components/shared/MotionWrap',
    props: { items: 'FeatureItem[]', columns: '3' },
  },
  {
    id: 'features-timeline',
    name: 'Features: Scroll Timeline',
    description: 'Vertical scroll-driven timeline with 3D elements at each milestone',
    tags: ['features', 'timeline', 'scroll', '3d', 'animated', 'vertical'],
    category: 'features', complexity: 3,
    usage: 'Company history, product roadmaps, step-by-step processes',
    importPath: '@/components/shared/MotionWrap',
    props: { milestones: 'TimelineItem[]', accentColor: '#ff4d2e' },
  },
  {
    id: 'features-isometric',
    name: 'Features: Isometric Grid',
    description: '3D isometric grid with floating feature cubes, hover tilt effect',
    tags: ['features', 'isometric', '3d', 'grid', 'cubes', 'hover', 'tilt'],
    category: 'features', complexity: 3,
    usage: 'Design studios, creative agencies, tech products',
    importPath: '@3d-builder/engine',
    props: { items: 'FeatureItem[]', cubeColor: '#ff4d2e' },
  },
  {
    id: 'features-horizontal-scroll',
    name: 'Features: Horizontal Scroll',
    description: 'Horizontal scroll snapping through feature panels with 3D depth',
    tags: ['features', 'horizontal', 'scroll', 'snap', '3d', 'panels'],
    category: 'features', complexity: 3,
    usage: 'Product tours, storytelling, feature deep-dives',
    importPath: '@/components/shared/MotionWrap',
    props: { panels: 'FeaturePanel[]' },
  },
  {
    id: 'features-accordion-3d',
    name: 'Features: 3D Accordion',
    description: '3D layered accordion with depth, each layer expands with content',
    tags: ['features', 'accordion', '3d', 'layered', 'expandable', 'depth'],
    category: 'features', complexity: 2,
    usage: 'FAQs, service details, product specifications',
    importPath: '@/components/shared/MotionWrap',
    props: { items: 'AccordionItem[]', openIndex: 'number (0)' },
  },
  {
    id: 'features-numbers',
    name: 'Features: Animated Stats',
    description: 'Large animated number counters with labels, scroll-triggered count-up',
    tags: ['features', 'stats', 'numbers', 'animated', 'counter', 'scroll'],
    category: 'features', complexity: 1,
    usage: 'Results, metrics, KPIs, achievements',
    importPath: '@/components/shared/MotionWrap',
    props: { stats: '{value:number, suffix:string, label:string}[]' },
  },
  {
    id: 'features-icon-grid',
    name: 'Features: Icon Grid',
    description: 'Clean icon grid with 3D floating icons, subtle background glow',
    tags: ['features', 'icons', 'grid', '3d', 'floating', 'glow'],
    category: 'features', complexity: 2,
    usage: 'Service offerings, technology stack, capabilities',
    importPath: '@3d-builder/engine',
    props: { items: 'IconItem[]', gridCols: '4' },
  },
  {
    id: 'features-comparison',
    name: 'Features: Comparison Slider',
    description: 'Before/after comparison with draggable slider, 3D on both sides',
    tags: ['features', 'comparison', 'slider', 'before-after', 'interactive', '3d'],
    category: 'features', complexity: 3,
    usage: 'Product comparisons, visual results, transformations',
    importPath: '@/components/shared/MotionWrap',
    props: { before: 'ReactNode', after: 'ReactNode', label: 'string' },
  },

  // ===== SHOWCASE (6) =====
  {
    id: 'showcase-portfolio-grid',
    name: 'Showcase: Portfolio Grid',
    description: 'Dark grid of project cards with 3D image thumbnails, hover scale effect',
    tags: ['showcase', 'portfolio', 'grid', 'dark', 'cards', 'hover', '3d'],
    category: 'showcase', complexity: 2,
    usage: 'Portfolios, case studies, project galleries',
    importPath: '@/components/shared/MotionWrap',
    props: { projects: 'ProjectItem[]' },
  },
  {
    id: 'showcase-lightbox-3d',
    name: 'Showcase: 3D Lightbox',
    description: 'Fullscreen 3D lightbox gallery with orbital navigation',
    tags: ['showcase', 'lightbox', '3d', 'gallery', 'orbital', 'fullscreen'],
    category: 'showcase', complexity: 3,
    usage: 'Photography, art, product galleries, portfolios',
    importPath: '@3d-builder/engine',
    props: { images: 'string[]', autoPlay: 'boolean' },
  },
  {
    id: 'showcase-masonry',
    name: 'Showcase: Masonry Grid',
    description: 'Masonry layout with 3D hover tilt on each card',
    tags: ['showcase', 'masonry', 'grid', 'hover', 'tilt', '3d'],
    category: 'showcase', complexity: 2,
    usage: 'Creative portfolios, image galleries, blogs',
    importPath: '@/components/shared/MotionWrap',
    props: { items: 'MasonryItem[]', columns: '3' },
  },
  {
    id: 'showcase-carousel-3d',
    name: 'Showcase: 3D Carousel',
    description: '3D rotating carousel with depth, drag to spin, auto-rotate option',
    tags: ['showcase', 'carousel', '3d', 'rotating', 'drag', 'depth'],
    category: 'showcase', complexity: 3,
    usage: 'Featured work, testimonials, product showcases',
    importPath: '@3d-builder/engine',
    props: { items: 'CarouselItem[]', autoRotate: 'boolean' },
  },
  {
    id: 'showcase-parallax',
    name: 'Showcase: Parallax Gallery',
    description: 'Deep parallax scrolling gallery with 3D depth layers',
    tags: ['showcase', 'parallax', 'scrolling', 'depth', '3d', 'layers'],
    category: 'showcase', complexity: 2,
    usage: 'Immersive storytelling, brand experiences, long-form content',
    importPath: '@/components/shared/MotionWrap',
    props: { layers: 'ParallaxLayer[]', speed: 'number (0.5)' },
  },
  {
    id: 'showcase-testimonials',
    name: 'Showcase: 3D Testimonials',
    description: '3D rotating testimonial cards with avatar, quote, rating',
    tags: ['showcase', 'testimonials', '3d', 'cards', 'rotating', 'quotes'],
    category: 'showcase', complexity: 2,
    usage: 'Social proof, customer testimonials, reviews',
    importPath: '@/components/shared/MotionWrap',
    props: { testimonials: 'TestimonialItem[]', variant: "'carousel' | 'grid'" },
  },

  // ===== INTERACTIVE (7) =====
  {
    id: 'interactive-marquee',
    name: 'Interactive: Draggable Marquee',
    description: 'Draggable horizontal scroll with duplicated items and momentum',
    tags: ['interactive', 'marquee', 'draggable', 'scroll', 'momentum', 'horizontal'],
    category: 'interactive', complexity: 1,
    usage: 'Client logos, technology stack, recurring text',
    importPath: '@/components/shared/MotionWrap',
    props: { items: 'string[]', speed: 'number (1)' },
  },
  {
    id: 'interactive-pill-tags',
    name: 'Interactive: Pill Tags',
    description: 'Floating pill-shaped tags with staggered entrance and hover effects',
    tags: ['interactive', 'pills', 'tags', 'floating', 'hover', 'animated'],
    category: 'interactive', complexity: 1,
    usage: 'Skills, technologies, categories, filter tags',
    importPath: '@/components/shared/MotionWrap',
    props: { tags: 'string[]', layout: "'center' | 'scattered'" },
  },
  {
    id: 'interactive-3d-toggles',
    name: 'Interactive: 3D Toggles',
    description: '3D animated toggle switches for pricing/interactive controls',
    tags: ['interactive', 'toggle', '3d', 'animated', 'switch', 'pricing'],
    category: 'interactive', complexity: 2,
    usage: 'Pricing monthly/yearly toggle, dark/light mode, interactive controls',
    importPath: '@3d-builder/engine',
    props: { options: 'string[]', defaultValue: 'number (0)' },
  },
  {
    id: 'interactive-hover-board',
    name: 'Interactive: Hover Board',
    description: 'Grid of cells that light up on hover, creating a mouse-driven light show',
    tags: ['interactive', 'hover', 'grid', 'light', 'mouse', 'playful'],
    category: 'interactive', complexity: 2,
    usage: 'Creative backgrounds, interactive elements, engaging CTAs',
    importPath: '@/components/shared/MotionWrap',
    props: { rows: 'number (20)', cols: 'number (40)', colors: 'string[]' },
  },
  {
    id: 'interactive-3d-button',
    name: 'Interactive: 3D Button',
    description: '3D push button with depth, hover lift, click press effect',
    tags: ['interactive', 'button', '3d', 'push', 'hover', 'click', 'depth'],
    category: 'interactive', complexity: 1,
    usage: 'Primary CTAs, action buttons, navigation',
    importPath: '@/components/shared/MotionWrap',
    props: { text: 'string', variant: "'primary' | 'secondary' | 'ghost'", href: 'string' },
  },
  {
    id: 'interactive-slider-3d',
    name: 'Interactive: 3D Range Slider',
    description: '3D stylized range slider with track, thumb, and value display',
    tags: ['interactive', 'slider', 'range', '3d', 'input', 'value'],
    category: 'interactive', complexity: 2,
    usage: 'Price filters, customization controls, settings',
    importPath: '@3d-builder/engine',
    props: { min: 'number', max: 'number', defaultValue: 'number', label: 'string' },
  },
  {
    id: 'interactive-3d-map',
    name: 'Interactive: 3D Map',
    description: 'Interactive 3D globe map with pin markers, click-to-explore',
    tags: ['interactive', 'map', 'globe', '3d', 'pins', 'explore', 'locations'],
    category: 'interactive', complexity: 3,
    usage: 'Global presence, office locations, travel destinations',
    importPath: '@3d-builder/engine',
    props: { locations: '{lat:number, lng:number, label:string}[]', style: "'globe' | 'flat'" },
  },

  // ===== CONVERSION (6) =====
  {
    id: 'cta-particle',
    name: 'CTA: Particle Background',
    description: 'Call-to-action with animated particle field and glow button',
    tags: ['cta', 'call-to-action', 'particles', 'conversion', 'dark', 'glow'],
    category: 'conversion', complexity: 2,
    usage: 'Bottom-of-page CTA, newsletter signup, trial promotion',
    importPath: '@/components/shared/MotionWrap',
    props: { heading: 'string', subtitle: 'string', cta: '{text, url}' },
  },
  {
    id: 'cta-split-3d',
    name: 'CTA: Split with 3D',
    description: 'Split layout: CTA text on one side, interactive 3D scene on the other',
    tags: ['cta', 'split', '3d', 'conversion', 'interactive', 'dual'],
    category: 'conversion', complexity: 2,
    usage: 'High-conversion landing sections, demo requests',
    importPath: '@/components/shared/MotionWrap',
    props: { heading: 'string', cta: '{text, url}', scene: 'ReactNode' },
  },
  {
    id: 'cta-3d-form',
    name: 'CTA: 3D Contact Form',
    description: '3D animated contact form with floating labels and submit animation',
    tags: ['cta', 'form', '3d', 'contact', 'animated', 'floating'],
    category: 'conversion', complexity: 3,
    usage: 'Contact pages, lead generation, newsletter signup',
    importPath: '@/components/shared/MotionWrap',
    props: { fields: 'FormField[]', submitText: 'string', endpoint: 'string' },
  },
  {
    id: 'cta-countdown',
    name: 'CTA: Countdown Timer',
    description: '3D countdown timer with flipping numbers, urgency CTA',
    tags: ['cta', 'countdown', 'timer', '3d', 'urgency', 'flip'],
    category: 'conversion', complexity: 2,
    usage: 'Product launches, limited offers, event registration',
    importPath: '@/components/shared/MotionWrap',
    props: { targetDate: 'string', cta: '{text, url}' },
  },
  {
    id: 'cta-waitlist',
    name: 'CTA: Waitlist',
    description: 'Email waitlist with animated 3D progress indicator and social proof',
    tags: ['cta', 'waitlist', 'email', '3d', 'progress', 'social-proof'],
    category: 'conversion', complexity: 2,
    usage: 'Pre-launch, beta signups, early access programs',
    importPath: '@/components/shared/MotionWrap',
    props: { heading: 'string', waitlistCount: 'number', cta: 'string' },
  },
  {
    id: 'cta-sticky-bar',
    name: 'CTA: Sticky Bar',
    description: 'Fixed bottom bar with CTA, slides up on scroll, 3D icon',
    tags: ['cta', 'sticky', 'bar', 'fixed', 'bottom', '3d', 'conversion'],
    category: 'conversion', complexity: 1,
    usage: 'Mobile CTAs, promo bars, exit intent capture',
    importPath: '@/components/shared/MotionWrap',
    props: { text: 'string', cta: '{text, url}', showAfter: 'number (50)' },
  },

  // ===== CONTENT (6) =====
  {
    id: 'content-pricing-cards',
    name: 'Content: Pricing Cards',
    description: '3-tier pricing cards with hover lift, feature list, CTA, featured highlight',
    tags: ['content', 'pricing', 'cards', '3-tier', 'hover', 'comparison'],
    category: 'content', complexity: 2,
    usage: 'Pricing pages, subscription plans, product tiers',
    importPath: '@/components/shared/MotionWrap',
    props: { plans: 'PricingPlan[]', currency: "'$'", period: "'/month' | '/year'" },
  },
  {
    id: 'content-pricing-comparison',
    name: 'Content: Pricing Table',
    description: 'Full pricing comparison table with checkmarks, hover rows, 3D header',
    tags: ['content', 'pricing', 'table', 'comparison', 'checkmarks', '3d'],
    category: 'content', complexity: 2,
    usage: 'Detailed pricing, feature comparison, enterprise plans',
    importPath: '@/components/shared/MotionWrap',
    props: { plans: 'PricingPlan[]', features: 'string[]' },
  },
  {
    id: 'content-blog-card',
    name: 'Content: Blog Cards',
    description: 'Blog post cards with 3D image tilt, category tags, reading time',
    tags: ['content', 'blog', 'cards', '3d', 'tilt', 'tags', 'grid'],
    category: 'content', complexity: 2,
    usage: 'Blog listing, news section, articles grid',
    importPath: '@/components/shared/MotionWrap',
    props: { posts: 'BlogPost[]', layout: "'grid' | 'list'" },
  },
  {
    id: 'content-faq-accordion',
    name: 'Content: FAQ Accordion',
    description: 'Accordion FAQ with 3D open/close animation, search filter',
    tags: ['content', 'faq', 'accordion', '3d', 'animated', 'search'],
    category: 'content', complexity: 2,
    usage: 'FAQ pages, help centers, product questions',
    importPath: '@/components/shared/MotionWrap',
    props: { items: 'FAQItem[]', searchable: 'boolean' },
  },
  {
    id: 'content-team-grid',
    name: 'Content: Team Grid',
    description: 'Team member cards with 3D photo flip, bio on hover, social links',
    tags: ['content', 'team', 'grid', '3d', 'flip', 'hover', 'social'],
    category: 'content', complexity: 2,
    usage: 'About pages, team sections, company culture',
    importPath: '@/components/shared/MotionWrap',
    props: { members: 'TeamMember[]', layout: "'grid' | 'carousel'" },
  },
  {
    id: 'content-logo-cloud',
    name: 'Content: Logo Cloud',
    description: 'Animated logo cloud with 3D floating logos, auto-scroll',
    tags: ['content', 'logos', 'cloud', '3d', 'floating', 'animated', 'clients'],
    category: 'content', complexity: 1,
    usage: 'Client logos, partners, tech stack, trust badges',
    importPath: '@/components/shared/MotionWrap',
    props: { logos: 'string[]', animation: "'marquee' | 'grid' | 'cloud'" },
  },

  // ===== NAVIGATION (5) =====
  {
    id: 'nav-fixed-blur',
    name: 'Nav: Fixed Blur',
    description: 'Fixed navigation with glass blur on scroll, mobile hamburger, smooth links',
    tags: ['nav', 'fixed', 'blur', 'glass', 'scroll', 'mobile', 'hamburger'],
    category: 'navigation', complexity: 2,
    usage: 'Main navigation for all site types',
    importPath: '@/components/shared/MotionWrap',
    props: { links: '{label:string, href:string}[]', logo: 'string', cta: '{text, url}' },
  },
  {
    id: 'nav-mega-menu',
    name: 'Nav: Mega Menu',
    description: 'Full-width mega menu on hover, 3D columns, featured content',
    tags: ['nav', 'mega-menu', 'dropdown', '3d', 'columns', 'hover'],
    category: 'navigation', complexity: 3,
    usage: 'Large sites with many sections, e-commerce, content-rich sites',
    importPath: '@/components/shared/MotionWrap',
    props: { sections: 'MegaMenuItem[]' },
  },
  {
    id: 'nav-stacked',
    name: 'Nav: Stacked',
    description: 'Vertical stacked navigation with 3D depth, scroll indicator',
    tags: ['nav', 'stacked', 'vertical', '3d', 'scroll', 'side'],
    category: 'navigation', complexity: 1,
    usage: 'Documentation, one-page sites, creative portfolios',
    importPath: '@/components/shared/MotionWrap',
    props: { sections: 'string[]', activeColor: '#ff4d2e' },
  },
  {
    id: 'nav-progress-bar',
    name: 'Nav: Reading Progress',
    description: 'Thin progress bar at top showing scroll progress, 3D gradient',
    tags: ['nav', 'progress', 'reading', 'scroll', 'gradient', '3d'],
    category: 'navigation', complexity: 1,
    usage: 'Blog posts, long-form content, articles',
    importPath: '@/components/shared/MotionWrap',
    props: { color: '#ff4d2e', height: 'number (3)', position: "'top' | 'bottom'" },
  },
  {
    id: 'nav-breadcrumb-3d',
    name: 'Nav: 3D Breadcrumbs',
    description: '3D breadcrumb trail with depth, hover effect on each level',
    tags: ['nav', 'breadcrumb', '3d', 'depth', 'hover', 'trail'],
    category: 'navigation', complexity: 1,
    usage: 'Documentation, multi-level pages, nested content',
    importPath: '@/components/shared/MotionWrap',
    props: { path: '{label:string, href:string}[]', separator: "'/' | '→' | '▸'" },
  },

  // ===== EFFECTS (5) =====
  {
    id: 'effect-particle-bg',
    name: 'Effect: Particle Background',
    description: 'Animated 3D particle field with mouse interaction, configurable density',
    tags: ['effect', 'particles', 'background', '3d', 'animated', 'mouse'],
    category: 'effect', complexity: 2,
    usage: 'Hero backgrounds, section dividers, ambient effects',
    importPath: '@3d-builder/engine',
    props: { count: 'number (100)', color: '#ff4d2e', interactive: 'boolean' },
  },
  {
    id: 'effect-noise-overlay',
    name: 'Effect: Noise Texture',
    description: 'Subtle SVG noise grain overlay for premium film-like texture',
    tags: ['effect', 'noise', 'texture', 'overlay', 'grain', 'film'],
    category: 'effect', complexity: 1,
    usage: 'Premium texture over any section',
    importPath: '@/components/shared/MotionWrap',
    props: { opacity: 'number (0.015)', blendMode: "'overlay' | 'multiply'" },
  },
  {
    id: 'effect-grid-overlay',
    name: 'Effect: Grid Lines',
    description: 'Subtle column grid overlay for structured, editorial backgrounds',
    tags: ['effect', 'grid', 'lines', 'overlay', 'editorial', 'structure'],
    category: 'effect', complexity: 1,
    usage: 'Agency sites, editorial layouts, design portfolios',
    importPath: '@/components/shared/MotionWrap',
    props: { cols: 'number (8)', opacity: 'number (0.03)' },
  },
  {
    id: 'effect-gradient-mesh',
    name: 'Effect: Gradient Mesh',
    description: 'Animated gradient mesh with organic flowing colors',
    tags: ['effect', 'gradient', 'mesh', 'animated', 'organic', 'flowing'],
    category: 'effect', complexity: 2,
    usage: 'Section backgrounds, dividers, featured areas',
    importPath: '@/components/shared/MotionWrap',
    props: { colors: 'string[]', speed: 'number (1)', blur: 'number (40)' },
  },
  {
    id: 'effect-glow-ring',
    name: 'Effect: Glow Ring',
    description: 'Animated glowing ring with pulse animation, accent color',
    tags: ['effect', 'glow', 'ring', 'pulse', 'animated', 'accent'],
    category: 'effect', complexity: 1,
    usage: 'CTA backgrounds, hero accents, focus elements',
    importPath: '@3d-builder/engine',
    props: { color: '#ff4d2e', size: 'number (300)', pulseSpeed: 'number (2)' },
  },
];

// ===== SEMANTIC SEARCH =====
// Embedding-based search using text-embedding-3-small

export async function generateEmbedding(text: string): Promise<number[]> {
  // In production, use OpenAI embeddings
  // const { data } = await openai.embeddings.create({
  //   model: 'text-embedding-3-small',
  //   input: text,
  // });
  // return data[0].embedding;
  
  // For now, return a mock embedding
  return [];
}

export async function semanticSearch(query: string, limit: number = 5): Promise<ComponentMeta[]> {
  // In production:
  // 1. Generate embedding for the query
  // 2. Compare against pre-computed component embeddings
  // 3. Return top K matches by cosine similarity
  
  // For now, fall back to enhanced keyword matching
  return keywordSearch(query, limit);
}

export function keywordSearch(query: string, limit: number = 5): ComponentMeta[] {
  const q = query.toLowerCase();
  const words = q.split(/\s+/).filter(w => w.length > 2);
  
  const scored = COMPONENT_REGISTRY.map(c => {
    let score = 0;
    
    // Tag match (highest weight)
    for (const word of words) {
      for (const tag of c.tags) {
        if (tag.includes(word) || word.includes(tag)) score += 10;
      }
      if (c.name.toLowerCase().includes(word)) score += 8;
      if (c.description.toLowerCase().includes(word)) score += 5;
      if (c.category.toLowerCase().includes(word)) score += 3;
      if (c.usage.toLowerCase().includes(word)) score += 2;
    }
    
    return { ...c, score };
  });

  return scored
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .filter(c => c.score > 0);
}

export function getComponent(id: string): ComponentMeta | undefined {
  return COMPONENT_REGISTRY.find(c => c.id === id);
}

export function getComponentsByCategory(category: ComponentMeta['category']): ComponentMeta[] {
  return COMPONENT_REGISTRY.filter(c => c.category === category);
}

export function getAllComponents(): ComponentMeta[] {
  return COMPONENT_REGISTRY;
}
