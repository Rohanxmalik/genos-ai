// The mechanical hand, drawn as a gold ink study in the manner of a Renaissance notebook.
// Units are local "design units": the grip point is (0, 0), the arm points along +x (towards the
// letter) and runs back along -x. Every joint is a nested <g data-joint> so the hero can pose it.

type Seg = { len: number; r0: number; r1: number; a: number }

const n = (v: number) => +v.toFixed(2)

/** One link of a finger: a tapered bar from a joint of radius r0 to one of radius r1. */
function Link({ len, r0, r1 }: Omit<Seg, 'a'>) {
  const phi = Math.asin((r0 - r1) / len)
  const s = Math.sin(phi)
  const c = Math.cos(phi)
  const ax = n(r0 * s)
  const ay = n(r0 * c)
  const bx = n(len + r1 * s)
  const by = n(r1 * c)
  const ticks = Math.max(2, Math.floor((len - r0 - r1) / 9))
  return (
    <>
      <path className="cx-a-main" data-draw d={`M${ax},${-ay} L${bx},${-by} L${bx},${by} L${ax},${ay} Z`} />
      {/* tendon running along the back of the link */}
      <line className="cx-a-thin" data-draw x1={n(r0 * 0.7)} y1={n(-r0 * 0.5)} x2={n(len - r1 * 0.7)} y2={n(-r1 * 0.5)} />
      {/* centre line */}
      <line className="cx-a-hair cx-a-dash" data-fade x1={n(r0)} y1={0} x2={n(len - r1)} y2={0} />
      {/* shading strokes along the underside */}
      {Array.from({ length: ticks }, (_, i) => {
        const x = r0 + 3 + i * 9
        const edge = ay + ((by - ay) * x) / len
        return <line key={i} className="cx-a-hair" data-fade x1={n(x)} y1={n(edge - 1.5)} x2={n(x + 4)} y2={n(edge - 6.5)} />
      })}
    </>
  )
}

function Joint({ r }: { r: number }) {
  return (
    <>
      <circle className="cx-a-main" data-draw r={r} />
      <circle className="cx-a-thin" data-draw r={n(r * 0.56)} />
      <circle className="cx-a-dot" data-fade r={n(Math.max(1.4, r * 0.14))} />
    </>
  )
}

function Tip({ r }: { r: number }) {
  return (
    <>
      <circle className="cx-a-main" data-draw r={r} />
      <path className="cx-a-thin" data-draw d={`M${n(r * 0.1)},${n(-r * 0.62)} A${n(r * 0.62)},${n(r * 0.62)} 0 0 1 ${n(r * 0.1)},${n(r * 0.62)}`} />
    </>
  )
}

/** A chain of links. Each link's angle is relative to the one before it. */
function Chain({ id, segs, i = 0 }: { id: string; segs: Seg[]; i?: number }) {
  const seg = segs[i]
  const last = i === segs.length - 1
  return (
    <g data-joint={`${id}${i}`} data-rest={seg.a} transform={`rotate(${seg.a})`}>
      <Link len={seg.len} r0={seg.r0} r1={seg.r1} />
      <g transform={`translate(${seg.len} 0)`}>
        {last ? (
          <Tip r={seg.r1} />
        ) : (
          <>
            <Chain id={id} segs={segs} i={i + 1} />
            <Joint r={seg.r1} />
          </>
        )}
      </g>
    </g>
  )
}

function gearPath(teeth: number, rRoot: number, rTip: number) {
  const step = (Math.PI * 2) / teeth
  const p = (r: number, a: number) => `${n(r * Math.cos(a))},${n(r * Math.sin(a))}`
  let d = ''
  for (let i = 0; i < teeth; i++) {
    const a = i * step
    d += `${i ? 'L' : 'M'}${p(rRoot, a)} L${p(rRoot, a + step * 0.22)} L${p(rTip, a + step * 0.34)} L${p(rTip, a + step * 0.66)} L${p(rRoot, a + step * 0.78)} `
  }
  return d + 'Z'
}

function Gear({ id, x, y, teeth, r, spokes = 6 }: { id: string; x: number; y: number; teeth: number; r: number; spokes?: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <g data-gear={id}>
        <path className="cx-a-main" data-draw d={gearPath(teeth, r * 0.84, r)} />
        <circle className="cx-a-thin" data-draw r={n(r * 0.64)} />
        <circle className="cx-a-thin" data-draw r={n(r * 0.2)} />
        {Array.from({ length: spokes }, (_, i) => {
          const a = (i * Math.PI * 2) / spokes
          return (
            <line
              key={i}
              className="cx-a-hair"
              data-fade
              x1={n(r * 0.2 * Math.cos(a))}
              y1={n(r * 0.2 * Math.sin(a))}
              x2={n(r * 0.64 * Math.cos(a))}
              y2={n(r * 0.64 * Math.sin(a))}
            />
          )
        })}
      </g>
      <circle className="cx-a-dot" data-fade r={n(Math.max(1.6, r * 0.07))} />
    </g>
  )
}

// ── Proportions ──────────────────────────────────────────────────────────────────────────────

const THUMB_BASE: [number, number] = [-150, -24]
const THUMB: Seg[] = [
  { len: 76, r0: 21, r1: 18, a: -17 },
  { len: 66, r0: 18, r1: 15.5, a: 30 },
  { len: 42, r0: 15.5, r1: 12.5, a: 8 },
]

const FINGERS: { id: string; base: [number, number]; segs: Seg[] }[] = [
  {
    id: 'l',
    base: [-158, 74],
    segs: [
      { len: 50, r0: 12, r1: 10.5, a: 20 },
      { len: 40, r0: 10.5, r1: 9, a: 22 },
      { len: 33, r0: 9, r1: 7.5, a: 24 },
    ],
  },
  {
    id: 'r',
    base: [-146, 57],
    segs: [
      { len: 62, r0: 13.5, r1: 12, a: 11 },
      { len: 50, r0: 12, r1: 10.5, a: 12 },
      { len: 42, r0: 10.5, r1: 8.5, a: 14 },
    ],
  },
  {
    id: 'm',
    base: [-135, 37],
    segs: [
      { len: 70, r0: 15, r1: 13, a: 4 },
      { len: 58, r0: 13, r1: 11.5, a: 4 },
      { len: 48, r0: 11.5, r1: 9, a: 4 },
    ],
  },
  {
    id: 'i',
    base: [-126, 14],
    segs: [
      { len: 66, r0: 15, r1: 13, a: 1 },
      { len: 54, r0: 13, r1: 11.5, a: 2 },
      { len: 46, r0: 11.5, r1: 9, a: 2 },
    ],
  },
]

const WRIST: [number, number] = [-302, 8]

/** Forearm, wrist, palm and the four fingers: everything that passes behind the letter. */
export function ArmUnder() {
  const braces: number[] = []
  for (let x = -372; x > -1120; x -= 84) braces.push(x)
  const top = (x: number) => -32 + ((x + 302) / 800) * 26
  const bottom = (x: number) => 48 - ((x + 302) / 800) * 26

  return (
    <>
      {/* forearm */}
      <path className="cx-a-main" data-draw d={`M-302,${top(-302)} L-1120,${n(top(-1120))} L-1120,${n(bottom(-1120))} L-302,${bottom(-302)} Z`} />
      <line className="cx-a-thin" data-draw x1={-310} y1={n(top(-310) + 7)} x2={-1120} y2={n(top(-1120) + 7)} />
      <line className="cx-a-thin" data-draw x1={-310} y1={n(bottom(-310) - 7)} x2={-1120} y2={n(bottom(-1120) - 7)} />
      {braces.map((x, i) => (
        <g key={x}>
          <line className="cx-a-hair" data-fade x1={x} y1={n(top(x) + 7)} x2={x - 84} y2={n(bottom(x - 84) - 7)} />
          <line className="cx-a-hair" data-fade x1={x} y1={n(bottom(x) - 7)} x2={x - 84} y2={n(top(x - 84) + 7)} />
          <line className="cx-a-thin" data-draw x1={x} y1={n(top(x) + 7)} x2={x} y2={n(bottom(x) - 7)} />
          {i % 2 === 0 && <circle className="cx-a-dot" data-fade cx={x} cy={n(top(x) + 3.5)} r={1.5} />}
        </g>
      ))}
      {/* drive train */}
      <Gear id="b" x={-424} y={10} teeth={14} r={33} />
      <Gear id="c" x={-470} y={-12} teeth={7} r={14} spokes={0} />
      {/* tendon cables to the fingers */}
      {[-14, -2, 12, 24].map((y) => (
        <line key={y} className="cx-a-hair" data-fade x1={-300} y1={y + 6} x2={-392} y2={y + 8} />
      ))}

      {/* fingers, far to near */}
      {FINGERS.map((f) => (
        <g key={f.id} transform={`translate(${f.base[0]} ${f.base[1]})`}>
          <Chain id={f.id} segs={f.segs} />
        </g>
      ))}

      {/* palm plate */}
      <path
        className="cx-a-main"
        data-draw
        d="M-280,-30 C-244,-40 -204,-54 -170,-52 C-148,-50 -128,-38 -118,-16 C-112,-4 -110,6 -112,16 L-154,90 C-196,96 -244,72 -284,46 Z"
      />
      <circle className="cx-a-thin" data-draw cx={-208} cy={8} r={30} />
      <circle className="cx-a-thin" data-draw cx={-208} cy={8} r={21} />
      <circle className="cx-a-dot" data-fade cx={-208} cy={8} r={3} />
      {Array.from({ length: 8 }, (_, i) => {
        const a = (i * Math.PI) / 4 + 0.3
        return (
          <line
            key={i}
            className="cx-a-hair"
            data-fade
            x1={n(-208 + 6 * Math.cos(a))}
            y1={n(8 + 6 * Math.sin(a))}
            x2={n(-208 + 21 * Math.cos(a))}
            y2={n(8 + 21 * Math.sin(a))}
          />
        )
      })}
      {FINGERS.map((f) => (
        <line key={f.id} className="cx-a-hair" data-fade x1={f.base[0]} y1={f.base[1]} x2={-186} y2={n(8 + (f.base[1] - 40) * 0.5)} />
      ))}
      {[[-262, -22], [-262, 40], [-176, 76], [-140, -22]].map(([x, y]) => (
        <circle key={`${x}${y}`} className="cx-a-dot" data-fade cx={x} cy={y} r={1.8} />
      ))}

      {/* knuckles */}
      {FINGERS.map((f) => (
        <g key={f.id} transform={`translate(${f.base[0]} ${f.base[1]})`}>
          <Joint r={f.segs[0].r0} />
        </g>
      ))}

      {/* wrist: a toothed wheel behind a plain disc, with a protractor scale above */}
      <Gear id="a" x={WRIST[0]} y={WRIST[1]} teeth={18} r={49} spokes={0} />
      <g transform={`translate(${WRIST[0]} ${WRIST[1]})`}>
        <circle className="cx-a-main" data-draw r={40} />
        <circle className="cx-a-thin" data-draw r={30} />
        <circle className="cx-a-thin" data-draw r={9} />
        <circle className="cx-a-dot" data-fade r={2.6} />
        <path className="cx-a-hair" data-fade d={`M${n(64 * Math.cos(-2.9))},${n(64 * Math.sin(-2.9))} A64,64 0 0 1 ${n(64 * Math.cos(-0.25))},${n(64 * Math.sin(-0.25))}`} />
        {Array.from({ length: 16 }, (_, i) => {
          const a = -2.9 + (i * 2.65) / 15
          const r1 = i % 5 === 0 ? 74 : 69
          return (
            <line
              key={i}
              className="cx-a-hair"
              data-fade
              x1={n(64 * Math.cos(a))}
              y1={n(64 * Math.sin(a))}
              x2={n(r1 * Math.cos(a))}
              y2={n(r1 * Math.sin(a))}
            />
          )
        })}
      </g>
    </>
  )
}

/** The thumb: the one part that rests on top of the letter. */
export function ArmOver() {
  return (
    <>
      <g transform={`translate(${THUMB_BASE[0]} ${THUMB_BASE[1]})`}>
        <Chain id="t" segs={THUMB} />
        <Joint r={THUMB[0].r0} />
      </g>
      {/* the thumb's sweep, as a draughtsman would note it */}
      <g transform="translate(-77 -46)">
        <path className="cx-a-hair cx-a-dash" data-fade d={`M${n(112 * Math.cos(-0.42))},${n(112 * Math.sin(-0.42))} A112,112 0 0 1 ${n(112 * Math.cos(0.3))},${n(112 * Math.sin(0.3))}`} />
      </g>
    </>
  )
}
