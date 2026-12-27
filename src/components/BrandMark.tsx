import { useId } from 'react'

/**
 * The GenosAI logo mark: the "Genos Core" from the home page hero as a glass box with a solid front, carved into a G.
 * Its six cut surfaces take the hero's six face colours (FACES in core/coreScene.ts). For dark
 * backgrounds. Decorative, because it always sits beside the written name.
 */
export function BrandMark({ className }: { className?: string }) {
  // Unique per copy: the header's is hidden at some widths, and the footer must not depend on it
  const id = useId()
  return (
    <svg viewBox="0 0 91 100" className={className} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={`${id}0`} gradientUnits="userSpaceOnUse" x1="13.2" y1="39.77" x2="89.48" y2="31.21">
          <stop stopColor="#ffb53d" stopOpacity="0.21" />
          <stop offset="1" stopColor="#ffb53d" stopOpacity="0.05" />
        </linearGradient>
        <linearGradient id={`${id}1`} gradientUnits="userSpaceOnUse" x1="42.93" y1="81.92" x2="77.8" y2="49.71">
          <stop stopColor="#5aa2ff" stopOpacity="0.39" />
          <stop offset="1" stopColor="#5aa2ff" stopOpacity="0.13" />
        </linearGradient>
        <linearGradient id={`${id}2`} gradientUnits="userSpaceOnUse" x1="25.94" y1="66.01" x2="77.8" y2="49.71">
          <stop stopColor="#c8f250" stopOpacity="0.26" />
          <stop offset="1" stopColor="#c8f250" stopOpacity="0.07" />
        </linearGradient>
        <linearGradient id={`${id}3`} gradientUnits="userSpaceOnUse" x1="13.2" y1="72.49" x2="48.07" y2="18.08">
          <stop stopColor="#ff6b9a" stopOpacity="0.55" />
          <stop offset="1" stopColor="#ff6b9a" stopOpacity="0.13" />
        </linearGradient>
        <linearGradient id={`${id}4`} gradientUnits="userSpaceOnUse" x1="13.2" y1="72.49" x2="77.8" y2="60.23">
          <stop stopColor="#8f7dff" stopOpacity="0.78" />
          <stop offset="1" stopColor="#8f7dff" stopOpacity="0.26" />
        </linearGradient>
        <linearGradient id={`${id}5`} gradientUnits="userSpaceOnUse" x1="25.94" y1="54.91" x2="89.48" y2="42.31">
          <stop stopColor="#2fd6b5" stopOpacity="0.65" />
          <stop offset="1" stopColor="#2fd6b5" stopOpacity="0.18" />
        </linearGradient>
        <linearGradient id={`${id}6`} gradientUnits="userSpaceOnUse" x1="54.61" y1="98.48" x2="89.48" y2="42.31">
          <stop stopColor="#ffffff" stopOpacity="0.13" />
          <stop offset="1" stopColor="#ffffff" stopOpacity="0.02" />
        </linearGradient>
        <linearGradient id={`${id}7`} gradientUnits="userSpaceOnUse" x1="54.61" y1="52.89" x2="89.48" y2="18.35">
          <stop stopColor="#ffffff" stopOpacity="0.21" />
          <stop offset="1" stopColor="#ffffff" stopOpacity="0.05" />
        </linearGradient>
        <linearGradient id={`${id}8`} gradientUnits="userSpaceOnUse" x1="1.52" y1="23.21" x2="89.48" y2="18.35">
          <stop stopColor="#ffffff" stopOpacity="0.05" />
          <stop offset="1" stopColor="#ffffff" stopOpacity="0.22" />
        </linearGradient>
        <linearGradient id={`${id}9`} gradientUnits="userSpaceOnUse" x1="1.52" y1="23.21" x2="54.61" y2="98.48">
          <stop stopColor="#48484f" />
          <stop offset="1" stopColor="#212127" />
        </linearGradient>
      </defs>
      <path d="M36.39 59.97L89.48 76.79L89.48 42.31L60.81 33.23L60.81 44.33L77.8 49.71L77.8 60.23L48.07 50.81L48.07 18.08L89.48 31.21L89.48 18.35L36.39 1.52Z" fill="none" stroke="#6b6862" strokeWidth="1.62" strokeOpacity="0.6" strokeLinejoin="round" strokeLinecap="round" />
      <path d="M1.52 81.65L36.39 59.97" fill="none" stroke="#6b6862" strokeWidth="1.62" strokeOpacity="0.6" strokeLinejoin="round" strokeLinecap="round" />
      <path d="M13.2 39.77L54.61 52.89L89.48 31.21L48.07 18.08Z" fill={`url(#${id}0)`} />
      <path d="M13.2 39.77L54.61 52.89L89.48 31.21L48.07 18.08Z" fill="none" stroke="#ffb53d" strokeWidth="1.89" strokeOpacity="0.55" strokeLinejoin="round" strokeLinecap="round" />
      <path d="M42.93 81.92L77.8 60.23L77.8 49.71L42.93 71.4Z" fill={`url(#${id}1)`} />
      <path d="M42.93 81.92L77.8 60.23L77.8 49.71L42.93 71.4Z" fill="none" stroke="#5aa2ff" strokeWidth="1.89" strokeOpacity="0.7" strokeLinejoin="round" strokeLinecap="round" />
      <path d="M25.94 66.01L42.93 71.4L77.8 49.71L60.81 44.33Z" fill={`url(#${id}2)`} />
      <path d="M25.94 66.01L42.93 71.4L77.8 49.71L60.81 44.33Z" fill="none" stroke="#c8f250" strokeWidth="1.89" strokeOpacity="0.55" strokeLinejoin="round" strokeLinecap="round" />
      <path d="M13.2 72.49L48.07 50.81L48.07 18.08L13.2 39.77Z" fill={`url(#${id}3)`} />
      <path d="M13.2 72.49L48.07 50.81L48.07 18.08L13.2 39.77Z" fill="none" stroke="#ff6b9a" strokeWidth="2.7" strokeLinejoin="round" strokeLinecap="round" />
      <path d="M13.2 72.49L42.93 81.92L77.8 60.23L48.07 50.81Z" fill={`url(#${id}4)`} />
      <path d="M13.2 72.49L42.93 81.92L77.8 60.23L48.07 50.81Z" fill="none" stroke="#8f7dff" strokeWidth="2.7" strokeLinejoin="round" strokeLinecap="round" />
      <path d="M25.94 54.91L54.61 63.99L89.48 42.31L60.81 33.23Z" fill={`url(#${id}5)`} />
      <path d="M25.94 54.91L54.61 63.99L89.48 42.31L60.81 33.23Z" fill="none" stroke="#2fd6b5" strokeWidth="2.7" strokeLinejoin="round" strokeLinecap="round" />
      <path d="M54.61 98.48L89.48 76.79L89.48 42.31L54.61 63.99Z" fill={`url(#${id}6)`} />
      <path d="M54.61 52.89L89.48 31.21L89.48 18.35L54.61 40.03Z" fill={`url(#${id}7)`} />
      <path d="M1.52 23.21L54.61 40.03L89.48 18.35L36.39 1.52Z" fill={`url(#${id}8)`} />
      <path d="M1.52 81.65L54.61 98.48L54.61 63.99L25.94 54.91L25.94 66.01L42.93 71.4L42.93 81.92L13.2 72.49L13.2 39.77L54.61 52.89L54.61 40.03L1.52 23.21Z" fill={`url(#${id}9)`} />
      <path d="M54.61 98.48L89.48 76.79L89.48 42.31L54.61 63.99ZM54.61 52.89L89.48 31.21L89.48 18.35L54.61 40.03ZM1.52 23.21L54.61 40.03L89.48 18.35L36.39 1.52Z" fill="none" stroke="#dedad0" strokeWidth="2.25" strokeOpacity="0.8" strokeLinejoin="round" strokeLinecap="round" />
      <path d="M1.52 81.65L54.61 98.48L54.61 63.99L25.94 54.91L25.94 66.01L42.93 71.4L42.93 81.92L13.2 72.49L13.2 39.77L54.61 52.89L54.61 40.03L1.52 23.21Z" fill="none" stroke="#dedad0" strokeWidth="2.25" strokeLinejoin="round" strokeLinecap="round" />
    </svg>
  )
}
