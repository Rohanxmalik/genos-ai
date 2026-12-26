import Link from 'next/link'
import { Spotlight } from '@/components/home/Spotlight'
import type { Post } from '@/lib/blog/posts'
import { HeroImage } from './HeroImage'
import '@/app/motion.css'

type Props = { post: Post; sizes?: string }

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
}

/** An article as a card: cover, date, title, summary. The whole card is the link, and its cover
 *  drifts closer while the card is hovered or focused (mo-zoom, in motion.css). */
export function PostCard({ post, sizes }: Props) {
  return (
    <Spotlight className="c3-card">
      <div className="c3-card-media mo-zoom">
        <HeroImage slug={post.slug} alt="" sizes={sizes} rounded={false} />
      </div>
      <p className="c3-meta c3-mono" style={{ margin: '14px 0 0' }}>
        <span>{formatDate(post.date)}</span>
        <span>{post.readTime} read</span>
      </p>
      <h2>
        <Link href={`/blog/${post.slug}`}>{post.title}</Link>
      </h2>
      <p>{post.description}</p>
      <div className="c3-card-foot c3-mono">
        <span>{post.tags.slice(0, 2).join(' · ')}</span>
      </div>
    </Spotlight>
  )
}
