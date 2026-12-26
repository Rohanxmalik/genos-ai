// The "Genos Core": a six-sided machine, one face per kind of system we build, drawn as technical line art.
// Built from plain three.js primitives (no model files). This module is loaded on demand, so
// three.js never delays the first paint of the page.

import * as THREE from 'three'
import { LineMaterial } from 'three/addons/lines/LineMaterial.js'
import { LineSegments2 } from 'three/addons/lines/LineSegments2.js'
import { LineSegmentsGeometry } from 'three/addons/lines/LineSegmentsGeometry.js'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'

export type CoreFrame = {
  /** seconds, drives the small idle movements */
  time: number
  /** 0 = closed hero pose, 1 = opened up and ready for the tour */
  intro: number
  /** 0..5: which face is presented (fractions are mid-turn) */
  tour: number
  /** 0 = touring, 1 = closed again in the final pose */
  outro: number
  /** 1 → 0 once, as the page loads: the core flies together */
  boot: number
  /** pointer position, -0.5..0.5 */
  px: number
  py: number
}

export type CoreView = {
  /** false when the page left the core no room at this stage, so nothing is drawn */
  shown: boolean
  /** face being presented, or -1 outside the tour */
  active: number
  /** where that face sits on screen, in CSS pixels from the canvas's top-left */
  x: number
  y: number
}

/** A free area of the screen for the core to sit in: its centre and the room it has, in CSS pixels. */
export type Slot = { x: number; y: number; fit: number }
export type Slots = { hero?: Slot; tour?: Slot; end?: Slot }

export type Core = {
  render(frame: CoreFrame): CoreView
  resize(width: number, height: number, pixelRatio: number): void
  /** Where the page's text leaves room, per stage. Without it the core uses its wide-screen places. */
  layout(slots: Slots | null): void
  dispose(): void
}

const INK = 0xdedad0
const DIM = 0x6b6862
const BODY = 0x15151b

type Vec3 = [number, number, number]
type LineKind = 'main' | 'dim' | 'accent' | 'none'
type FillKind = 'body' | 'accent' | 'none'

const smooth = (t: number) => t * t * (3 - 2 * t)
const clamp01 = (v: number) => Math.min(1, Math.max(0, v))

/** Collects shapes, then turns them into a handful of merged meshes and line sets. */
function makeBuilder() {
  const fills: Record<'body' | 'accent', THREE.BufferGeometry[]> = { body: [], accent: [] }
  const lines: Record<'main' | 'dim' | 'accent', number[]> = { main: [], dim: [], accent: [] }
  const matrix = new THREE.Matrix4()
  const quat = new THREE.Quaternion()
  const euler = new THREE.Euler()

  function add(
    geometry: THREE.BufferGeometry,
    at: Vec3,
    opts: { rot?: Vec3; line?: LineKind; fill?: FillKind; angle?: number } = {},
  ) {
    const { rot = [0, 0, 0], line = 'main', fill = 'body', angle = 25 } = opts
    quat.setFromEuler(euler.set(rot[0], rot[1], rot[2]))
    matrix.compose(new THREE.Vector3(...at), quat, new THREE.Vector3(1, 1, 1))
    const placed = geometry.clone().applyMatrix4(matrix)
    if (line !== 'none') {
      const edges = new THREE.EdgesGeometry(placed, angle)
      const arr = edges.attributes.position.array
      for (let i = 0; i < arr.length; i++) lines[line].push(arr[i])
      edges.dispose()
    }
    if (fill !== 'none') {
      const flat = placed.index ? placed.toNonIndexed() : placed
      flat.deleteAttribute('uv')
      fills[fill].push(flat)
    }
    geometry.dispose()
  }

  /** A polyline (pairs of points are added for each segment). */
  function path(points: Vec3[], kind: 'main' | 'dim' | 'accent', closed = false) {
    const n = closed ? points.length : points.length - 1
    for (let i = 0; i < n; i++) {
      const a = points[i]
      const b = points[(i + 1) % points.length]
      lines[kind].push(a[0], a[1], a[2], b[0], b[1], b[2])
    }
  }

  return { add, path, fills, lines }
}

type Materials = {
  body: THREE.MeshLambertMaterial
  accentFill: THREE.MeshBasicMaterial
  main: LineMaterial
  dim: LineMaterial
  accent: LineMaterial
}

function makeMaterials(accent: number): Materials {
  const offset = { polygonOffset: true, polygonOffsetFactor: 2, polygonOffsetUnits: 2 }
  return {
    body: new THREE.MeshLambertMaterial({ color: BODY, ...offset }),
    accentFill: new THREE.MeshBasicMaterial({ color: accent, ...offset }),
    main: new LineMaterial({ color: INK, linewidth: 1.25, transparent: true, opacity: 0.95 }),
    dim: new LineMaterial({ color: DIM, linewidth: 0.9, transparent: true, opacity: 0.9 }),
    accent: new LineMaterial({ color: accent, linewidth: 1.5, transparent: true, opacity: 1 }),
  }
}

function assemble(builder: ReturnType<typeof makeBuilder>, mats: Materials) {
  const group = new THREE.Group()
  if (builder.fills.body.length) group.add(new THREE.Mesh(mergeGeometries(builder.fills.body), mats.body))
  if (builder.fills.accent.length) group.add(new THREE.Mesh(mergeGeometries(builder.fills.accent), mats.accentFill))
  for (const kind of ['dim', 'main', 'accent'] as const) {
    if (!builder.lines[kind].length) continue
    const geometry = new LineSegmentsGeometry().setPositions(builder.lines[kind])
    group.add(new LineSegments2(geometry, mats[kind]))
  }
  for (const list of Object.values(builder.fills)) list.forEach((g) => g.dispose())
  return group
}

const box = (w: number, h: number, d: number) => new THREE.BoxGeometry(w, h, d)
/** A disc or drum whose axis points out of the plate (+z). */
const drum = (r: number, h: number, seg = 48) => new THREE.CylinderGeometry(r, r, h, seg).rotateX(Math.PI / 2)
const UP = 0.06 // the plate's top surface

/** A small moving part: its own mesh (and outline), added on top of a plate. */
function part(geometry: THREE.BufferGeometry, fill: THREE.Material, line?: LineMaterial) {
  const group = new THREE.Group()
  group.add(new THREE.Mesh(geometry, fill))
  if (line) {
    const edges = new THREE.EdgesGeometry(geometry, 25)
    group.add(new LineSegments2(new LineSegmentsGeometry().setPositions(edges.attributes.position.array as Float32Array), line))
    edges.dispose()
  }
  return group
}

type Plate = {
  group: THREE.Group
  normal: THREE.Vector3
  mats: Materials
  tick: (time: number) => void
}

const FACES: { normal: Vec3; up: Vec3; accent: number }[] = [
  { normal: [0, 0, 1], up: [0, 1, 0], accent: 0x8f7dff }, // messaging agents
  { normal: [1, 0, 0], up: [0, 1, 0], accent: 0xff6b9a }, // speech
  { normal: [0, 1, 0], up: [0, 0, -1], accent: 0x2fd6b5 }, // pipeline
  { normal: [0, 0, -1], up: [0, 1, 0], accent: 0xffb53d }, // documents
  { normal: [-1, 0, 0], up: [0, 1, 0], accent: 0x5aa2ff }, // vision
  { normal: [0, -1, 0], up: [0, 0, 1], accent: 0xc8f250 }, // yours
]

function basisQuaternion(normal: Vec3, up: Vec3) {
  const n = new THREE.Vector3(...normal)
  const u = new THREE.Vector3(...up)
  const x = new THREE.Vector3().crossVectors(u, n)
  return new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(x, u, n))
}

function buildPlate(index: number): Plate {
  const face = FACES[index]
  const mats = makeMaterials(face.accent)
  const b = makeBuilder()
  const moving: THREE.Object3D[] = []
  let tick: (time: number) => void = () => {}

  // the plate itself: a tray with a raised rim, four bolts, and plugs on the back
  b.add(box(1.72, 1.72, 0.12), [0, 0, 0])
  for (const s of [-1, 1]) {
    b.add(box(1.72, 0.07, 0.05), [0, s * 0.825, 0.085])
    b.add(box(0.07, 1.58, 0.05), [s * 0.825, 0, 0.085])
  }
  for (const x of [-0.72, 0.72]) for (const y of [-0.72, 0.72]) b.add(drum(0.04, 0.03, 16), [x, y, 0.125], { line: 'dim' })
  b.add(drum(0.3, 0.1), [0, 0, -0.11], { line: 'dim' })
  b.add(drum(0.16, 0.08), [0, 0, -0.2], { line: 'main' })
  for (const x of [-0.52, 0.52]) for (const y of [-0.52, 0.52]) b.add(drum(0.05, 0.1, 12), [x, y, -0.11], { line: 'dim' })

  if (index === 0) {
    // CHAT: a conversation. Customer lines on the left, replies (solid) on the right, then "typing".
    const rows = [
      { y: 0.44, w: 0.92, right: false },
      { y: 0.15, w: 0.58, right: true },
      { y: -0.14, w: 1.02, right: false },
      { y: -0.43, w: 0.46, right: true },
    ]
    rows.forEach((r, i) => {
      const x = r.right ? 0.62 - r.w / 2 : -0.62 + r.w / 2
      const reply = r.right && i === 1
      b.add(box(r.w, 0.19, 0.07), [x, r.y, UP + 0.035], {
        line: r.right ? 'accent' : 'main',
        fill: reply ? 'accent' : 'body',
      })
    })
    const dots = [0.29, 0.39, 0.49].map((x) => {
      const dot = part(drum(0.034, 0.03, 16), mats.accentFill)
      dot.position.set(x, -0.43, UP + 0.085)
      return dot
    })
    moving.push(...dots)
    tick = (t) => dots.forEach((d, i) => (d.position.z = UP + 0.085 + Math.max(0, Math.sin(t * 5 - i * 0.9)) * 0.05))
  }

  if (index === 1) {
    // VOICE: a sound wave you can touch. Thirteen fins that rise and fall like speech.
    b.add(box(1.36, 0.98, 0.02), [0, 0, UP + 0.01], { line: 'dim' })
    const fins = Array.from({ length: 13 }, (_, i) => {
      const fin = part(box(0.055, 0.8, 1).translate(0, 0, 0.5), mats.body, mats.accent)
      fin.position.set(-0.6 + i * 0.1, 0, UP + 0.02)
      return fin
    })
    moving.push(...fins)
    tick = (t) =>
      fins.forEach((fin, i) => {
        const envelope = Math.sin((i / 12) * Math.PI)
        const speech = 0.5 + 0.5 * Math.sin(t * 3.1 + i * 0.7) * Math.sin(t * 1.3 + i * 0.25)
        fin.scale.z = 0.05 + envelope * (0.1 + 0.36 * speech)
      })
  }

  if (index === 2) {
    // WORKFLOW: a trigger, two branches, one result, and a job travelling through.
    b.add(drum(0.13, 0.09, 32), [-0.56, 0, UP + 0.045], { line: 'accent' })
    b.add(box(0.3, 0.2, 0.09), [0, 0.4, UP + 0.045], { line: 'accent' })
    b.add(box(0.3, 0.2, 0.09), [0, -0.4, UP + 0.045], { line: 'accent' })
    b.add(box(0.3, 0.2, 0.09), [0.56, 0, UP + 0.045], { line: 'accent', fill: 'accent' })
    const pipe = (x1: number, y1: number, x2: number, y2: number) =>
      b.add(box(Math.abs(x2 - x1) + 0.03, Math.abs(y2 - y1) + 0.03, 0.03), [(x1 + x2) / 2, (y1 + y2) / 2, UP + 0.015], { line: 'dim' })
    pipe(-0.43, 0, -0.28, 0)
    pipe(-0.28, -0.4, -0.28, 0.4)
    pipe(0.28, -0.4, 0.28, 0.4)
    pipe(0.28, 0, 0.41, 0)
    for (const y of [-0.4, 0.4]) {
      pipe(-0.28, y, -0.15, y)
      pipe(0.15, y, 0.28, y)
    }
    const job = part(box(0.075, 0.075, 0.075), mats.accentFill)
    moving.push(job)
    const route = (y: number): [number, number][] => [[-0.56, 0], [-0.28, 0], [-0.28, y], [0.28, y], [0.28, 0], [0.56, 0]]
    const lengths = (r: [number, number][]) => r.slice(1).map((p, i) => Math.hypot(p[0] - r[i][0], p[1] - r[i][1]))
    tick = (t) => {
      const lap = t * 0.42
      const r = route(Math.floor(lap) % 2 ? -0.4 : 0.4)
      const seg = lengths(r)
      let d = (lap % 1) * seg.reduce((a, c) => a + c, 0)
      let i = 0
      while (i < seg.length - 1 && d > seg[i]) d -= seg[i++]
      const k = seg[i] ? d / seg[i] : 0
      job.position.set(r[i][0] + (r[i + 1][0] - r[i][0]) * k, r[i][1] + (r[i + 1][1] - r[i][1]) * k, UP + 0.13)
    }
  }

  if (index === 3) {
    // DOCUMENTS: a stack of paperwork. Three sheets, ruled lines, two flagged, and a reader working down the page.
    b.add(box(0.92, 1.16, 0.02), [0.16, 0.09, UP + 0.015], { rot: [0, 0, -0.07], line: 'dim' })
    b.add(box(0.92, 1.16, 0.02), [0.05, 0.03, UP + 0.045], { rot: [0, 0, -0.03], line: 'dim' })
    b.add(box(0.92, 1.16, 0.02), [-0.08, -0.04, UP + 0.075], { line: 'main' })
    const rows = [0.4, 0.29, 0.18, 0.07, -0.04, -0.15, -0.26, -0.37, -0.48]
    rows.forEach((y, i) => {
      const flagged = i === 2 || i === 6
      const w = flagged ? 0.5 : i % 3 === 1 ? 0.44 : 0.66
      b.add(box(w, 0.016, 0.008), [-0.08 - (0.66 - w) / 2, y - 0.04, UP + 0.09], {
        line: flagged ? 'accent' : 'dim',
        fill: flagged ? 'accent' : 'none',
      })
    })
    // a small seal in the corner: checked
    b.add(drum(0.075, 0.02, 24), [0.24, 0.4, UP + 0.095], { line: 'accent' })
    const reader = part(box(0.76, 0.07, 0.012), mats.accentFill)
    moving.push(reader)
    tick = (t) => {
      const step = Math.floor(t * 1.7) % rows.length
      reader.position.set(-0.08, rows[step] - 0.04, UP + 0.1)
      reader.scale.x = step === 2 || step === 6 ? 1 : 0.94
    }
  }

  if (index === 4) {
    // VISION: a lens. One observation at a time is drawn in and settled.
    const steps = [0.64, 0.49, 0.35, 0.22]
    steps.forEach((r, i) => b.add(drum(r, 0.075, 64), [0, 0, UP + 0.0375 + i * 0.075], { line: i === 3 ? 'accent' : 'main' }))
    for (let i = 0; i < 9; i++) {
      const a = (i / 9) * Math.PI * 2 + 0.3
      b.add(drum(0.03, 0.02, 12), [Math.cos(a) * 0.565, Math.sin(a) * 0.565, UP + 0.085], { line: 'dim' })
    }
    const lead = part(drum(0.045, 0.04, 16), mats.accentFill)
    const won = part(drum(0.13, 0.02, 32), mats.accentFill)
    won.position.set(0, 0, UP + 0.31)
    moving.push(lead, won)
    tick = (t) => {
      const k = (t * 0.28) % 1
      const step = Math.min(3, Math.floor(k * 4))
      const r = step < 3 ? (steps[step] + steps[step + 1]) / 2 : 0
      const a = t * 2.4
      lead.position.set(Math.cos(a) * r, Math.sin(a) * r, UP + 0.095 + step * 0.075)
      lead.visible = step < 3
      const pulse = step === 3 ? 1 + 0.25 * Math.sin((k * 4 - 3) * Math.PI) : 1
      won.scale.set(pulse, pulse, 1)
    }
  }

  if (index === 5) {
    // CUSTOM AI: a chip made for one job. The lit cell steps through its work.
    b.add(box(1.16, 1.16, 0.03), [0, 0, UP + 0.015], { line: 'dim' })
    b.add(box(0.58, 0.58, 0.1), [0, 0, UP + 0.08])
    for (let i = 0; i < 5; i++) {
      const o = -0.2 + i * 0.1
      for (const s of [-1, 1]) {
        b.add(box(0.05, 0.19, 0.03), [o, s * 0.385, UP + 0.045], { line: 'dim' })
        b.add(box(0.19, 0.05, 0.03), [s * 0.385, o, UP + 0.045], { line: 'dim' })
      }
    }
    const cells: [number, number][] = []
    for (const y of [0.17, 0, -0.17]) for (const x of [-0.17, 0, 0.17]) cells.push([x, y])
    cells.forEach(([x, y]) => b.add(box(0.11, 0.11, 0.015), [x, y, UP + 0.1375], { line: 'accent', fill: 'none' }))
    const lit = part(box(0.11, 0.11, 0.03), mats.accentFill)
    moving.push(lit)
    const order = [0, 1, 2, 5, 8, 7, 6, 3, 4]
    tick = (t) => {
      const [x, y] = cells[order[Math.floor(t * 2.6) % order.length]]
      lit.position.set(x, y, UP + 0.145)
    }
  }

  const group = assemble(b, mats)
  moving.forEach((m) => group.add(m))
  group.quaternion.copy(basisQuaternion(face.normal, face.up))
  return { group, normal: new THREE.Vector3(...face.normal), mats, tick }
}

/** The frame that holds the six plates, and the spinning heart inside it. */
function buildChassis() {
  const mats = makeMaterials(INK)
  const b = makeBuilder()
  for (const x of [-0.9, 0.9]) for (const y of [-0.9, 0.9]) for (const z of [-0.9, 0.9]) b.add(box(0.2, 0.2, 0.2), [x, y, z])
  for (const p of [-0.9, 0.9]) {
    for (const q of [-0.9, 0.9]) {
      b.add(box(1.6, 0.05, 0.05), [0, p, q], { line: 'dim' })
      b.add(box(0.05, 1.6, 0.05), [p, 0, q], { line: 'dim' })
      b.add(box(0.05, 0.05, 1.6), [p, q, 0], { line: 'dim' })
    }
  }
  // six sockets reaching from the heart towards the plates
  FACES.forEach((f) => {
    const n = new THREE.Vector3(...f.normal)
    const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), n)
    const e = new THREE.Euler().setFromQuaternion(q)
    b.add(new THREE.CylinderGeometry(0.1, 0.13, 0.26, 24), [n.x * 0.58, n.y * 0.58, n.z * 0.58], { rot: [e.x, e.y, e.z], line: 'dim' })
  })
  const chassis = assemble(b, mats)

  const heartBuilder = makeBuilder()
  heartBuilder.add(new THREE.IcosahedronGeometry(0.34, 1), [0, 0, 0], { angle: 1 })
  const heart = assemble(heartBuilder, mats)

  const rings = [0.5, 0.62, 0.74].map((r, i) => {
    const rb = makeBuilder()
    const pts: Vec3[] = Array.from({ length: 72 }, (_, k) => {
      const a = (k / 72) * Math.PI * 2
      return [Math.cos(a) * r, Math.sin(a) * r, 0]
    })
    rb.path(pts, i === 1 ? 'main' : 'dim', true)
    // a bead riding each ring
    rb.add(box(0.05, 0.05, 0.05), [r, 0, 0], { line: 'main' })
    return assemble(rb, mats)
  })
  const core = new THREE.Group()
  core.add(heart, ...rings)
  chassis.add(core)

  const tick = (t: number, open: number) => {
    const speed = 0.35 + open * 0.9
    heart.rotation.set(t * 0.2, t * 0.31, 0)
    rings[0].rotation.set(t * speed, t * speed * 0.6, 0)
    rings[1].rotation.set(1.1 + t * speed * 0.5, 0, t * speed * 0.8)
    rings[2].rotation.set(0, 0.6 + t * speed * 0.7, 1.3 + t * speed * 0.4)
    core.scale.setScalar(1 + open * 0.25)
  }
  return { chassis, mats, tick }
}

export function createCore(canvas: HTMLCanvasElement): Core {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' })
  renderer.setClearColor(0x000000, 0)

  const scene = new THREE.Scene()
  const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 100)
  scene.add(new THREE.AmbientLight(0xffffff, 1.5))
  const key = new THREE.DirectionalLight(0xffffff, 2.6)
  key.position.set(-3, 5, 6)
  scene.add(key)

  const root = new THREE.Group()
  const spin = new THREE.Group()
  root.add(spin)
  scene.add(root)

  const { chassis, mats: chassisMats, tick: tickChassis } = buildChassis()
  spin.add(chassis)
  const plates = FACES.map((_, i) => buildPlate(i))
  plates.forEach((p) => spin.add(p.group))

  // How the core is turned to present each face: square on, then eased off-axis for a 3/4 view.
  const lean = new THREE.Quaternion().setFromEuler(new THREE.Euler(0.3, -0.56, 0.02))
  const poses = FACES.map((f) => lean.clone().multiply(basisQuaternion(f.normal, f.up).invert()))

  let width = 1
  let height = 1
  let slots: Slots | null = null
  const qA = new THREE.Quaternion()
  const qB = new THREE.Quaternion()
  const qPointer = new THREE.Quaternion()
  const euler = new THREE.Euler()
  const anchor = new THREE.Vector3()
  const lineMaterials = [chassisMats, ...plates.map((p) => p.mats)]

  return {
    resize(w, h, pixelRatio) {
      width = w
      height = h
      renderer.setPixelRatio(pixelRatio)
      renderer.setSize(w, h, false)
      camera.aspect = w / h
      // a tall screen needs the camera further back to keep the opened core inside its width
      camera.position.set(0, 0, w / h < 0.8 ? 17.5 : w / h < 1.25 ? 13.5 : 10.5)
      camera.updateProjectionMatrix()
      for (const m of lineMaterials) for (const l of [m.main, m.dim, m.accent]) l.resolution.set(w, h)
    },

    layout(next) {
      slots = next
    },

    render(f) {
      const intro = smooth(clamp01(f.intro))
      const outro = smooth(clamp01(f.outro))
      const open = intro * (1 - outro)
      const touring = intro * (1 - outro)

      // orientation: slow hero drift → the tour's key poses → the closing pose
      const drift = (phase: number) => qA.setFromEuler(euler.set(0.44, -0.72 + 0.3 * Math.sin(f.time * 0.32 + phase), 0))
      const i = Math.min(4, Math.floor(f.tour))
      const k = clamp01(f.tour - i)
      qB.copy(poses[i]).slerp(poses[i + 1], k)
      spin.quaternion.copy(drift(0)).slerp(qB, intro)
      if (outro > 0) spin.quaternion.slerp(drift(1.4), outro)
      qPointer.setFromEuler(
        euler.set(f.py * 0.16 * (1 - touring * 0.6), f.px * 0.24 * (1 - touring * 0.6) - f.boot * 1.5, f.boot * 0.25),
      )
      spin.quaternion.premultiply(qPointer)

      // placement: right of the headline, then beside the tour text, then centre stage
      // A slot, when the page gives one, wins: centre the core in it and size it to fit. Otherwise
      // (wide screens) it sits beside the text, placed as a share of the visible width so it can
      // never run off the edge or over the copy, whatever the window's shape.
      const worldH = 2 * camera.position.z * Math.tan((camera.fov * Math.PI) / 360)
      const halfW = (worldH * camera.aspect) / 2
      const perUnit = height / worldH
      const placeIn = (slot: Slot | undefined, beside: number[], extent: number, max: number) =>
        slot
          ? [(slot.x / width - 0.5) * worldH * camera.aspect, -(slot.y / height - 0.5) * worldH, Math.min(max, slot.fit / (extent * perUnit))]
          : beside
      const hero = placeIn(slots?.hero, [halfW * 0.5, -0.12, Math.min(1, (halfW * 0.84) / 3.2)], 3.55, 1)
      const tour = placeIn(slots?.tour, [halfW * 0.225, 0.42, Math.min(0.7, (halfW * 1.1) / 5.3)], 5.3, 0.8)
      const end = placeIn(slots?.end, [0, 0.62, 0.86], 3.55, 0.9)
      const mix = (a: number[], b: number[], t: number) => a.map((v, n) => v + (b[n] - v) * t)
      let place = mix(hero, tour, intro)
      if (outro > 0) place = mix(place, end, outro)
      root.position.set(place[0], place[1] + Math.sin(f.time * 0.8) * 0.03, 0)
      root.scale.setScalar(place[2] * (1 - f.boot * 0.12))

      const active = touring > 0.5 ? Math.round(f.tour) : -1
      plates.forEach((p, n) => {
        const focus = touring * clamp01(1 - Math.abs(f.tour - n) * 1.7)
        const flyIn = clamp01(f.boot * 1.35 - n * 0.07)
        const out = 1 + open * 1.02 + focus * 0.34 + flyIn * flyIn * 2.4
        p.group.position.copy(p.normal).multiplyScalar(out)
        // faces that are not being presented step back, so the active one reads at once
        p.mats.main.opacity = 0.95 - touring * 0.5 * (1 - focus)
        p.mats.dim.opacity = 0.9 - touring * 0.45 * (1 - focus)
        p.mats.accent.opacity = 1 - touring * 0.62 * (1 - focus)
        p.tick(f.time)
      })
      tickChassis(f.time, open)

      renderer.render(scene, camera)

      const shown = place[2] > 0.02
      if (active < 0) return { shown, active, x: 0, y: 0 }
      plates[active].group.getWorldPosition(anchor).project(camera)
      return { shown, active, x: (anchor.x * 0.5 + 0.5) * width, y: (-anchor.y * 0.5 + 0.5) * height }
    },

    dispose() {
      scene.traverse((o) => {
        const mesh = o as THREE.Mesh
        if (mesh.geometry) mesh.geometry.dispose()
      })
      for (const m of lineMaterials) Object.values(m).forEach((mat) => mat.dispose())
      renderer.dispose()
      renderer.forceContextLoss()
    },
  }
}
