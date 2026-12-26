import { SERVICE_DETAILS, getService, serviceMarkdown } from '@/lib/services'
import { SITE_URL } from '@/lib/site-facts'

export const dynamicParams = false

export function generateStaticParams() {
  return SERVICE_DETAILS.map((s) => ({ slug: s.slug }))
}

/** The service page as plain markdown, for AI tools that read /index.md mirrors. */
export async function GET(_request: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const service = getService(slug)
  if (!service) return new Response('Not found', { status: 404 })
  return new Response(serviceMarkdown(service, SITE_URL), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'public, max-age=86400' },
  })
}
