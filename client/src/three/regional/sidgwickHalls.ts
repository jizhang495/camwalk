import type { Feature, Vec2 } from '../../geo'
import { foundationLevel } from '../foundations'
import { terrain, type Kit } from '../kit'
import { cutWall, front, lining, pane, quad, type Hole, type Point } from './sidgwickFronts'
import { hallOrigin, hallPlan, hallTurn, terraceLevel } from './sidgwickHallsPlan'

// Shared parts of Lady Mitchell Hall and Little Hall: brown brick, bands of rough
// concrete, dark steel and folded metal roofs with standing seams. Everything is
// drawn in the frame of sidgwickHallsPlan.ts, X east and Z south, with heights
// above the terrace. Sources and estimates stand with the two models.
export const finish = {
  brick: 'stock:#b1adac',
  concrete: 'plaster:#dccfbe',
  rough: 'asphalt:#d3d0c6',
  roof: 'metal:#b3b8b8',
  seam: 'metal:#9ea4a5',
  flash: 'metal:#c3c7c7',
  steel: 'enamel:#43494e',
  dark: 'metal:#1f2a29',
  void: 'matte:#14181a',
  glass: 'glass:#2c524a',
  curtain: ['matte:#7fa06c', 'matte:#8fb07a', 'matte:#6e8f5e'],
  stainless: 'metal:#b9b6ae',
  black: 'enamel:#1f2226',
  white: '#f3f2ee',
}

/** Paint in the frame, with zero at the terrace. A single exported building stands level. */
export function inHall(k: Kit, site: Feature, paint: () => void) {
  const lift = k.scope === 'building' ? 0 : terraceLevel - foundationLevel(site)
  k.at(hallOrigin[0], lift, hallOrigin[1], hallTurn, paint)
}
/** Ground surfaces and furniture in the frame, following the slope. */
export function onGround(k: Kit, paint: () => void) {
  if (k.scope === 'building') return
  k.at(hallOrigin[0], 0, hallOrigin[1], hallTurn, () => terrain(k, paint))
}

type Facet = Point[]
const lift = (p: Point, y: number): Point => [p[0], p[1] + y, p[2]]
/** Points of a facet in the order that faces up. */
function upward(ring: Facet): Facet {
  let area = 0
  ring.forEach(([x, , z], i) => {
    const [u, , v] = ring[(i + 1) % ring.length]
    area += z * u - x * v
  })
  return area > 0 ? ring : ring.slice().reverse()
}
/**
 * A folded roof sheet over three or four corners. Seams run in the plan direction
 * `run` and keep their spacing from one facet to the next.
 */
export function sheet(k: Kit, corners: Facet, run: Vec2, pitch = 0.58, tint = finish.roof) {
  const ring = upward(corners),
    d = Math.hypot(...run),
    [s, t] = [run[0] / d, run[1] / d]
  const uv = (p: Point): [number, number] => [p[2] * s - p[0] * t, p[0] * s + p[2] * t]
  for (let i = 2; i < ring.length; i++) {
    const tri = [ring[0], ring[i - 1], ring[i]]
    k.tri(tri[0], tri[1], tri[2], tint, tri.map(uv))
    if (pitch) seams(k, tri, [s, t], pitch)
  }
}
function seams(k: Kit, tri: Facet, [s, t]: Vec2, pitch: number) {
  const across = tri.map((p) => p[2] * s - p[0] * t)
  for (let n = Math.ceil((Math.min(...across) + 0.02) / pitch); n * pitch < Math.max(...across) - 0.02; n++) {
    const hits: Point[] = []
    for (let i = 0; i < 3; i++) {
      const [a, b] = [across[i], across[(i + 1) % 3]],
        f = (n * pitch - a) / (b - a)
      if (!(f >= 0 && f < 1)) continue
      const [p, q] = [tri[i], tri[(i + 1) % 3]]
      hits.push([p[0] + (q[0] - p[0]) * f, p[1] + (q[1] - p[1]) * f, p[2] + (q[2] - p[2]) * f])
    }
    if (hits.length > 1) bar(k, lift(hits[0], 0.018), lift(hits[1], 0.018), 0.03, 0.05, finish.seam)
  }
}
/** A square bar between two points, upright in section. */
export function bar(k: Kit, a: Point, b: Point, wide: number, high: number, tint: string, more = 0) {
  const [x, y, z] = [b[0] - a[0], b[1] - a[1], b[2] - a[2]],
    flat = Math.hypot(x, z),
    long = Math.hypot(flat, y)
  if (long < 0.05) return
  k.at((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2, Math.atan2(-z, x), () =>
    k.box(0, 0, 0, long + more, high, wide, tint, 0, 0, Math.atan2(y, flat))
  )
}

/** An upright sheet with a level foot and a straight or sloping head, with upright seams. */
export function upstand(
  k: Kit,
  w: number,
  foot: number,
  [left, right]: Vec2,
  z = 0,
  pitch = 0.38,
  tint = finish.roof
) {
  quad(k, [0, foot, z], [w, foot, z], [w, right, z], [0, left, z], tint)
  const n = Math.max(1, Math.round(w / pitch))
  for (let i = 0; i <= n; i++) {
    const x = (w * i) / n,
      top = left + ((right - left) * i) / n
    if (top - foot > 0.05) k.box(x, (foot + top) / 2, z + 0.012, 0.03, top - foot, 0.045, finish.seam)
  }
  // Folded edge over the concrete and at the head.
  k.box(w / 2, foot + 0.02, z + 0.035, w + 0.04, 0.05, 0.09, finish.flash)
  bar(k, [0, left, z], [w, right, z], 0.07, 0.05, finish.flash, 0.03)
}

/** Heights shared by all walls of Lady Mitchell Hall, scaled from the photographs. */
export const levels = { low: 1.5, lowTop: 2.1, band: 5.2, eaves: 5.7, top: 6.25 }

/** Brick with openings under the upper band of rough concrete. */
export function brickWall(k: Kit, w: number, foot: number, holes: Hole[], band = levels.band) {
  cutWall(k, w, foot, band + 0.01, holes, finish.brick)
  k.box(w / 2, (band + levels.eaves) / 2, -0.12, w + 0.05, levels.eaves - band, 0.32, finish.concrete)
}
export const lowBand = (k: Kit, l: number, r: number) =>
  k.box(
    (l + r) / 2,
    (levels.low + levels.lowTop) / 2,
    -0.12,
    r - l,
    levels.lowTop - levels.low,
    0.33,
    finish.concrete
  )

const reveal: [string, string, string, string] = [finish.brick, finish.brick, finish.concrete, finish.dark]
/** Tall or low window in a dark frame, set back from the brick. */
export function slot(
  k: Kit,
  o: Hole,
  { rails = [] as number[], glass = finish.glass, depth = 0.16, tints = reveal } = {}
) {
  const { x, y, w, h } = o
  lining(k, o, depth, tints)
  pane(k, x, y, -depth, w, h, glass)
  for (const s of [0.025, w - 0.025]) k.box(x + s, y + h / 2, 0.02 - depth, 0.05, h, 0.06, finish.dark)
  for (const s of [0.03, ...rails, h - 0.03])
    k.box(x + w / 2, y + s, 0.02 - depth, w, s > 0.05 && s < h - 0.05 ? 0.045 : 0.06, 0.06, finish.dark)
}
/** Dark door leaf or fixed panel with close slats. */
export function slats(k: Kit, x: number, y: number, z: number, w: number, h: number, pitch = 0.085) {
  pane(k, x, y, z, w, h, finish.void)
  const n = Math.round(h / pitch)
  for (let i = 0; i < n; i++)
    quad(
      k,
      [x, y + (i + 0.1) * pitch, z + 0.035],
      [x + w, y + (i + 0.1) * pitch, z + 0.035],
      [x + w, y + (i + 0.85) * pitch, z + 0.008],
      [x, y + (i + 0.85) * pitch, z + 0.008],
      'metal:#3f474c'
    )
}

/** Pairs of glazed leaves in stainless frames, with a broad plate at the middle and upright pulls. */
export function glassDoors(k: Kit, x: number, z: number, widths: number[], h: number, pulls: number[]) {
  const steel = finish.stainless
  let l = x
  widths.forEach((w, i) => {
    const c = l + w / 2
    for (const s of [-1, 1]) k.box(c + s * (w / 2 - 0.032), h / 2, z, 0.06, h - 0.02, 0.05, steel)
    k.box(c, h - 0.045, z, w - 0.1, 0.07, 0.05, steel)
    k.box(c, 0.05, z, w - 0.1, 0.09, 0.05, steel)
    k.box(c, 0.93, z, w - 0.1, 0.24, 0.045, steel)
    k.box(c, h / 2, z - 0.006, w - 0.1, h - 0.12, 0.008, 'plateGlass:#9fb2b4')
    const s = pulls[i]
    if (s) {
      const u = c + s * (w / 2 - 0.1)
      k.rod(u, 1.12, z + 0.075, u, 1.52, z + 0.075, 0.013, steel, 6)
      for (const y of [1.13, 1.51]) k.rod(u, y, z + 0.02, u, y, z + 0.075, 0.011, steel, 5)
    }
    l += w
  })
}

/** White serif capitals on a dark fascia. */
export function lettering(k: Kit, x: number, y: number, z: number, w: number, h: number, text: string) {
  k.sign(x, y, z, w, h, text, 'transparent', '#f1f0ea', 0, {
    font: "Rockwell,'Roboto Slab','Bitstream Charter',Georgia,serif",
    weight: 700,
    height: 0.86,
    tracking: 0.03,
    border: false,
    pixelsPerMetre: 420,
  })
}

/** Black tube bent over between two posts. The posts stand on the terrace. */
export function guardRail(k: Kit, u: number, [a, b]: Vec2, bent: boolean) {
  const black = finish.black,
    top = 0.92,
    r = bent ? 0.024 : 0.042
  for (const v of [a, b]) k.rod(u, -0.25, v, u, bent ? top - 0.06 : top, v, r, black, 8)
  if (bent) {
    k.rod(u, top, a + 0.06, u, top, b - 0.06, r, black, 8)
    for (const [v, s] of [
      [a, 1],
      [b, -1],
    ])
      k.rod(u, top - 0.06, v, u, top, v + s * 0.06, r, black, 8)
  } else k.rod(u, top - 0.13, a, u, top - 0.13, b, 0.025, black, 8)
}

/** Foot of a wall between two places in the frame, below the lowest ground beside it. */
export function footOf(k: Kit, a: Vec2, b: Vec2, ground: (x: number, z: number) => number) {
  if (k.scope === 'building') return -0.12
  let low = 0
  for (let i = 0; i <= 5; i++) {
    const p = hallPlan(a[0] + ((b[0] - a[0]) * i) / 5, a[1] + ((b[1] - a[1]) * i) / 5)
    low = Math.min(low, ground(...p) - terraceLevel)
  }
  return low - 0.2
}
export { front }
