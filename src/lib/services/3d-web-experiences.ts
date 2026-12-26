import type { ServiceDetail } from './types'

export const service: ServiceDetail = {
  slug: '3d-web-experiences',
  group: 'web',
  name: 'Immersive 3D Experiences',
  navLabel: '3D Experiences',
  kicker: 'Three.js · WebGL · GSAP',
  headline: 'Scroll-driven 3D in the browser, with most builds scoring 90+ on Lighthouse.',
  summary:
    'Custom WebGL scenes, scroll-driven 3D environments and real-time product configurators, built with Three.js and GSAP to a performance budget set upfront and tested on real devices.',
  relief: 'Lets customers explore the product themselves, in the browser, before they speak to your team.',
  keeps: 'The brand and the story. You approve every scene before it ships.',
  metaTitle: 'Immersive 3D Web Experiences',
  metaDescription:
    'GenosAI builds scroll-driven 3D websites, WebGL product configurators and custom Three.js scenes. A fixed quote before any work starts; live in 1–2 months.',
  timeline: '1–2 months',
  stats: [
    { value: '90+', label: 'Lighthouse score on most builds, with a performance report before handoff' },
    { value: '1 month', label: 'to ship a scroll-animated landing page' },
    { value: '2 months', label: 'for a full multi-page 3D site with custom scenes and interactions' },
  ],
  builds: [
    {
      title: 'Scroll-driven landing pages',
      text: 'GSAP ScrollTrigger animations, parallax depth layers and scene transitions tied to scroll position.',
    },
    {
      title: 'Product configurators',
      text: 'Real-time 3D product viewers where users rotate, zoom and customize color and material in the browser.',
    },
    {
      title: 'WebGL hero sections',
      text: 'Particle systems, fluid simulations and shader-based visuals in place of a static hero image.',
    },
    {
      title: 'Multi-page 3D sites',
      text: 'Immersive navigation flows, a custom 3D environment for each section and cinematic page transitions.',
    },
    {
      title: 'Portfolio and showcase sites',
      text: '3D portfolio and showcase sites for agencies, studios and product companies, where design is the selling point.',
    },
  ],
  fit: [
    'A site meant to win awards and be shared in design communities',
    'A premium physical or digital product that needs a premium showcase',
    'A creative agency, studio or brand where design is the selling point',
    'A product launch that needs a top-of-funnel landing page that converts',
    'Template builders already tried, and a custom-built site wanted',
  ],
  tiers: [
    { name: 'Animated 3D landing page', detail: 'GSAP scroll animations, WebGL hero, single page' },
    { name: 'Interactive 3D product experience', detail: 'Real-time configurator, WebGL renderer, model integration' },
    { name: 'Full multi-page 3D site', detail: 'Multi-page, custom 3D scenes, cinematic transitions' },
  ],
  stack: ['Three.js', 'React Three Fiber', 'WebGL', 'GSAP', 'GSAP ScrollTrigger', 'Blender', 'glTF/GLB'],
  faqs: [
    {
      question: 'Which tools do you build 3D sites with?',
      answer:
        'Three.js, React Three Fiber, GSAP and WebGL. Scroll-driven animation runs on GSAP ScrollTrigger. For 3D models we accept glTF/GLB files or create them in Blender.',
    },
    {
      question: 'Do 3D sites work on mobile?',
      answer:
        'Yes. We build with progressive enhancement: full 3D on desktop, with a graceful fallback to optimized 2D animations on mobile. Performance budgets are set upfront and tested on real devices.',
    },
    {
      question: 'How long does a 3D site take to build?',
      answer:
        'A scroll-animated landing page ships in about a month. A full multi-page 3D site with custom scenes and interactions takes about two. The timeline depends on asset availability and revision rounds.',
    },
    {
      question: 'Will it affect page load speed?',
      answer:
        'We optimize every 3D asset: compressed textures, lazy-loaded scenes and LOD switching. Most builds hit 90+ Lighthouse scores, and we share performance reports before handoff.',
    },
    {
      question: 'What does a 3D site cost?',
      answer:
        'It depends on scope: an animated landing page, an interactive 3D product experience or a full multi-page 3D site with custom scenes. You get a ballpark figure on the free discovery call and a fixed quote before any work starts. After launch, the retainer is about 10% of the build price a month.',
    },
  ],
}
