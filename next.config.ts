import type { NextConfig } from "next";

// Service pages that were renamed. The old URLs (and their /index.md mirrors) redirect for good,
// so links and search results that still point at them keep working.
const RENAMED_SERVICES: Record<string, string> = {
  "ai-chatbot-development": "conversational-ai",
  "voice-ai-agents": "real-time-speech-ai",
  "workflow-automation": "process-orchestration",
  "ai-marketing-automation": "lifecycle-automation",
  "ai-lead-qualification": "intent-scoring",
  "custom-ai-solutions": "applied-ai-engineering",
};

const nextConfig: NextConfig = {
  async redirects() {
    return Object.entries(RENAMED_SERVICES).flatMap(([from, to]) => [
      { source: `/services/${from}`, destination: `/services/${to}`, permanent: true },
      { source: `/services/${from}/index.md`, destination: `/services/${to}/index.md`, permanent: true },
    ]);
  },
  // Files in /public/images (logos, avatars, the world map) rarely change: let browsers reuse them
  // for a day and refresh in the background for a week, instead of re-checking on every visit.
  async headers() {
    return [
      {
        source: "/images/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=86400, stale-while-revalidate=604800" }],
      },
    ];
  },
};

export default nextConfig;
