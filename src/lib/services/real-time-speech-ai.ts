import type { ServiceDetail } from './types'

export const service: ServiceDetail = {
  slug: 'real-time-speech-ai',
  formerSlug: 'voice-ai-agents',
  group: 'ai',
  name: 'Real-Time Speech Intelligence',
  navLabel: 'Speech Intelligence',
  kicker: 'Speech pipelines · telephony · CRM',
  headline: 'Real-time speech AI that handles 500+ calls a day and writes every outcome to your CRM.',
  summary:
    'Low-latency speech pipelines on your telephony that place and take calls at volume, qualify in real time, book meetings and write every outcome to your CRM.',
  relief: 'Makes and takes the routine calls: first contact, qualification, bookings and reminders.',
  keeps: 'The conversations that need a person, with the outcome of every call already in your CRM.',
  metaTitle: 'Real-Time Speech Intelligence: Speech AI Systems',
  metaDescription:
    'GenosAI engineers real-time speech AI: phone systems that place 500+ calls a day, qualify leads on the call, book meetings and sync every outcome to your CRM. A fixed quote before any work starts; live in 1–3 months.',
  timeline: '1–3 months',
  stats: [
    { value: '500+', label: 'outbound calls a day, depending on call length and script' },
    { value: '3x', label: 'more booked meetings, typical for our clients' },
    { value: '80%', label: 'less manual outreach effort' },
  ],
  builds: [
    {
      title: 'Outbound qualification',
      text: 'Calls your prospect list, asks the qualifying questions, scores each lead on the call and logs the outcome to your CRM in real time.',
    },
    {
      title: 'Appointment booking',
      text: 'Checks calendar availability live and books the meeting with a qualified prospect before the call ends.',
    },
    {
      title: 'Follow-up at scale',
      text: 'Re-engages cold leads, reminds prospects about demos and chases stalled pipeline, on a schedule no team can sustain by hand.',
    },
    {
      title: 'Inbound answering, 24/7',
      text: 'Takes inbound calls at any hour, handles the common questions, takes messages and escalates the hard cases to a person.',
    },
    {
      title: 'Surveys and research',
      text: 'Runs satisfaction surveys and market research by phone and returns structured answers, not recordings to listen through.',
    },
  ],
  fit: [
    'A lead list that is not being called fast enough',
    'Sales time going to unqualified calls, not closing',
    'Follow-up needed at a volume people cannot sustain',
    'A CRM that should be filled in automatically after every call',
    'Real estate, SaaS, financial services or high-volume B2B sales',
  ],
  tiers: [
    { name: 'Single outbound line', detail: 'One script, basic CRM sync, standard voice' },
    { name: 'Qualification and booking', detail: 'Dynamic scripting, calendar integration, lead scoring' },
    { name: 'Full custom speech system', detail: 'Multiple scripts and CRMs, advanced analytics, custom voice' },
  ],
  stack: ['Vapi', 'Retell AI', 'Bland AI', 'ElevenLabs', 'Twilio', 'HubSpot', 'Salesforce', 'Pipedrive'],
  faqs: [
    {
      question: 'What does a speech AI system cost?',
      answer:
        'It depends on scope: a single outbound line, qualification and booking with dynamic scripting, or a fully custom system across several scripts and CRMs. You get a ballpark figure on the free discovery call and a fixed quote before any work starts. After launch, the retainer is about 10% of the build price a month.',
    },
    {
      question: 'How many calls can it handle in a day?',
      answer:
        '500+ outbound calls a day, depending on call length and script complexity. It runs 24/7 and holds the same quality on the last call as on the first.',
    },
    {
      question: 'Which platforms do you build on?',
      answer:
        'Vapi, Retell AI, Bland AI and ElevenLabs. We choose by your call volume, latency requirements and CRM, not by margin.',
    },
    {
      question: 'Does everything reach our CRM?',
      answer:
        'Yes. Recordings, transcripts, lead scores and outcomes sync to HubSpot, Salesforce, Pipedrive or your own CRM in real time after each call.',
    },
    {
      question: 'What results should we expect?',
      answer:
        'Our clients typically see 3x more booked meetings, an 80% reduction in manual outreach effort and follow-up on 100% of leads.',
    },
  ],
  proof: 'ai-sales-engine-real-estate',
}
