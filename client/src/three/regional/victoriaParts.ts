import type { Vec2 } from '../../geo'
import { masonry, opening, panel, sheet, stroke, type Opening, type Point } from '../blocks/botolphMasonry'
import type { Kit } from '../kit'
import { yawOf } from '../streetPlan'
import { archRing, fanlight, flatArch, houseSash, panelledDoor, pitch, roundHead } from './jesusLaneHouses'

// Joinery, brickwork, ironwork and roofs shared by the houses of Victoria
// Street. Every size is in metres. Heights stand on the pavement at the door.
export const white = '#ece7da',
  iron = 'metal:#272722',
  pipe = 'metal:#2c2b29',
  slates = 'slate:#8b8c90',
  lead = 'metal:#8a8d8f',
  flags = 'pavement:#cbc6ba',
  red = '#a05b45',
  buff = '#cdaa7c'
export const both = [-1, 1] as const

export type Glazing = 'plain' | 'two' | 'four' | 'six' | 'margin' | 'sides'
const panes = { plain: [1, 1], two: [2, 1], four: [2, 2], six: [3, 2], margin: [1, 1], sides: [1, 1] } as const
export type Dress = 'arch' | 'lintel' | 'splay' | 'case' | 'none'
export type Light = {
  x: number
  w: number
  sill: number
  head: number
  glaze?: Glazing
  dress?: Dress
  glass?: string
  depth?: number
  /** Seen only over the yards. */
  far?: boolean
}
// Dark panes, a pale blind and net curtains take turns along the street.
const interiors = ['glass:#39434b', 'glass:#8d9291', 'glass:#454c52', 'glass:#6c7376', 'glass:#333c45']
export const glassFor = (n: number) => interiors[Math.abs(Math.round(n * 7.3)) % interiors.length]

/** A sash that nobody can come near: the same bars as single faces. */
export function farPane(k: Kit, { x, w, sill, head, depth }: Opening, glass = glassFor(x + sill)) {
  const y = (sill + head) / 2,
    h = head - sill,
    z = -depth
  panel(k, x, y, z + 0.01, w, h, glass, 1, 0.8)
  for (const s of both) {
    panel(k, x + s * (w / 2 - 0.04), y, z + 0.04, 0.08, h, white)
    panel(k, x, y + s * (h / 2 - 0.045), z + 0.04, w, 0.09, white)
  }
  panel(k, x, y, z + 0.045, w, 0.06, white)
  panel(k, x, y, z + 0.03, 0.03, h, white)
  k.box(x, sill - 0.05, 0, w + 0.18, 0.1, 0.14, white)
}

export function pane(k: Kit, o: Opening, glaze: Glazing, glass?: string) {
  const [columns, rows] = panes[glaze]
  houseSash(k, o, { columns, rows, glass: glass ?? glassFor(o.x + o.sill), trim: white, sill: white })
  if (glaze === 'sides') {
    // One wide sash between two narrow lights.
    for (const s of both)
      k.box(o.x + s * o.w * 0.29, (o.sill + o.head) / 2, 0.055 - o.depth, 0.075, o.head - o.sill, 0.08, white)
    return
  }
  if (glaze !== 'margin') return
  // Margin panes: one bar down each side, one across the top and the foot.
  const z = 0.052 - o.depth,
    y = (o.sill + o.head) / 2,
    h = o.head - o.sill
  for (const s of both) {
    panel(k, o.x + s * (o.w / 2 - 0.21), y, z, 0.026, h - 0.12, white)
    panel(k, o.x, y + s * (h / 2 - 0.23), z, o.w - 0.14, 0.024, white)
  }
}

/** A front wall with its windows. Doors are cut here and hung by the house itself. */
export function front(
  k: Kit,
  w: number,
  base: number,
  high: number,
  wall: string,
  lights: Light[],
  doors: Opening[] = [],
  rubbed = lighter(wall)
) {
  const holes = lights.map((l) => opening(l.x, l.w, l.sill, l.head, l.depth ?? 0.1))
  masonry(k, w, base, high, wall, [...holes, ...doors], white)
  lights.forEach((l, i) => {
    const o = holes[i]
    if (l.far) farPane(k, o, l.glass)
    else pane(k, o, l.glaze ?? 'plain', l.glass)
    if (l.dress === 'lintel') k.box(l.x, l.head + 0.17, 0.004, l.w + 0.5, 0.3, 0.06, white)
    else if (l.dress === 'splay') flatArch(k, o, 0.3, 0.17, white, 0.012)
    else if (l.dress === 'case') architrave(k, o, 0.24)
    else if (l.dress !== 'none') flatArch(k, o, 0.23, 0.08, rubbed)
  })
}

/** A tint a step lighter, for rubbed arches. */
export function lighter(tint: string, by = 0.05) {
  const [finish, hex] = tint.split(':')
  const rgb = [1, 3, 5].map((i) =>
    Math.min(255, Math.round(Number.parseInt(hex.slice(i, i + 2), 16) * (1 + by)))
  )
  return finish + ':#' + rgb.map((c) => c.toString(16).padStart(2, '0')).join('')
}

/** Moulded surround of painted stone with a deeper sill. */
export function architrave(k: Kit, { x, w, sill, head }: Opening, wide: number, out = 0.05) {
  const h = head - sill
  for (const s of both) {
    k.box(x + s * (w / 2 + wide / 2), (sill + head) / 2, out / 2, wide, h, out, white)
    k.box(
      x + s * (w / 2 + wide - 0.035),
      (sill + head) / 2,
      out / 2 + 0.018,
      0.07,
      h + wide * 2,
      out + 0.02,
      white
    )
  }
  k.box(x, head + wide / 2, out / 2, w + 2 * wide, wide, out, white)
  k.box(x, head + wide - 0.035, out / 2 + 0.018, w + 2 * wide - 0.14, 0.07, out + 0.02, white)
  k.box(x, sill - wide / 2, out / 2 + 0.03, w + 2 * wide + 0.12, wide, out + 0.08, white)
}

/** Painted case round a door which reaches the step. */
export function doorCase(
  k: Kit,
  { x, w, head }: Opening,
  floor: number,
  wide: number,
  out = 0.07,
  tint = white
) {
  const top = head + wide
  for (const s of both) {
    k.box(x + s * (w / 2 + wide / 2), (floor + top) / 2, out / 2, wide, top - floor, out, tint)
    k.box(x + s * (w / 2 + wide - 0.04), (floor + top) / 2, out / 2 + 0.02, 0.08, top - floor, out + 0.02, tint)
  }
  k.box(x, head + wide / 2, out / 2, w, wide, out, tint)
  k.box(x, top - 0.03, out / 2 + 0.03, w + 2 * wide + 0.08, 0.08, out + 0.04, tint)
}

export type RoundDoor = {
  x: number
  /** Half the clear width. The head is a half circle on it. */
  a: number
  /** Foot of the door and the springing of its arch. */
  floor: number
  spring: number
  tint: string
  /** What fills the arch over the leaf. */
  top: 'glass' | 'white'
  /** Painted face of the arch as well as its reveal. */
  painted?: boolean
  imposts?: boolean
  leaf?: 'six' | 'four' | 'plank'
}
const leaves: Record<string, [number, number][]> = {
  six: [
    [0.05, 0.3],
    [0.4, 0.74],
    [0.8, 0.95],
  ],
  four: [
    [0.06, 0.36],
    [0.46, 0.94],
  ],
}
export const doorHole = ({ x, a, spring }: RoundDoor, base: number) => opening(x, 2 * a, base, spring + a, 0.14)

export function roundDoor(k: Kit, d: RoundDoor, wall: string, base: number) {
  const { x, a, spring, floor, tint } = d
  roundHead(k, x, spring, a, a, 0.14, wall, white)
  if (d.painted) {
    archRing(k, x, spring, a, a, 0.2, 0.014, white)
    archRing(k, x, spring, a + 0.2, a + 0.2, 0.22, 0.007, lighter(wall))
  } else archRing(k, x, spring, a, a, 0.23, 0.007, lighter(wall))
  if (d.imposts) for (const s of both) k.box(x + s * (a + 0.16), spring - 0.03, 0.015, 0.34, 0.085, 0.07, white)
  if (d.top === 'glass') fanlight(k, x, spring + 0.03, a - 0.05, a - 0.05, -0.12, 0)
  else {
    // A blank half round of painted boards.
    const n = 10
    for (let i = 0; i < n; i++) {
      const at = (j: number): Point => [
        x + (a - 0.01) * Math.cos((j * Math.PI) / n),
        spring + (a - 0.01) * Math.sin((j * Math.PI) / n),
        -0.1,
      ]
      k.tri([x, spring, -0.1], at(i), at(i + 1), white)
    }
  }
  k.box(x, spring, -0.09, 2 * a, 0.07, 0.1, white)
  for (const s of both)
    k.box(x + s * (a - 0.035), (spring + floor) / 2, -0.09, 0.07, spring - floor, 0.1, white)
  leaf(k, x, floor + 0.02, 2 * a - 0.14, spring - floor - 0.05, -0.12, tint, d.leaf ?? 'six')
  threshold(k, x, 2 * a, floor, base)
}

export function leaf(
  k: Kit,
  x: number,
  foot: number,
  w: number,
  h: number,
  z: number,
  tint: string,
  kind: 'six' | 'four' | 'plank' = 'four'
) {
  panel(k, x, foot + h / 2, z - 0.03, w + 0.06, h + 0.06, '#1b1a18')
  if (kind !== 'plank') return panelledDoor(k, x, foot, w, h, z, tint, leaves[kind], shade(tint))
  k.box(x, foot + h / 2, z, w, h, 0.06, tint)
  for (let i = 1; i < 6; i++) panel(k, x + (i / 6 - 0.5) * w, foot + h / 2, z + 0.032, 0.012, h, shade(tint))
}
/** The same paint in the shadow of a moulding. */
export function shade(tint: string, by = 0.55) {
  const i = tint.indexOf('#')
  const rgb = [1, 3, 5].map((j) => Math.round(Number.parseInt(tint.slice(i + j, i + j + 2), 16) * by))
  return tint.slice(0, i) + '#' + rgb.map((c) => c.toString(16).padStart(2, '0')).join('')
}

export function threshold(k: Kit, x: number, w: number, floor: number, base: number, out = 0.12) {
  // A little higher than the top step in front of it.
  const top = floor + 0.012
  k.box(x, (top + base) / 2, out / 2 - 0.1, w + 0.06, top - base, out + 0.2, 'stone:#a89f8d')
}

/** A square-headed door with a glazed light over it. */
export function squareDoor(
  k: Kit,
  o: Opening,
  floor: number,
  light: number,
  tint: string,
  base: number,
  kind: 'six' | 'four' = 'six'
) {
  const { x, w, head, depth } = o,
    z = 0.02 - depth,
    bar = head - light
  panel(k, x, head - light / 2, z - 0.02, w - 0.1, light - 0.06, 'glass:#2c3337')
  for (const s of both)
    k.box(x + s * (w / 2 - 0.035), (head + floor) / 2, z + 0.02, 0.07, head - floor, 0.1, white)
  k.box(x, head - 0.035, z + 0.02, w, 0.07, 0.1, white)
  k.box(x, bar, z + 0.03, w - 0.1, 0.08, 0.11, white)
  leaf(k, x, floor + 0.02, w - 0.14, bar - floor - 0.06, z, tint, kind)
  threshold(k, x, w, floor, base)
}

/** Brick shaft with oversailing courses and its row of pots, from front to back. */
export function stack(
  k: Kit,
  x: number,
  z: number,
  w: number,
  d: number,
  low: number,
  high: number,
  tint: string,
  row: string,
  tall = 0.5
) {
  k.box(x, (low + high) / 2, z, w, high - low, d, tint)
  k.box(x, high - 0.24, z, w + 0.09, 0.08, d + 0.09, tint)
  k.box(x, high - 0.07, z, w + 0.13, 0.14, d + 0.13, tint)
  const paints: Record<string, string> = { r: red, b: buff, w: '#d8d2c2', k: '#3b3330' }
  const n = row.length
  // Pots stand in one row along the longer side.
  const long = Math.max(w, d)
  for (let i = 0; i < n; i++) {
    const u = n > 1 ? (i / (n - 1) - 0.5) * (long - 0.4) : 0,
      h = tall * (1 + 0.16 * ((i * 5) % 3) - 0.12)
    const [px, pz] = d >= w ? [x, z - u] : [x + u, z]
    const tone = paints[row[i]]
    k.cyl(px, high + h / 2, pz, 0.105, 0.14, h, tone, 8)
    k.cyl(px, high + h - 0.04, pz, 0.135, 0.135, 0.08, tone, 8)
  }
}

/** Points of a roof or a flank from the front wall inwards: [metres behind the front, height]. */
export type Section = [number, number][]

/** One blind end wall under its roof, seen from the left or the right of the house. */
export function flank(k: Kit, side: 'l' | 'r', x: number, base: number, section: Section, tint: string) {
  k.at(x, 0, 0, side === 'l' ? -Math.PI / 2 : Math.PI / 2, () => {
    const s = side === 'l' ? -1 : 1
    const line = section.map(([d, y]): [number, number] => [s * d, y]).sort((a, b) => a[0] - b[0])
    for (let i = 1; i < line.length; i++) {
      const [a, h] = line[i - 1],
        [b, H] = line[i]
      if (b - a > 0.01) sheet(k, [a, base, 0], [b, base, 0], [b, H, 0], [a, h, 0], tint)
    }
  })
}

/** Two slopes and their ridge tiles, with a gutter along both eaves. */
export function saddle(
  k: Kit,
  l: number,
  r: number,
  section: Section,
  tint = slates,
  { over = 0.17, gutters = true }: { over?: number; gutters?: boolean } = {}
) {
  const [[f, fy], [c, cy], [e, ey]] = section
  const fall = (cy - fy) / (c - f),
    back = (cy - ey) / (e - c)
  pitch(k, l, r, [-f + over, fy - over * fall + 0.05], [-c, cy + 0.05], tint)
  pitch(k, l, r, [-e - over, ey - over * back + 0.05], [-c, cy + 0.05], tint)
  k.box((l + r) / 2, cy + 0.07, -c, r - l, 0.08, 0.2, 'slate:#6d6e72')
  if (!gutters) return
  k.box((l + r) / 2, fy - over * fall + 0.005, -f + over - 0.02, r - l, 0.11, 0.13, pipe)
  k.box((l + r) / 2, fy - over * fall - 0.05, -f + 0.05, r - l, 0.09, 0.1, pipe)
  k.box((l + r) / 2, ey - over * back + 0.005, -e - over + 0.02, r - l, 0.11, 0.13, pipe)
}

/** A plain rear wall set out from the two ends of the house. */
export function rearWall(
  k: Kit,
  l: number,
  r: number,
  dl: number,
  dr: number,
  base: number,
  high: number,
  tint: string,
  lights: Light[] = []
) {
  const a: Vec2 = [r, -dr],
    b: Vec2 = [l, -dl]
  k.at((l + r) / 2, 0, -(dl + dr) / 2, yawOf(a, b), () =>
    front(
      k,
      Math.hypot(b[0] - a[0], b[1] - a[1]),
      base,
      high,
      tint,
      lights.map((l) => ({ ...l, far: true }))
    )
  )
}

export function downpipe(k: Kit, x: number, z: number, low: number, high: number) {
  k.box(x, (low + high) / 2, z + 0.06, 0.08, high - low, 0.08, pipe)
  k.box(x, high - 0.12, z + 0.07, 0.19, 0.2, 0.15, pipe)
  for (let y = low + 1.4; y < high - 0.6; y += 1.9) k.box(x, y, z + 0.05, 0.13, 0.05, 0.1, pipe)
}

/** Upright bars with spear heads between two rails. */
export function spears(k: Kit, a: number, b: number, z: number, foot: number, high: number, tint = iron) {
  const w = b - a,
    mid = (a + b) / 2
  for (const y of [foot + 0.09, foot + high - 0.14]) k.box(mid, y, z, w, 0.032, 0.04, tint)
  const n = Math.max(1, Math.round(w / 0.135))
  for (let i = 0; i <= n; i++) {
    const x = a + (i / n) * w,
      post = i === 0 || i === n
    k.box(x, foot + high / 2, z, post ? 0.045 : 0.019, high, post ? 0.045 : 0.019, tint)
    k.cyl(x, foot + high + 0.05, z, 0, post ? 0.038 : 0.022, 0.12, tint, 4)
  }
}

/** Handrail and bars down one side of a flight, from the door to the pavement. */
export function rakedRail(k: Kit, x: number, near: Point, far: Point, tint = iron) {
  k.rod(x, near[1] + 0.9, near[2], x, far[1] + 0.9, far[2], 0.02, tint, 6)
  const n = Math.max(2, Math.round(Math.abs(far[2] - near[2]) / 0.16))
  for (let i = 0; i <= n; i++) {
    const t = i / n
    const y = near[1] + t * (far[1] - near[1])
    k.box(x, y + 0.45, near[2] + t * (far[2] - near[2]), 0.018, 0.9, 0.018, tint)
  }
}

/** A flight up to a door that stands back from the street. */
export function flight(
  k: Kit,
  x: number,
  w: number,
  top: number,
  back: number,
  steps: number,
  base: number,
  tint: string
) {
  const tread = back / steps
  for (let i = 0; i < steps; i++) {
    const y = top - (i * top) / steps
    const z = -back + (i + 0.5) * tread
    // The nosing is the whole tread. It starts under the next step, and the body ends inside it.
    k.box(x, (y - 0.02 + base) / 2, z, w, y - 0.02 - base, tread + 0.002, tint)
    k.box(x, y - 0.025, z + 0.01, w + 0.03, 0.05, tread + 0.04, lighter(tint, 0.08))
  }
}

// One panel of the cast balcony front: a tall middle bar, four scrolls and a leaf.
function scrollwork(k: Kit, x: number, y: number, z: number, w: number, h: number, tint: string) {
  k.box(x, y, z, 0.02, h, 0.02, tint)
  const r = Math.min(w / 4.2, h / 4.4)
  for (const s of both)
    for (const t of both) {
      const cx = x + s * (r + 0.02),
        cy = y + t * (h / 2 - r - 0.03)
      // Each scroll winds in from the bar to a small eye.
      const n = 9
      for (let i = 0; i < n; i++) {
        const a = Math.PI + ((i + 0.5) / n) * Math.PI * 1.9,
          q = r * (1 - (0.62 * i) / n)
        const e = (Math.PI * 1.9 * q) / n + 0.012
        k.box(cx + s * q * Math.cos(a), cy - t * q * Math.sin(a), z, 0.016, e, 0.016, tint, 0, 0, -s * t * a)
      }
      k.box(x + s * (r * 0.95 + 0.02), y + t * 0.09, z, 0.016, 0.24, 0.016, tint, 0, 0, s * t * 0.7)
      k.box(cx, cy, z, 0.035, 0.035, 0.026, tint, 0, 0, 0.8)
    }
  k.box(x, y, z, 0.05, 0.05, 0.035, tint, 0, 0, 0.785)
}

/** Iron balcony on brackets across a whole front, with a return at each end. */
export function balcony(
  k: Kit,
  l: number,
  r: number,
  y: number,
  out: number,
  tint: string,
  panels: [x: number, wide: number][]
) {
  const w = r - l,
    mid = (l + r) / 2,
    h = 0.92
  k.box(mid, y - 0.05, out / 2, w, 0.09, out, 'metal:#33322f')
  k.box(mid, y - 0.02, out - 0.01, w + 0.04, 0.12, 0.05, pipe)
  for (let i = 0; i < 6; i++) {
    const x = l + 0.25 + (i / 5) * (w - 0.5)
    k.box(x, y - 0.16, out * 0.42, 0.07, 0.13, out * 0.8, pipe)
    k.box(x, y - 0.27, out * 0.2, 0.07, 0.12, out * 0.4, pipe)
  }
  const rails = (run: number) => {
    k.box(0, y + h, 0, run, 0.045, 0.05, tint)
    k.box(0, y + 0.09, 0, run, 0.028, 0.03, tint)
    k.box(0, y + h - 0.09, 0, run, 0.02, 0.02, tint)
  }
  k.at(mid, 0, out - 0.04, 0, () => rails(w))
  for (const [x, wide] of panels) scrollwork(k, x, y + 0.46, out - 0.04, wide, 0.72, tint)
  const n = Math.round(w / 0.125)
  for (let i = 0; i <= n; i++) {
    const x = l + (i / n) * w
    if (panels.some(([u, wide]) => Math.abs(u - x) < wide / 2)) continue
    k.box(x, y + h / 2, out - 0.04, 0.018, h, 0.018, tint)
  }
  for (const x of [l, r]) {
    k.at(x, 0, (out - 0.04) / 2, Math.PI / 2, () => {
      rails(out - 0.04)
      scrollwork(k, 0, y + 0.46, 0, 0.44, 0.72, tint)
      for (const s of both) k.box(s * 0.28, y + h / 2, 0, 0.018, h, 0.018, tint)
    })
    k.box(x, y + h / 2 + 0.03, out - 0.04, 0.045, h + 0.06, 0.045, tint)
    k.ball(x, y + h + 0.1, out - 0.04, 0.045, 0.06, 0.045, tint)
  }
}

export type Tier = { sill: number; head: number; rise?: number }
/** A bay of two storeys with slanting sides. */
export function cantedBay(
  k: Kit,
  x: number,
  wide: number,
  face: number,
  out: number,
  base: number,
  high: number,
  tint: string,
  tiers: Tier[],
  {
    bands = [],
    trim = tint,
    sills = trim,
    glaze = 'plain',
  }: { bands?: [y: number, h: number, d: number][]; trim?: string; sills?: string; glaze?: Glazing } = {}
) {
  const line: Vec2[] = [
    [x - wide / 2, 0],
    [x - face / 2, out],
    [x + face / 2, out],
    [x + wide / 2, 0],
  ]
  for (let i = 1; i < 4; i++) {
    const a = line[i - 1],
      b = line[i],
      w = Math.hypot(b[0] - a[0], b[1] - a[1])
    k.at((a[0] + b[0]) / 2, 0, (a[1] + b[1]) / 2, yawOf(a, b), () => {
      const holes = tiers.map(({ sill, head, rise = 0 }) => opening(0, w - 0.42, sill, head + rise, 0.1))
      masonry(k, w, base, high, tint, holes, trim)
      holes.forEach((o, j) => {
        const { rise = 0, head } = tiers[j]
        pane(k, o, glaze)
        if (rise) roundHead(k, 0, head, o.w / 2, rise, 0.1, tint, trim)
      })
      for (const [y, h, d] of bands) k.box(0, y, d / 2 - 0.02, w + d * 0.8, h, d, sills)
    })
  }
  return line
}

/** Slates from the eaves of a bay up to a line or a point on the main roof. */
export function bayRoof(k: Kit, line: Vec2[], eave: number, top: Point[], over = 0.13, tint = slates) {
  // Push the eaves line out all round.
  const mid = (line[0][0] + line[3][0]) / 2
  const p = line.map(
    ([x, z], i): Point => [
      x + Math.sign(x - mid) * over * (i === 0 || i === 3 ? 1 : 0.45),
      eave,
      z + (i === 1 || i === 2 ? over : 0),
    ]
  )
  const [tl, tr] = [top[0], top[top.length - 1]]
  const lay = (a: Point, b: Point, c: Point) => {
    // Rows of slates run level, so the texture follows the eaves of each face.
    const w = Math.hypot(b[0] - a[0], b[2] - a[2]) || 1,
      dx = (b[0] - a[0]) / w,
      dz = (b[2] - a[2]) / w
    const uv = (q: Point): [number, number] => {
      const s = (q[0] - a[0]) * dx + (q[2] - a[2]) * dz
      return [s, Math.hypot(q[0] - a[0] - s * dx, q[1] - a[1], q[2] - a[2] - s * dz)]
    }
    k.tri(a, b, c, tint, [uv(a), uv(b), uv(c)])
  }
  lay(p[0], p[1], tl)
  lay(p[1], p[2], tr)
  if (tl !== tr) lay(p[1], tr, tl)
  lay(p[2], p[3], tr)
  for (let i = 1; i < 4; i++) {
    const a = p[i - 1],
      b = p[i]
    k.at((a[0] + b[0]) / 2, 0, (a[2] + b[2]) / 2, yawOf([a[0], a[2]], [b[0], b[2]]), () =>
      k.box(0, eave - 0.05, -0.03, Math.hypot(b[0] - a[0], b[2] - a[2]) + 0.06, 0.11, 0.12, pipe)
    )
  }
}

/** Attic dormer with one sash, white cheeks and a small flat hood. */
export function atticDormer(k: Kit, x: number, z: number, w: number, low: number, high: number, deep: number) {
  const y = (low + high) / 2,
    h = high - low
  k.box(x, y, z - deep / 2, w, h, deep, lead)
  k.box(x, high + 0.05, z - deep / 2 + 0.08, w + 0.22, 0.1, deep + 0.26, white)
  k.box(x, high + 0.115, z - deep / 2 + 0.08, w + 0.28, 0.035, deep + 0.32, lead)
  for (const s of both) k.box(x + s * (w / 2 - 0.09), y, z + 0.03, 0.18, h, 0.08, white)
  k.box(x, low + 0.05, z + 0.05, w + 0.06, 0.1, 0.14, white)
  k.box(x, high - 0.05, z + 0.03, w, 0.1, 0.08, white)
  panel(k, x, y, z + 0.02, w - 0.34, h - 0.16, 'glass:#4d5a63', 1, 0.85)
  k.box(x, y, z + 0.04, w - 0.34, 0.05, 0.05, white)
}

/** Row of small brick blocks under the eaves with a pale strip of moulded flowers. */
export function floralEaves(k: Kit, w: number, top: number, wall: string, pale = 'portland:#d3c6a6') {
  k.box(0, top - 0.34, 0.02, w, 0.07, 0.07, wall)
  panel(k, 0, top - 0.21, 0.012, w, 0.17, pale)
  const n = Math.round(w / 0.24)
  for (let i = 0; i < n; i++) {
    const x = (i + 0.5 - n / 2) * (w / n)
    k.box(x, top - 0.21, 0.035, 0.11, 0.15, 0.09, wall)
    k.box(x, top - 0.21, 0.09, 0.07, 0.07, 0.03, pale)
  }
  k.box(0, top - 0.08, 0.05, w, 0.09, 0.14, wall)
}

/** Louvred shutters folded back on each side of a window. */
export function shutters(k: Kit, { x, w, sill, head }: Opening, tint: string, wide = 0.46) {
  const h = head - sill,
    y = (sill + head) / 2
  for (const s of both) {
    const u = x + s * (w / 2 + wide / 2 + 0.05)
    k.box(u, y, 0.03, wide, h, 0.045, shade(tint, 0.75))
    for (const t of both) k.box(u + t * (wide / 2 - 0.03), y, 0.045, 0.06, h, 0.05, tint)
    for (const t of [-1, 0, 1]) k.box(u, y + t * (h / 2 - 0.04), 0.045, wide, 0.08, 0.05, tint)
    const n = Math.floor(h / 0.11)
    for (let i = 0; i < n; i++) k.box(u, sill + (i + 0.5) * (h / n), 0.05, wide - 0.12, 0.05, 0.03, tint, -0.5)
  }
}

/** A trough of geraniums on a sill, in front of a low guard. */
export function flowers(k: Kit, x: number, y: number, w: number, seed: number, trough = '#5a3a2a') {
  k.box(x, y + 0.08, 0.16, w, 0.16, 0.18, trough)
  const n = Math.round(w / 0.12)
  for (let i = 0; i < n; i++) {
    const a = Math.sin(seed + i * 12.9898) * 43758.5453,
      t = a - Math.floor(a)
    const u = x + ((i + 0.5) / n - 0.5) * (w - 0.06)
    k.ball(u, y + 0.22 + t * 0.07, 0.16 + (t - 0.5) * 0.12, 0.09, 0.075, 0.08, t > 0.5 ? '#4c6b35' : '#3f5c2e')
    if (t > 0.35) k.ball(u + 0.02, y + 0.31 + t * 0.06, 0.2, 0.034, 0.03, 0.034, '#b8252c')
  }
}

export { opening, panel, sheet, stroke, type Opening, type Point }
