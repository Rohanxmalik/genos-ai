import type { MetadataRoute } from 'next'
import { getAllPosts } from '@/lib/blog/posts'
import { getAllCaseStudies } from '@/lib/case-studies/case-studies'
import { ALL_SERVICES, CONTENT_UPDATED, SITE_URL } from '@/lib/site-facts'

// Real dates instead of "now", so search engines are not told every page changed on every deploy
const updated = new Date(CONTENT_UPDATED)

export default function sitemap(): MetadataRoute.Sitemap {
  const page = (
    path: string,
    priority: number,
    changeFrequency: 'weekly' | 'monthly' | 'yearly',
  ): MetadataRoute.Sitemap[number] => ({
    url: `${SITE_URL}${path}`,
    lastModified: updated,
    changeFrequency,
    priority,
  })

  const services = ALL_SERVICES.map((s) => page(`/services/${s.slug}`, 0.9, 'monthly'))

  const blogPosts = getAllPosts().map((post) => ({
    url: `${SITE_URL}/blog/${post.slug}`,
    lastModified: new Date(post.date),
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }))

  const caseStudies = getAllCaseStudies().map((study) =>
    page(`/case-studies/${study.slug}`, 0.8, 'monthly'),
  )

  return [
    page('', 1, 'weekly'),
    page('/services', 0.9, 'weekly'),
    ...services,
    page('/case-studies', 0.8, 'monthly'),
    ...caseStudies,
    page('/process', 0.8, 'monthly'),
    page('/pricing', 0.9, 'monthly'),
    page('/technology', 0.7, 'monthly'),
    page('/about', 0.8, 'monthly'),
    page('/faq', 0.7, 'monthly'),
    page('/contact', 0.8, 'monthly'),
    page('/strategy-call', 0.8, 'monthly'),
    page('/blog', 0.8, 'weekly'),
    ...blogPosts,
    page('/privacy', 0.3, 'yearly'),
    page('/terms', 0.3, 'yearly'),
  ]
}
