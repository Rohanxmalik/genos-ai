import type { ServiceDetail } from './types'

export const service: ServiceDetail = {
  slug: 'lifecycle-automation',
  formerSlug: 'ai-marketing-automation',
  group: 'ai',
  name: 'Revenue Lifecycle Automation',
  navLabel: 'Lifecycle Automation',
  kicker: 'Behavioral triggers · scoring models · LLM content',
  headline: 'Every lead scored on behavior and moved to revenue. Trial-to-paid from 8% to 14% for one SaaS client.',
  summary:
    'Event-driven sequences that score every lead on behavior, generate personalized copy with LLMs and coordinate email, SMS and LinkedIn from one system, synced to your CRM.',
  relief: 'Sends the follow-ups, reminders and onboarding messages that otherwise wait for someone to find the time.',
  keeps: 'The message, the offer and the relationship. Your team sets the rules and can step in at any point.',
  metaTitle: 'Revenue Lifecycle Automation',
  metaDescription:
    'GenosAI engineers lifecycle automation: behavior-triggered sequences, lead scoring and LLM-personalized content. A fixed quote before any work starts; live in 1–2 months.',
  timeline: '1–2 months',
  stats: [
    { value: '8% → 14%', label: 'trial-to-paid conversion for one SaaS client after deploying a nurture sequence' },
    { value: '3–5x', label: 'better email open rates from behavioral triggers than from broadcast campaigns' },
    { value: '35%', label: 'higher conversion on lead capture forms, typical for our clients' },
  ],
  builds: [
    {
      title: 'Behavior-triggered sequences',
      text: 'Multi-step email sequences that fire on what a lead does, not only on a schedule, which raises open rates and conversions.',
    },
    {
      title: 'Lead scoring models',
      text: 'Scores every lead on engagement, demographics and behavior, and surfaces the highest-scoring prospects to your sales team in real time.',
    },
    {
      title: 'LLM-personalized content',
      text: 'Generates email copy for each lead from their industry, role and engagement history using LLMs, which goes beyond variable substitution.',
    },
    {
      title: 'Re-engagement campaigns',
      text: 'Identifies cold leads in your CRM automatically and re-engages them with AI-written messages timed for the best chance of a response.',
    },
    {
      title: 'Multi-channel orchestration',
      text: 'Coordinates email, SMS and LinkedIn touchpoints from a single system that tracks every interaction.',
    },
  ],
  fit: [
    'A CRM full of leads that are not nurtured consistently',
    'The same email going to everyone, and low conversions',
    'Marketing that should run while your team closes',
    'A sales team that needs lead scoring to prioritize its pipeline',
    'SaaS, professional services, e-commerce or B2B sales',
  ],
  tiers: [
    { name: 'Email nurture sequence', detail: '5–7 emails, behavioral triggers, CRM sync' },
    { name: 'Scoring and nurture system', detail: 'Behavioral scoring, segmented sequences, sales alerts' },
    { name: 'Full lifecycle system', detail: 'LLM-personalized content, multi-channel orchestration, analytics dashboard' },
  ],
  stack: ['ActiveCampaign', 'Klaviyo', 'Mailchimp', 'HubSpot', 'Custom SMTP', 'n8n', 'Google Gemini'],
  faqs: [
    {
      question: 'What does lifecycle automation cost?',
      answer:
        'It depends on scope: an email nurture sequence, a scoring and nurture system, or a full multi-channel lifecycle system with an analytics dashboard. You get a ballpark figure on the free discovery call and a fixed quote before any work starts. After launch, the retainer is about 10% of the build price a month.',
    },
    {
      question: 'Which email platforms do you integrate with?',
      answer:
        'We build on your existing email platform: ActiveCampaign, Klaviyo, Mailchimp, HubSpot or a custom SMTP setup. We also integrate with your CRM, so lead scores and engagement data sync automatically.',
    },
    {
      question: 'How is this different from standard email marketing?',
      answer:
        'Standard email marketing sends the same message to everyone on a schedule. Our systems score leads on behavior, personalize messaging by engagement pattern and trigger sequences on specific actions, so each lead gets the message that matches what they just did.',
    },
    {
      question: 'Can you generate the email content with AI?',
      answer:
        "Yes. We build systems that generate personalized email content from each lead's industry, behavior and funnel stage. This goes beyond variable substitution: the model writes the message for that lead, which converts better than a template.",
    },
    {
      question: 'What results should we expect?',
      answer:
        'Our clients typically see 35% higher conversion rates on lead capture forms, 3–5x better email open rates from behavioral triggers than from broadcast campaigns, and manual follow-up tasks eliminated. One SaaS client went from 8% to 14% trial-to-paid conversion after deploying a nurture sequence.',
    },
  ],
  proof: 'ai-deal-sourcing-pipeline',
}
