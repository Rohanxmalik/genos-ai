import type { Metadata } from 'next'
import { HeroSection } from '@/components/HeroSection'
import { StatsBar } from '@/components/sections/StatsBar'
import { FeaturedCaseStudies } from '@/components/sections/FeaturedCaseStudies'
import { ServicesGrid } from '@/components/sections/ServicesGrid'
import { ProcessSteps } from '@/components/sections/ProcessSteps'
import { WhyGenosAI } from '@/components/sections/WhyGenosAI'
import { TechStack } from '@/components/sections/TechStack'
import { About } from '@/components/sections/About'
import { FAQ } from '@/components/sections/FAQ'
import { CTASection } from '@/components/sections/CTASection'

// The previous home page, kept for comparison while the new one is finalised. Not for search engines.
export const metadata: Metadata = {
  title: 'Previous home page',
  robots: { index: false, follow: false },
}

export default function ClassicHome() {
  return (
    <>
      <HeroSection />
      <main className="relative z-10 bg-bg-dark/90">
        <StatsBar />
        <FeaturedCaseStudies />
        <ServicesGrid />
        <ProcessSteps />
        <WhyGenosAI />
        <TechStack />
        <About />
        <FAQ />
        <CTASection />
      </main>
    </>
  )
}
