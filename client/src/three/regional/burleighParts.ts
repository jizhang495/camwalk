import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import type { Display } from '../blocks/shopDisplays'
import { panes, shop, side, sides, type Plot } from './fitzroyParts'
import { pier, wall, type Hole } from './fitzroySouthParts'
import { coat } from './homeFinish'
import { pitch, type Point } from './magdaleneRiver'
import { strip } from './wallFrame'

// Construction shared by the shops of Burleigh Street: ranges with flat roofs,
// shop windows under boards, the windows upstairs and dormers. Points of a plan
// are [metres along the front, metres behind it], in the frame of `plot` in
// fitzroyParts.ts. Colours are read from photographs of 2008 to 2024.
const paint = (colour: string) => coat('brick:' + colour).tint
export const red = paint('#985844'),
  brown = 'gault:#8d6f59',
  orange = 'gault:#b98c64',
  sooty = 'gault:#887860',
  pale = 'gault:#b8a582',
  cream = 'portland:#ddd4bf',
  white = 'enamel:#eceded',
  black = 'enamel:#24262a',
  render = 'matte:#e3e3df',
  roofing = 'matte:#5f6262',
  slates = 'slate:#8b8c90',
  lead = 'matte:#565b60',
  iron = 'metal:#2b2d2e',
  pane = 'glass:#55646c'

export type Range = {
  /** Corners in order, anticlockwise from above. Edge i runs to the next corner. */
  ring: Vec2[]
  /** Foot of the walls, or of one wall. */
  low: number | ((edge: number) => number)
  /** Top of the parapet. */
  top: number
  tint: string
  holes?: Record<number, Hole[]>
  /** Walls that are drawn elsewhere or stand inside another range. */
  skip?: number[]
  coping?: string
  /** Depth of the roof below the parapet. */
  drop?: number
}
/** Walls up to a parapet, with a flat roof behind it. */
export function range(k: Kit, { ring, low, top, tint, holes = {}, skip = [], coping = iron, drop = 0.25 }: Range) {
  ring.forEach((a, i) => {
    const b = ring[(i + 1) % ring.length]
    if (!skip.includes(i)) wall(k, a, b, typeof low === 'number' ? low : low(i), top, tint, holes[i], coping)
  })
  pitch(k, ring.map(([s, d]): Point => [s, top - drop, -d]), roofing)
}

export type Board = {
  low: number
  high: number
  tint: string
  text?: string
  ink?: string
  /** Middle, width and height of the lettering. */
  at?: [x: number, y: number, w: number, h: number]
  font?: string
}
export type Front = {
  l: number
  r: number
  goods: Display
  trim: string
  door?: [x: number, w: number]
  clearDoor?: boolean
  board: Board
  /** The board alone can run on over the piers. */
  over?: [number, number]
  /** How far the glass stands behind the wall. */
  deep?: number
}
/** Painted letters, fine enough to be read from close by. */
export function letters(k: Kit, x: number, y: number, z: number, w: number, h: number, text: string, ink: string, font = 'Arial,Helvetica,sans-serif') {
  k.sign(x, y, z, w, h, text, 'transparent', ink, 0, { font, weight: 700, height: 0.8, border: false, tracking: 0.04, pixelsPerMetre: 480 })
}
/** Shop windows between piers, each below its board. The wall above them starts at HEAD. */
export function fronts(k: Kit, p: Plot, shops: Front[], head: number, tint: string, from = 0, to = p.w) {
  let at = from
  const deepest = -Math.max(0.5, ...shops.map((s) => (s.deep ?? 0.36) + 0.1))
  for (const { l, r } of [...shops, { l: to, r: to }]) {
    if (l - at > 0.02) pier(k, at, l, p.base, head, 0, deepest, tint)
    at = r
  }
  shops.forEach((s, i) => {
    const { l, r, board: b, deep = 0.36, over: [a, z] = [l, r] } = s
    shop(k, s, p.grade, Math.min(head, b.low + 0.04), i * 2 + Math.round(l), -deep)
    // Panels close what is too narrow for a window beside the door.
    if (s.door)
      for (const [u, v] of [
        [l, s.door[0] - s.door[1] / 2],
        [s.door[0] + s.door[1] / 2, r],
      ])
        if (v - u > 0.01 && v - u <= 0.5) k.box((u + v) / 2, (p.base + head) / 2, -deep - 0.02, v - u, head - p.base, 0.12, s.trim)
    // Ceiling behind the board. A door that stands far back also has sides and a floor.
    const back = Math.max(0.51, deep + 0.1)
    k.box((l + r) / 2, (head + Math.min(head, b.low)) / 2 - 0.02, -(back + 0.07) / 2, r - l, 0.1, back - 0.07, s.trim)
    if (deep > 0.45) {
      const foot = p.grade((l + r) / 2) - 0.02
      k.box((l + r) / 2, foot - 0.1, -deep / 2, r - l, 0.2, deep, 'stone:#aaa396')
      for (const x of [l + 0.03, r - 0.03]) k.box(x, (p.base + head) / 2, -deep / 2 - 0.05, 0.06, head - p.base, deep - 0.02, s.trim)
    }
    // One board can serve several units. The others then give it no width.
    if (z - a < 0.05) return
    k.box((a + z) / 2, (b.low + b.high) / 2, 0.03, z - a - 0.02, b.high - b.low, 0.18, b.tint)
    k.box((a + z) / 2, b.high + 0.02, 0.05, z - a, 0.05, 0.24, iron)
    if (b.text && b.at) letters(k, b.at[0], b.at[1], 0.128, b.at[2], b.at[3], b.text, b.ink ?? '#f2f2f0', b.font)
  })
}

/** Window with a stone or painted frame around it, set back in the brickwork. */
export const framed =
  (o: { cols?: number; rows?: number; paint?: string; glass?: string; edge?: string; deep?: number; rim?: number; meet?: number[]; sill?: string } = {}) =>
  (k: Kit, { l, b, r, t }: Hole) => {
    const { cols = 2, rows = 1, paint = white, glass = pane, edge = cream, deep = 0.09, rim = 0.07, meet, sill = edge } = o
    const [x, y] = [(l + r) / 2, (b + t) / 2]
    // The frame lines the opening and stands a little proud of the bricks.
    for (const s of sides) {
      k.box(x + (s * (r - l - rim)) / 2, y, -deep / 2 + 0.01, rim, t - b, deep + 0.05, edge)
      k.box(x, s < 0 ? b + rim / 2 : t - rim / 2, -deep / 2 + (s < 0 ? 0.035 : 0.012), r - l + (s < 0 ? 0.1 : 0), rim, deep + (s < 0 ? 0.1 : 0.05), s < 0 ? sill : edge)
    }
    panes(k, x, y, -deep, r - l - 2 * rim + 0.01, t - b - 2 * rim + 0.01, cols, rows, paint, { stile: 0.06, bar: 0.055, glass, meet })
  }
/** Sash window with a stone lintel over it. */
export const sash =
  (paint = white, lintel = 'portland:#cdbf9f', cols = 1, deep = 0.12) =>
  (k: Kit, h: Hole) => {
    const x = (h.l + h.r) / 2,
      w = h.r - h.l
    framed({ cols, rows: 2, paint, edge: 'matte:#6c6253', deep, rim: 0.025, meet: [1], sill: lintel })(k, h)
    if (lintel) k.box(x, h.t + 0.14, 0.004, w + 0.36, 0.28, 0.05, lintel)
  }

export const opening = (x: number, w: number, b: number, t: number, paint?: Hole['paint']): Hole => ({
  l: x - w / 2,
  r: x + w / 2,
  b,
  t,
  paint,
})

/** Gabled dormer on a front slope, with lead cheeks. ROOF gives the height of the slope over a depth. */
export function dormer(
  k: Kit,
  o: { x: number; w: number; d: number; eaves: number; apex: number; base: number; slope: number; verge?: string; frame?: string }
) {
  const { x, w, d, eaves, apex, base, slope, verge = white, frame = white } = o,
    sill = base + slope * d,
    back = (y: number) => (y - base) / slope,
    lip = 0.22
  for (const s of sides) {
    const u = x + (s * w) / 2
    k.tri([u, sill, -d], [u, eaves, -d], [u, eaves, -back(eaves)], lead, [[0, 0], [0, eaves - sill], [back(eaves) - d, eaves - sill]])
    const [e, y] = [x + s * (w / 2 + 0.14), eaves - 0.12]
    pitch(k, [[e, y, -(d - lip)], [x, apex, -(d - lip)], [x, apex, -back(apex)], [e, y, -back(y)]], slates)
    strip(k, [e, y - 0.05, -(d - lip)], [x, apex - 0.05, -(d - lip)], 0.2, 0.05, verge)
    strip(k, [e, y - 0.02, -(d - lip)], [e, y - 0.02, -back(y)], 0.1, 0.06, verge)
  }
  k.box(x, apex + 0.01, -(d - lip + back(apex)) / 2, 0.16, 0.07, back(apex) - d + lip, slates)
  const rim = (y: number) => k.box(x, y, -d + 0.01, w, 0.1, 0.1, lead)
  rim(sill + 0.02)
  // Lead behind the window and up into the gable.
  k.tri([x - w / 2, eaves, -d], [x + w / 2, eaves, -d], [x, apex - 0.05, -d], lead)
  k.box(x, (sill + eaves) / 2, -d - 0.02, w, eaves - sill, 0.03, lead)
  panes(k, x, (sill + eaves) / 2 + 0.04, -d + 0.005, w - 0.24, eaves - sill - 0.12, 2, 1, frame, { stile: 0.07, bar: 0.1, glass: pane })
}

/** Rail on posts along a line of the plan, seen from outside. */
export function rail(k: Kit, a: Vec2, b: Vec2, y: number, high: number, tint: string, every = 1.3, bars = 1) {
  side(k, a, b, (w) => {
    const n = Math.max(1, Math.round(w / every))
    for (let i = 0; i <= n; i++) k.box(Math.min(w - 0.02, Math.max(0.02, (w * i) / n)), y + high / 2, 0, 0.035, high, 0.035, tint)
    for (let j = 0; j < bars; j++) k.box(w / 2, y + high * (1 - j / (bars + 0.3)), 0, w, 0.045, 0.045, tint)
  })
}

/** Sign on a bracket, square to the wall. */
export function hanging(k: Kit, x: number, y: number, w: number, h: number, tint: string, text?: string, ink = '#f3f3f1') {
  k.box(x, y + h / 2 + 0.05, w / 2 + 0.12, 0.035, 0.035, w + 0.3, iron)
  k.box(x, y, w / 2 + 0.16, 0.07, h, w, tint)
  if (text)
    for (const s of sides) k.at(x + s * 0.04, 0, w / 2 + 0.16, (s * Math.PI) / 2, () => letters(k, 0, y, 0, w * 0.86, h * 0.42, text, ink))
}
/** Finish of a small block in the colour of a brick wall. */
export const solid = (finish: string) => coat(finish).tint
