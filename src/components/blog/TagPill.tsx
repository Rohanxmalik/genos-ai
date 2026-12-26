type Props = { tag: string }

export function TagPill({ tag }: Props) {
  return (
    <span className="c3-mono inline-flex items-center rounded-[4px] border border-white/15 px-2.5 py-1.5 text-white/70">{tag}</span>
  )
}
