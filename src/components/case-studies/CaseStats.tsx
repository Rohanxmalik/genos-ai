import { CountUp } from '@/components/motion/CountUp'

/**
 * A case study's own figures in a row, each counting up once as it is first seen. Same markup as
 * the site's stat row; the figures are in the HTML as written, and they belong to this page only.
 */
export function CaseStats({ items }: { items: { value: string; label: string }[] }) {
  return (
    <dl className="c3-statrow">
      {items.map((item) => (
        <div key={item.label}>
          <dt>
            <CountUp value={item.value} />
          </dt>
          <dd>{item.label}</dd>
        </div>
      ))}
    </dl>
  )
}
