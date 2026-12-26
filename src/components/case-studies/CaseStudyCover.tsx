import Image from 'next/image'
import { resolveCaseStudyCover } from '@/lib/case-studies/case-studies'

type Props = {
  slug: string
  alt: string
  priority?: boolean
  sizes?: string
  /** Cards supply their own rounded border */
  rounded?: boolean
}

export function CaseStudyCover({
  slug,
  alt,
  priority = false,
  sizes = '(max-width: 768px) 100vw, 896px',
  rounded = true,
}: Props) {
  const src = resolveCaseStudyCover(slug)
  const frame = rounded ? 'rounded-2xl border border-white/10' : ''

  if (!src) {
    return (
      <div
        aria-hidden="true"
        className={`relative w-full aspect-video overflow-hidden bg-gradient-to-br from-violet-950/40 via-black to-blue-950/30 ${frame}`}
      />
    )
  }

  return (
    <div className={`relative w-full aspect-video overflow-hidden ${frame}`}>
      <Image src={src} alt={alt} fill className="object-cover" priority={priority} sizes={sizes} />
    </div>
  )
}
