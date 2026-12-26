import {
  COUNTRIES_SHORT,
  FACT_TEXT,
  PROOF_LINE,
  RESULTS,
  RESULTS_SENTENCE,
} from '@/lib/site-facts'

export type Faq = { question: string; answer: string }

// Shown on the home page and sent to search engines as FAQPage structured data,
// so the two can never disagree.
export const FAQS: Faq[] = [
  {
    question: 'What is GenosAI?',
    answer: `GenosAI is a global AI automation agency that builds custom AI chatbots, voice AI agents, workflow automation systems, and intelligent business platforms. Headquartered in India and serving clients across the ${COUNTRIES_SHORT}, GenosAI builds on ${PROOF_LINE}, delivered by our founder.`,
  },
  {
    question: 'What AI technologies does GenosAI use?',
    answer:
      'GenosAI leverages the most advanced AI technologies including OpenAI GPT-4o, Anthropic Claude, Google Gemini, Meta LLaMA, Mistral, and DeepSeek for language models. For automation, we use Make, n8n, Zapier, LangChain, LangGraph, and CrewAI. Our development stack includes Next.js, React, Node.js, Python, FastAPI, PostgreSQL, Supabase, AWS, and Docker.',
  },
  {
    question: 'How is GenosAI different from other AI agencies?',
    answer: `GenosAI stands out with ${PROOF_LINE}, delivered by our founder. We are engineers, not salespeople. Every system we build is production-grade from day one. We combine deep AI expertise with operational understanding, delivering measurable results like ${RESULTS.manualWork} and ${RESULTS.responseTime}.`,
  },
  {
    question: 'What kind of businesses does GenosAI work with?',
    answer:
      'GenosAI works with startups, SMBs, and enterprise teams across any industry. If your business has manual processes that slow you down, we can automate them. Our clients span SaaS, real estate, logistics, e-commerce, healthcare, and professional services.',
  },
  {
    question: 'How long does a typical GenosAI project take?',
    answer: `Most GenosAI projects ship in ${FACT_TEXT.delivery}, depending on complexity. Every project starts with a 1–2 week company audit; a typical automation then takes about a month to build, and larger systems with custom integrations take longer. We give you an exact timeline before we start.`,
  },
  {
    question: 'Do you work with clients outside of your timezone?',
    answer: `Absolutely. GenosAI has delivered projects across ${FACT_TEXT.countries} countries and multiple timezones. We use async communication, structured updates, and overlap windows to keep every project moving without delays.`,
  },
  {
    question: 'What does a typical GenosAI engagement cost?',
    answer: `Every project is scoped to your needs. You get a ballpark figure on the free discovery call and a fixed quote before any work starts. After launch, the retainer is ${FACT_TEXT.retainer}. There are no hidden fees.`,
  },
  {
    question: 'Will I need to maintain the system after launch?',
    answer:
      `GenosAI builds systems that run independently. On the retainer, ${FACT_TEXT.retainer}, we maintain and tune them and make the changes you ask for as you use them. ${FACT_TEXT.retainerRule}`,
  },
  {
    question: "What if I'm not sure what I need?",
    answer:
      "That's exactly what the free discovery call is for. GenosAI will audit your current setup, identify automation opportunities, and recommend a plan. No commitment required.",
  },
  {
    question: 'Can GenosAI build a custom AI solution for my specific industry?',
    answer:
      'Yes. GenosAI has delivered custom AI solutions across SaaS, real estate, logistics, e-commerce, healthcare, and professional services. Whether you need computer vision, NLP pipelines, recommendation engines, or automated decision systems, we build production-grade AI tailored to your industry requirements.',
  },
  {
    question: 'Does GenosAI offer AI voice agents for outbound calling?',
    answer:
      'Yes. GenosAI builds AI voice agents that make 500+ outbound calls per day, qualify leads in real-time, book appointments automatically, and sync all conversation data back to your CRM. Our voice AI systems have helped clients achieve 3x more meetings and 80% less manual effort.',
  },
  {
    question: 'What results can I expect from working with GenosAI?',
    answer: `GenosAI clients have seen ${RESULTS_SENTENCE}, along with significant cost savings. For example, one logistics client saved $2,400/month by replacing 4 SaaS subscriptions with a single GenosAI-built automation suite.`,
  },
]
