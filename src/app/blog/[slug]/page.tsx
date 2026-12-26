import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { getPostBySlug, getPostSlugs, resolveBlogCover } from '@/lib/blog/posts'
import { HeroImage } from '@/components/blog/HeroImage'
import { PostBody } from '@/components/blog/PostBody'
import { TagPill } from '@/components/blog/TagPill'
import { ReadingProgress } from '@/components/motion/ReadingProgress'
import { SectionRail } from '@/components/motion/SectionRail'

import { SITE_URL as BASE_URL } from '@/lib/site-facts'
import { CtaBand, Page, PageHead } from '@/components/site/Page'

// Share image: the post's own cover, or the site's default card when the post has none yet
function shareImage(slug: string) {
  const cover = resolveBlogCover(slug)
  return cover ? `${BASE_URL}${cover}` : `${BASE_URL}/opengraph-image`
}

export async function generateStaticParams() {
  return getPostSlugs().map((slug) => ({ slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const post = getPostBySlug(slug)
  if (!post) return { title: 'Post not found' }

  const image = shareImage(slug)

  return {
    // The layout's title template adds "| GenosAI"
    title: post.title,
    description: post.description,
    alternates: { canonical: `${BASE_URL}/blog/${slug}` },
    openGraph: {
      title: post.title,
      description: post.description,
      url: `${BASE_URL}/blog/${slug}`,
      type: 'article',
      publishedTime: post.date,
      images: [{ url: image, alt: post.title }],
    },
    twitter: {
      card: 'summary_large_image',
      title: post.title,
      description: post.description,
      images: [image],
    },
  }
}

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const post = getPostBySlug(slug)
  if (!post) notFound()

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.description,
    image: shareImage(slug),
    datePublished: post.date,
    dateModified: post.date,
    author: {
      '@type': 'Organization',
      name: 'GenosAI',
      url: BASE_URL,
    },
    publisher: {
      '@type': 'Organization',
      name: 'GenosAI',
      url: BASE_URL,
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `${BASE_URL}/blog/${slug}`,
    },
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <Page width="text">
        <ReadingProgress />
        <PageHead crumbs={[{ label: 'Blog', href: '/blog' }, { label: post.title }]} title={post.title} lede={post.description}>
          <p className="c3-meta c3-mono" style={{ marginTop: 24 }}>
            <span>{formatDate(post.date)}</span>
            <span>{post.readTime} read</span>
          </p>
          <div className="c3-tags">
            {post.tags.map((tag) => (
              <TagPill key={tag} tag={tag} />
            ))}
          </div>
        </PageHead>

        <div className="c3-article-cover mo-cover">
          <HeroImage slug={post.slug} alt={post.title} priority />
        </div>

        <div className="c3-article-body">
          <PostBody content={post.content} />
        </div>
        <SectionRail />

        <CtaBand />
      </Page>
    </>
  )
}
