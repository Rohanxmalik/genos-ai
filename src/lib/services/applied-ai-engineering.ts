import type { ServiceDetail } from './types'

export const service: ServiceDetail = {
  slug: 'applied-ai-engineering',
  formerSlug: 'custom-ai-solutions',
  group: 'ai',
  name: 'Applied AI Engineering',
  navLabel: 'Applied AI',
  kicker: 'Computer vision · document intelligence · decision systems',
  headline: 'Production-grade AI, engineered from the ground up for the problems off-the-shelf tools cannot solve.',
  summary:
    'Production AI systems built from the ground up for your industry and data: computer vision, document intelligence, recommendation engines, decision systems and enterprise platforms, with fine-tuning and retrieval-augmented generation where the problem calls for it.',
  relief: 'Takes on the reading, checking and counting that is particular to your business: documents, images, records.',
  keeps: 'Sign-off. Anything the system is unsure about is sent to a person to decide.',
  metaTitle: 'Applied AI Engineering',
  metaDescription:
    'GenosAI engineers production AI systems: computer vision, document intelligence, recommendation and decision engines. A fixed quote before any work starts; live in 2–6 months.',
  timeline: '2–6 months',
  stats: [
    { value: '5', label: 'kinds of system built to order: vision, documents, recommendations, decisions and platforms' },
    { value: '2 months', label: 'to ship a focused AI feature with a clear spec' },
    { value: '6', label: 'language model families we build on, from GPT-4o and Claude to Llama and DeepSeek' },
  ],
  builds: [
    {
      title: 'Computer vision systems',
      text: 'Object detection, image classification, quality inspection and visual data processing pipelines, with models trained on your specific domain.',
    },
    {
      title: 'Document intelligence',
      text: 'NLP pipelines that extract structured data from unstructured documents, classify content and analyze sentiment at scale.',
    },
    {
      title: 'Recommendation engines',
      text: 'Product, content and service recommendation systems that personalize the experience and increase engagement and revenue per user.',
    },
    {
      title: 'AI decision systems',
      text: 'Fraud detection, risk scoring, anomaly detection and decision engines that screen every case consistently and send the uncertain ones to a person.',
    },
    {
      title: 'Enterprise AI platforms',
      text: 'Several AI capabilities combined in one platform, with custom admin dashboards, usage analytics and management interfaces for enterprise deployment.',
    },
  ],
  fit: [
    'A problem that off-the-shelf AI tools cannot solve',
    'Models that must be trained on proprietary or domain-specific data',
    'A production-grade system needed, not a proof of concept',
    'A preference for owning the system over paying recurring SaaS fees',
    'Healthcare, logistics, finance, manufacturing or enterprise SaaS',
  ],
  tiers: [
    { name: 'Focused AI feature', detail: 'One AI capability, API integration, production deployment' },
    { name: 'Multi-component AI system', detail: 'Custom training, integrations, dashboard' },
    { name: 'Enterprise AI platform', detail: 'Full platform, multiple AI models, admin interface, analytics' },
  ],
  stack: ['GPT-4o', 'Claude', 'Gemini', 'Llama', 'Mistral', 'DeepSeek', 'YOLO', 'SAM', 'PyTorch', 'ONNX Runtime', 'LangGraph', 'FastAPI', 'PostgreSQL', 'AWS', 'Docker'],
  faqs: [
    {
      question: 'What does an applied AI build cost?',
      answer:
        'It depends on scope: a focused AI feature, a multi-component system with custom training and integrations, or a full enterprise platform with several models. You get a ballpark figure on the free discovery call and a fixed quote before any work starts. After launch, the retainer is about 10% of the build price a month.',
    },
    {
      question: 'What kinds of systems do you build?',
      answer:
        'Computer vision (object detection, image classification, quality inspection), NLP pipelines (document processing, entity extraction, sentiment analysis), recommendation engines, AI decision systems (fraud detection, risk scoring, anomaly detection) and enterprise AI platforms that combine several of these capabilities in one system.',
    },
    {
      question: 'Which models and technologies do you use?',
      answer:
        'For language tasks: OpenAI GPT-4o, Anthropic Claude, Google Gemini, Meta Llama, Mistral and DeepSeek. For computer vision: YOLO, SAM and custom-trained models. The infrastructure is Python, FastAPI, LangChain, LangGraph, CrewAI, PostgreSQL, Supabase, AWS and Docker.',
    },
    {
      question: 'How long does a build take?',
      answer:
        'Typically 2–6 months, depending on system complexity, data requirements and integration depth. A focused AI feature with a clear spec can ship in about 2 months. A full enterprise AI platform with custom model training, multiple integrations and a management dashboard takes up to 6. Every project starts with a 1–2 week company audit.',
    },
    {
      question: 'Can the system be fine-tuned on our data?',
      answer:
        'Yes. We build retrieval-augmented generation (RAG) systems on your proprietary data, fine-tune models on domain-specific datasets and build embedding pipelines that keep the knowledge base up to date automatically. Your data stays private: we do not train on it for any other purpose.',
    },
  ],
  proof: 'edge-ai-inventory-verification',
}
