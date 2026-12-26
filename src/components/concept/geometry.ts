// Positions inside public/concept/berck-detail.jpg (3060 x 1834 px), the lower part of
// Hans Holbein the Younger's "Derick Berck of Cologne" (1536, The Met, open access).

export const IMG = { w: 3060, h: 1834 } as const

export type Pt = [number, number]

/** Corners of the letter in the merchant's hand: free end (A, D), held end (B, C). */
export const LETTER: { A: Pt; B: Pt; C: Pt; D: Pt } = {
  A: [883, 1651],
  B: [1178, 1439],
  C: [1377, 1506],
  D: [1082, 1717],
}

/** Middle of the letter's free edge: where the mechanical hand takes hold. */
export const GRIP: Pt = [(LETTER.A[0] + LETTER.D[0]) / 2, (LETTER.A[1] + LETTER.D[1]) / 2]

/** Two decimals: keeps server-rendered and browser-rendered SVG numbers identical. */
export const round = (v: number) => +v.toFixed(2)

export const pts = (list: Pt[]) => list.map((p) => p.join(',')).join(' ')

/**
 * CSS matrix3d that maps a box of size w x h (origin at its top-left corner) onto the
 * quadrilateral q (top-left, top-right, bottom-right, bottom-left), given in the box's own
 * coordinate space. Needs `transform-origin: 0 0` on the element.
 */
export function quadMatrix(w: number, h: number, q: Pt[]): string {
  const [[x0, y0], [x1, y1], [x2, y2], [x3, y3]] = q
  const dx1 = x1 - x2
  const dx2 = x3 - x2
  const dy1 = y1 - y2
  const dy2 = y3 - y2
  const sx = x0 - x1 + x2 - x3
  const sy = y0 - y1 + y2 - y3
  const den = dx1 * dy2 - dx2 * dy1 || 1e-9
  const g = (sx * dy2 - dx2 * sy) / den
  const k = (dx1 * sy - sx * dy1) / den
  const a = x1 - x0 + g * x1
  const b = x3 - x0 + k * x3
  const d = y1 - y0 + g * y1
  const e = y3 - y0 + k * y3
  const m = [a / w, d / w, 0, g / w, b / h, e / h, 0, k / h, 0, 0, 1, 0, x0, y0, 0, 1]
  return `matrix3d(${m.map((v) => +v.toFixed(6)).join(',')})`
}
