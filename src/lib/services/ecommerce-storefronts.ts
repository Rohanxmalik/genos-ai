import type { ServiceDetail } from './types'

export const service: ServiceDetail = {
  slug: 'ecommerce-storefronts',
  group: 'web',
  name: 'Commerce Engineering',
  navLabel: 'Commerce Engineering',
  kicker: 'Shopify · headless commerce · checkout flows',
  headline: 'Storefronts engineered for conversion, from first click to fulfillment.',
  summary:
    'Shopify and headless storefronts with fast checkout flows, product discovery and integrations into your fulfillment, CRM and marketing stack. Conversion is a design constraint from the start, not an afterthought.',
  relief: 'Runs product discovery, checkout and the hand-off to fulfillment, so your team is selling, not fixing the shop.',
  keeps: 'The catalogue, the pricing and the customer relationships.',
  metaTitle: 'Commerce Engineering: Shopify and Headless Storefronts',
  metaDescription:
    'GenosAI engineers Shopify stores, headless commerce sites and custom checkout flows, built for conversion. A fixed quote before any work starts; live in 1–3 months.',
  timeline: '1–3 months',
  stats: [
    { value: '1–3 months', label: 'delivery time for a storefront' },
    { value: '5', label: 'kinds of store built: Shopify, headless, subscription, wholesale and migrations' },
    { value: '3', label: 'systems wired in from the start: fulfillment, CRM and marketing' },
  ],
  builds: [
    {
      title: 'Custom Shopify storefronts',
      text: 'Custom Shopify themes built exactly to the design, product page optimization and full app stack configuration.',
    },
    {
      title: 'Headless commerce sites',
      text: 'A Next.js frontend on Shopify or a custom backend, for full control over design and performance.',
    },
    {
      title: 'Subscription storefronts',
      text: 'Recharge or custom subscription logic with flexible billing, pause and cancellation flows.',
    },
    {
      title: 'B2B and wholesale portals',
      text: 'Trade accounts, tiered pricing, bulk ordering and net-terms checkout for business buyers.',
    },
    {
      title: 'Store migrations',
      text: 'Migration from WooCommerce, Wix, Squarespace or a legacy platform: products, customers, order history and SEO metadata moved, with redirects mapped to protect search rankings.',
    },
  ],
  fit: [
    'A new D2C brand that should start on solid infrastructure',
    'A store that looks dated, loads slowly or converts poorly',
    'A move away from WooCommerce, Wix or a custom legacy store',
    'Physical or digital products that need subscription or bundle logic',
    'A store connected to CRM, email and fulfillment in one pipeline',
  ],
  tiers: [
    { name: 'Shopify theme and setup', detail: 'Custom theme, product setup, payment configuration, app stack' },
    { name: 'Custom headless storefront', detail: 'Next.js frontend, headless CMS, custom checkout flow' },
    { name: 'Full e-commerce platform', detail: 'Subscriptions, inventory management, CRM integration, B2B' },
  ],
  stack: ['Shopify', 'Shopify Storefront API', 'Next.js', 'Recharge', 'Klaviyo', 'Mailchimp', 'HubSpot', 'Gorgias', 'Yotpo', 'ShipBob', 'EasyPost'],
  faqs: [
    {
      question: 'Do you build on Shopify or fully custom?',
      answer:
        'We build on either. Shopify suits most D2C brands: fast to launch, a large app ecosystem and reliable infrastructure. Headless (Next.js on the Shopify Storefront API or a custom backend) is right when you need full design control, complex logic or deep integrations.',
    },
    {
      question: 'Can you migrate our existing store?',
      answer:
        'Yes. We migrate products, customer data, order history and SEO metadata. Redirects are mapped to protect your search rankings, and the migration is tested on staging before it goes live.',
    },
    {
      question: 'Which integrations do you support?',
      answer:
        'Klaviyo, Mailchimp, HubSpot, Recharge for subscriptions, Gorgias, Yotpo, ShipBob, EasyPost and most major fulfillment and marketing tools. Custom integrations are built against the API.',
    },
    {
      question: 'Do you optimize for conversion rate?',
      answer:
        'Yes. Conversion is a core design constraint, not an afterthought. We apply conversion rate optimization to product pages, add-to-cart flows, checkout, and upsell and cross-sell placement. A/B testing is available after launch.',
    },
    {
      question: 'What does an e-commerce store cost?',
      answer:
        'It depends on scope: a custom Shopify theme and setup, a headless storefront with custom checkout, or a full platform with subscriptions, inventory and CRM integration. You get a ballpark figure on the free discovery call and a fixed quote before any work starts. After launch, the retainer is about 10% of the build price a month.',
    },
  ],
}
