import Image from 'next/image'
import { resolveBlogCover } from '@/lib/blog/posts'

type Props = {
  slug: string
  alt: string
  priority?: boolean
  sizes?: string
  /** Cards supply their own rounded border */
  rounded?: boolean
}

export function HeroImage({ slug, alt, priority = false, sizes = '(max-width: 768px) 100vw, 896px', rounded = true }: Props) {
  const src = resolveBlogCover(slug)
  const frame = rounded ? 'rounded-2xl border border-white/10' : ''

  if (!src) {
    // Branded placeholder until the post gets its own cover image
    return (
      <div
        aria-hidden="true"
        className={`relative w-full aspect-video overflow-hidden bg-[radial-gradient(ellipse_at_30%_20%,rgba(139,92,246,0.35),transparent_60%),radial-gradient(ellipse_at_80%_90%,rgba(59,130,246,0.2),transparent_55%)] bg-[#0b0b12] flex items-end p-6 ${frame}`}
      >
        <span className="font-display text-2xl text-white/60">GenosAI</span>
      </div>
    )
  }

  return (
    <div className={`relative w-full aspect-video overflow-hidden ${frame}`}>
      <Image src={src} alt={alt} fill className="object-cover" priority={priority} sizes={sizes} />
    </div>
  )
}
