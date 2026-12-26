import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google";
import { SmoothScrollProvider } from "@/components/SmoothScrollProvider";
import { ChromeGate } from "@/components/ChromeGate";
import { ThemeScope } from "@/components/site/ThemeScope";
import { SiteBackground } from "@/components/SiteBackground";
import { SiteHeader } from "@/components/SiteHeader";
import { Footer } from "@/components/sections/Footer";
import { SpotlightCursor } from "@/components/ui/spotlight-cursor";
import { WhatsAppWidget } from "@/components/WhatsAppWidget";
import { getAllCaseStudies } from "@/lib/case-studies/case-studies";
import { getOrganizationSchema, getReviewSchema, SITE_DESCRIPTION } from "@/lib/structured-data";
import { AI_SERVICE_DETAILS, WEB_SERVICE_DETAILS } from "@/lib/services";
import { OG_IMAGE, SITE_NAME, SITE_TITLE, SITE_URL, X_HANDLE } from "@/lib/site-facts";
import "./globals.css";
import "./theme.css";

const instrumentSerif = Instrument_Serif({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

// The site's type: Geist for text and headings, Geist Mono for labels and figures.
// (The header and footer keep the original Instrument Serif wordmark and Satoshi.)
const sans = Geist({ subsets: ["latin"], variable: "--font-c3-sans", display: "swap" });
const mono = Geist_Mono({ subsets: ["latin"], variable: "--font-c3-mono", display: "swap" });

// Satoshi stays on Fontshare's servers: its license allows self-hosting on our own site but
// not passing the files on, and this repository is public.
const SATOSHI_CSS = "https://api.fontshare.com/v2/css?f[]=satoshi@400,500,600,700,800&display=swap";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE_TITLE,
    template: "%s | GenosAI",
  },
  description: SITE_DESCRIPTION,
  keywords: [
    "applied AI engineering",
    "custom AI systems",
    "multi-agent systems",
    "conversational AI",
    "real-time speech AI",
    "document intelligence",
    "edge computer vision",
    "process orchestration",
    "predictive lead intelligence",
    "enterprise AI solutions",
    "AI systems for business",
    "GenosAI",
  ],
  authors: [{ name: SITE_NAME, url: SITE_URL }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  // No site-wide canonical, link-preview title or URL: each page declares its own (or the
  // preview falls back to the page's own <title>), so inner pages never pose as the home page.
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: SITE_NAME,
    images: [OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    site: X_HANDLE,
    creator: X_HANDLE,
    images: [OG_IMAGE.url],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
  themeColor: "#0b0b0d",
};

// Site-wide structured data. Page-specific blocks (services, FAQ) live on the pages they describe.
const jsonLdScripts = [getOrganizationSchema(), getReviewSchema()];

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // The navbar's Case Studies menu: the first three published studies, on every page
  const studies = getAllCaseStudies();
  // only what the Services menu shows goes to the browser
  const pick = (service: { slug: string; name: string; kicker: string }) => ({ slug: service.slug, name: service.name, note: service.kicker });
  const navServices = { ai: AI_SERVICE_DETAILS.map(pick), web: WEB_SERVICE_DETAILS.map(pick) };
  const featuredCases = studies.slice(0, 3).map((c) => ({
    slug: c.slug,
    // the descriptive name, not the headline: a study's figures stay on its own page
    title: c.seoTitle,
    industry: c.industry,
    category: c.category,
  }));

  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://api.fontshare.com" />
        <link rel="preconnect" href="https://cdn.fontshare.com" crossOrigin="anonymous" />
        {/* Satoshi's stylesheet is added by script so it never blocks the first paint: until it
            arrives, text shows in the size-matched "Satoshi Fallback" (globals.css), so the swap
            barely moves anything. Visitors without JavaScript get the normal link. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){var l=document.createElement('link');l.rel='stylesheet';l.href=${JSON.stringify(SATOSHI_CSS)};document.head.appendChild(l)})()`,
          }}
        />
        <noscript>
          <link href={SATOSHI_CSS} rel="stylesheet" />
        </noscript>
        {/* JSON-LD Structured Data for SEO & GEO */}
        {jsonLdScripts.map((schema, i) => (
          <script
            key={i}
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
          />
        ))}
      </head>
      <body
        className={`${instrumentSerif.variable} ${sans.variable} ${mono.variable} font-body bg-[#0b0b0d] text-text-on-dark antialiased`}
      >
        <a href="#content" className="skip-link">
          Skip to content
        </a>
        <ChromeGate>
          <SiteBackground />
          <ChromeGate onlyOn="/classic">
            <SpotlightCursor
              config={{
                radius: 150,
                brightness: 5.0,
                color: "#ffffff",
                smoothing: 0.12,
              }}
            />
          </ChromeGate>
          <SiteHeader featuredCases={featuredCases} caseCount={studies.length} services={navServices} />
        </ChromeGate>
        <div id="content" tabIndex={-1} className="outline-none">
          <SmoothScrollProvider>
            <ThemeScope>{children}</ThemeScope>
          </SmoothScrollProvider>
        </div>
        <ChromeGate>
          <Footer />
          <WhatsAppWidget />
        </ChromeGate>
      </body>
    </html>
  );
}
