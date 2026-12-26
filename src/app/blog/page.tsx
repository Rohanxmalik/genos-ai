import type { Metadata } from 'next'
import { getAllPosts } from '@/lib/blog/posts'
import { PostCard } from '@/components/blog/PostCard'
import { CardMotion } from '@/components/motion/CardMotion'
import { OG_IMAGE, SITE_URL } from '@/lib/site-facts'
import { CtaBand, Page, PageHead } from '@/components/site/Page'

export const metadata: Metadata = {
  // The layout's title template adds "| GenosAI"
  title: 'Blog — AI Insights & Research',
  description:
    'In-depth articles on AI automation, voice agents, workflow systems, and the broader impact of artificial intelligence on business and society.',
  alternates: { canonical: `${SITE_URL}/blog` },
  openGraph: {
    title: 'Blog — GenosAI',
    description:
      'In-depth articles on AI automation, voice agents, workflow systems, and the broader impact of AI.',
    url: `${SITE_URL}/blog`,
    type: 'website',
    images: [OG_IMAGE],
  },
}

const blogSchema = {
  '@context': 'https://schema.org',
  '@type': 'Blog',
  name: 'GenosAI Blog',
  description:
    'In-depth articles on AI automation, voice agents, workflow systems, and the impact of artificial intelligence on business and society.',
  url: `${SITE_URL}/blog`,
  publisher: {
    '@type': 'Organization',
    name: 'GenosAI',
    url: SITE_URL,
  },
}

export default function BlogPage() {
  const posts = getAllPosts()

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(blogSchema) }}
      />
      <Page>
        <PageHead
          crumbs={[{ label: 'Blog' }]}
          kicker={
            <>
              <span>{String(posts.length).padStart(2, '0')}</span> Articles
            </>
          }
          title={
            <>
              Field notes <em>from building AI that has to work.</em>
            </>
          }
          lede="What we learn shipping AI systems into real operations: what they cost to run, where they fail in production, and what the numbers say."
        />

        {posts.length === 0 ? (
          <p className="c3-lede">No posts published yet.</p>
        ) : (
          <ul className="c3-cards" aria-label="All articles">
            {posts.map((post, i) => (
              <CardMotion key={post.slug} index={i} column={i % 3}>
                <PostCard post={post} sizes="(max-width: 768px) 100vw, (max-width: 1100px) 50vw, 400px" />
              </CardMotion>
            ))}
          </ul>
        )}

        <CtaBand />
      </Page>
    </>
  )
}
