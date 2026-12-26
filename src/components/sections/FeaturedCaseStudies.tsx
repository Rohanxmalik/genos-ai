import Link from 'next/link'
import { getAllCaseStudies } from '@/lib/case-studies/case-studies'
import { CaseStudyCard } from '@/components/case-studies/CaseStudyCard'

/* Home page proof: the first three published case studies, right under the facts. */
export function FeaturedCaseStudies() {
  const studies = getAllCaseStudies().slice(0, 3)
  if (studies.length === 0) return null

  return (
    <section
      id="case-studies"
      aria-labelledby="case-studies-heading"
      className="relative py-16 md:py-24 px-[5vw] scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto">
        <div className="mb-10 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="block text-[0.7rem] font-semibold tracking-[0.2em] uppercase text-violet-300/80 mb-4">
              Client work
            </span>
            <h2
              id="case-studies-heading"
              className="font-display text-[clamp(2rem,4vw,3.5rem)] font-normal leading-[1.05] tracking-[-0.02em] text-text-on-dark"
            >
              What we built, and what changed
            </h2>
            <p className="mt-4 max-w-[60ch] text-[1.05rem] leading-[1.65] text-white/65">
              Systems we built for clients in construction, real estate and investment: how they work and what
              changed. Client names are withheld.
            </p>
          </div>
          <Link
            href="/case-studies"
            className="inline-flex w-fit items-center gap-2 rounded-full border border-violet-400/40 px-5 py-2 text-sm text-violet-300 transition-colors hover:border-violet-300/60 hover:text-violet-200"
          >
            All case studies →
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {studies.map((study) => (
            <CaseStudyCard
              key={study.slug}
              study={study}
              headingLevel="h3"
              sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 400px"
            />
          ))}
        </div>
      </div>
    </section>
  )
}
