import type { Kit } from '../kit'
import { ashlarFace, block, foil, light, plate, reveal, ribbon, weathering, type Pt } from './bodleyMasonry'
import { taper } from './englishMartyrsParts'

// Cut stone of the Wesley Methodist Church: late Gothic of 1913 with four-centred arches.
// Drawn in wall space with +Z outdoors.
export const stone = 'portland:#e9e0ca',
  mould = 'portland:#aca391',
  slate = 'slate:#85868a',
  glass = 'leaded:#46525c',
  oak = 'matte:#6a4a31',
  dark = 'matte:#2c2622',
  timber = 'enamel:#4a2a20',
  pipe = '#aeb3b8'
export const both = [-1, 1]
const relief = 0.62

export const rect = (l: number, low: number, r: number, high: number): Pt[] => [
  [l, low],
  [r, low],
  [r, high],
  [l, high],
]

export type Head = { x: number; w: number; sill: number; spring: number; rise: number }
/** Low arch struck from four centres, from the right springing over the point to the left. */
export function tudor({ x, w, spring, rise }: Head, grow = 0, steps = 6): Pt[] {
  const half = w / 2 + grow,
    top = rise + grow
  const line = Array.from({ length: 2 * steps + 1 }, (_, i): Pt => {
    const s = Math.cos((i * Math.PI) / (2 * steps)),
      a = Math.abs(s)
    return [x + half * s, spring + top * (0.7 * Math.sqrt(1 - a ** 2.4) + 0.3 * (1 - a))]
  })
  return line
}
export const headRing = (h: Head, grow = 0, drop = grow, steps = 6): Pt[] => [
  [h.x - h.w / 2 - grow, h.sill - drop],
  [h.x + h.w / 2 + grow, h.sill - drop],
  ...tudor(h, grow, steps),
]

/** Hood over an arch with a carved stop at each end. */
export function hood(k: Kit, h: Head, grow: number, drop: number, out = 0.13, steps = 6) {
  const line = tudor(h, grow, steps),
    [x, y] = line[0]
  ribbon(k, [[x, y - drop], ...line, [2 * h.x - x, y - drop]], 0.13, -0.02, out, mould)
  for (const s of both) k.box(h.x + s * (x - h.x), y - drop - 0.08, 0.08, 0.2, 0.18, 0.18, mould, 0.3, 0.4)
}

export type Square = {
  x: number
  w: number
  sill: number
  top: number
  n: number
  small?: boolean
  depth?: number
  pane?: string
}
const splay = 0.13
export const squareHole = ({ x, w, sill, top }: Square) =>
  rect(x - w / 2 - splay, sill - 0.2, x + w / 2 + splay, top + splay)
/** Upright lights under a level head, with a row of small panels over them. */
export function square(k: Kit, o: Square) {
  const { x, w, sill, top, n, small = true, depth = 0.26, pane = glass } = o
  const each = w / n,
    bar = 0.1,
    head = small ? top - each * 0.62 : top - 0.04
  const holes: Pt[][] = []
  for (let i = 0; i < n; i++) {
    const c = x + (i + 0.5 - n / 2) * each,
      wide = each - bar,
      rise = wide * 0.62
    holes.push(light(c, wide, sill, head - rise, head))
    if (small)
      for (const s of both) {
        const u = c + s * each * 0.26,
          h = each * 0.15,
          low = head + 0.07
        holes.push([
          [u - h, low],
          [u + h, low],
          [u + h, top - 0.12],
          [u, top - 0.03],
          [u - h, top - 0.12],
        ])
      }
  }
  const inner = rect(x - w / 2, sill, x + w / 2, top)
  reveal(k, squareHole(o), inner, 0, depth, stone, 0.66)
  plate(k, inner, holes, -depth, stone)
  for (const h of holes) reveal(k, h, h, -depth, 0.1, stone, relief)
  plate(k, inner, [], -depth - 0.1, pane)
}

/** Glass and pierced stone in any ring at a depth. */
export function pierced(k: Kit, ring: Pt[], holes: Pt[][], z: number, thick = 0.12) {
  plate(k, ring, holes, z, stone)
  for (const h of holes) reveal(k, h, h, z, thick, stone, relief)
  plate(k, ring, [], z - thick, glass)
}

/** The wide window of an aisle: five lights that rise to the middle. */
export const aisleHead = (x: number): Head => ({ x, w: 2.35, sill: 1.65, spring: 3.05, rise: 0.72 })
export function aisleWindow(k: Kit, h: Head) {
  const inner = headRing(h)
  reveal(k, headRing(h, 0.3, 0.1), inner, 0, 0.3, stone, 0.66)
  const each = (h.w - 0.1) / 5
  const holes = [0, 1, 2, 3, 4].map((i) => {
    const d = Math.abs(i - 2),
      top = h.spring + [0.56, 0.47, 0.24][d]
    return light(h.x + (i - 2) * each, each - 0.1, h.sill + 0.06, top - 0.3, top)
  })
  pierced(k, inner, holes, -0.3)
  hood(k, h, 0.36, 0.12)
}

/** Round window of the transepts: two tall lights, four quatrefoils and ribs that open like branches. */
export const roseHole = (x: number, y: number, r: number) => ring(x, y, r + 0.28)
const ring = (x: number, y: number, r: number, n = 28): Pt[] =>
  Array.from({ length: n }, (_, i): Pt => {
    const t = (i * 2 * Math.PI) / n
    return [x + r * Math.cos(t), y + r * Math.sin(t)]
  })
export function rose(k: Kit, x: number, y: number, r: number) {
  const inner = ring(x, y, r)
  reveal(k, roseHole(x, y, r), inner, 0, 0.36, stone, 0.66)
  const f = r / 1.75,
    put = (points: Pt[]) => points.map(([a, b]): Pt => [x + a * f, y + b * f])
  const slit = (t: number, from: number, to: number, w: number, W: number): Pt[] => {
    const [s, c] = [Math.sin(t), Math.cos(t)],
      p = (d: number, e: number): Pt => [d * s + e * c, d * c - e * s]
    return [p(from, -w), p(to - 0.1, -W), p(to, 0), p(to - 0.1, W), p(from, w)]
  }
  const holes: Pt[][] = []
  for (const s of both) {
    // Tall lights with a cusped point at both ends.
    const t = light(s * 0.78, 0.42, 0, 0.7, 1.05)
    holes.push(put([...t.slice(2), ...t.slice(2).map(([a, b]): Pt => [2 * s * 0.78 - a, -b])]))
    for (const u of [0.27, 1.36]) {
      holes.push(put(foil(s * u, 0, 0.19, 4, Math.PI / 4, 3)))
      // Each quatrefoil lies in a cup that stands out.
      const [a, b] = put([[s * u, 0]])[0],
        cup = ring(a, b, 0.235 * f, 10)
      ribbon(k, [...cup, cup[0], cup[1]], 0.05, -0.37, -0.2, stone)
    }
    for (const v of both)
      for (const [x, t, from, to, w, W] of [
        // Narrow lights on both sides of the tall one, and panels up to the rim.
        [0.445, 0, 0.28, 0.9, 0.092, 0.092],
        [1.12, 0, 0.28, 0.9, 0.092, 0.092],
        [1.41, 0, 0.3, 0.76, 0.07, 0.07],
        [0.69, 0, 1.13, 1.5, 0.05, 0.085],
        [0.91, 0, 1.08, 1.37, 0.05, 0.085],
        [1.13, 0, 1, 1.2, 0.075, 0.085],
        // Ribs that spread from the middle.
        [0, 0.062, 0.62, 1.66, 0.018, 0.089],
        [0, 0.193, 0.62, 1.66, 0.022, 0.09],
        [0, 0.325, 0.72, 1.66, 0.026, 0.09],
      ])
        holes.push(put(slit(t, from, to, w, W).map(([a, b]): Pt => [s * (x + a), v * b])))
  }
  pierced(k, inner, holes, -0.36, 0.14)
  // The hood runs round the upper half and ends in two stops.
  const line = ring(x, y, r + 0.4).slice(0, 15)
  ribbon(k, line, 0.13, -0.02, 0.12, mould)
  for (const s of both) k.box(x + s * (r + 0.5), y - 0.06, 0.07, 0.34, 0.16, 0.18, mould)
}

/** Level moulding. */
export const string = (k: Kit, a: number, b: number, y: number, out = 0.1, h = 0.13) =>
  k.box((a + b) / 2, y, out / 2 - 0.03, Math.abs(b - a), h, out + 0.06, mould)
/** Base course with a sloping top. */
export function plinth(k: Kit, a: number, b: number, low: number, high = 0.85, out = 0.09) {
  k.box((a + b) / 2, (low + high) / 2, out / 2 - 0.03, Math.abs(b - a), high - low, out + 0.06, stone)
  k.box((a + b) / 2, high + 0.02, out / 2 - 0.04, Math.abs(b - a), 0.07, out + 0.07, mould)
}

/** Merlons with weathered caps over a string. */
export function battlements(k: Kit, a: number, b: number, y: number, n: number, back = 0.3) {
  const step = (b - a) / (2 * n - 1)
  k.box((a + b) / 2, y - 0.02, 0.02, b - a, 0.14, 0.18, mould)
  for (let i = 0; i < n; i++) {
    const x = a + (2 * i + 0.5) * step
    k.box(x, y + 0.42, -back / 2, step, 0.3, back, stone)
    k.box(x, y + 0.6, -back / 2 + 0.02, step + 0.1, 0.09, back + 0.12, mould)
    if (i < n - 1) k.box(x + step, y + 0.27, -back / 2 + 0.01, step, 0.08, back + 0.08, mould)
  }
  k.box((a + b) / 2, y + 0.14, -back / 2, b - a, 0.26, back, stone)
}

/** Buttress of steps, foot upwards: height and projection of each stage. */
export function steps(k: Kit, x: number, w: number, low: number, list: [top: number, out: number][]) {
  list.forEach(([top, out], i) => {
    const next = list[i + 1]?.[1] ?? 0
    block(k, x, low, top, w, -0.05, out, stone)
    k.box(x, top + 0.02, out / 2 + 0.03, w + 0.06, 0.09, out + 0.08, mould)
    weathering(k, x, w, top + 0.06, out, next, (out - next) * 1.5, mould)
    low = top
  })
}

/** Slim square shaft with a crocketed cap. */
export function pinnacle(k: Kit, x: number, z: number, low: number, neck: number, tip: number, w: number) {
  k.box(x, (low + neck) / 2, z, w, neck - low, w, stone)
  k.box(x, neck, z, w + 0.14, 0.1, w + 0.14, mould)
  crocketed(k, x, z, neck + 0.05, tip, w * 0.62, 4, 3)
}
/** Steep cap with leaves on its edges and a flower on the point. */
export function crocketed(
  k: Kit,
  x: number,
  z: number,
  low: number,
  tip: number,
  r: number,
  sides: number,
  rows: number
) {
  const top = tip - r * 0.75
  taper(k, [x, z], [low, top], [r, 0.05], stone, { sides })
  const leaf = r * 0.24
  for (let i = 0; i < sides; i++) {
    const t = ((i + 0.5) * 2 * Math.PI) / sides
    for (let j = 0; j < rows; j++) {
      const f = (j + 0.35) / rows,
        d = r + (0.05 - r) * f + leaf * 0.35
      k.box(
        x + d * Math.sin(t),
        low + (top - low) * f,
        z + d * Math.cos(t),
        leaf,
        leaf,
        leaf * 1.7,
        mould,
        0.5,
        t
      )
    }
  }
  for (const [y, s] of [
    [top, 0.42],
    [top + r * 0.45, 0.6],
  ])
    for (const a of [0, Math.PI / 4]) k.box(x, y, z, r * s, r * 0.22, r * s, mould, 0, a)
  k.box(x, tip - r * 0.15, z, r * 0.2, r * 0.6, r * 0.2, mould)
}

/** Stair turret at a corner of a side porch. */
export function turret(k: Kit, x: number, z: number, low: number) {
  taper(k, [x, z], [low, 0.8], [0.6, 0.57], stone)
  taper(k, [x, z], [0.8, 0.92], [0.57, 0.5], mould)
  taper(k, [x, z], [0.92, 5.05], [0.5, 0.5], stone)
  taper(k, [x, z], [5.05, 5.12], [0.5, 0.45], mould)
  taper(k, [x, z], [5.12, 7.2], [0.45, 0.45], stone)
  // Ribs between sunk panels.
  for (let i = 0; i < 8; i++) {
    const t = ((i + 0.5) * Math.PI) / 4
    k.box(x + 0.44 * Math.sin(t), 6.1, z + 0.44 * Math.cos(t), 0.1, 1.95, 0.1, stone, 0, t)
    k.box(x + 0.46 * Math.sin(t), 5.03, z + 0.46 * Math.cos(t), 0.12, 0.16, 0.14, mould, 0, t)
  }
  taper(k, [x, z], [6.78, 6.86], [0.48, 0.48], stone)
  taper(k, [x, z], [7.16, 7.24], [0.47, 0.56], mould)
  taper(k, [x, z], [7.24, 7.4], [0.56, 0.52], mould)
  crocketed(k, x, z, 7.4, 9.15, 0.5, 8, 4)
}

/** Cross on a small stone foot, in the plane of its gable. */
export function gableCross(k: Kit, x: number, y: number, z: number, h = 1.25) {
  taper(k, [x, z], [y, y + 0.42], [0.2, 0.09], mould, { sides: 4 })
  k.box(x, y + 0.4 + (h - 0.4) / 2, z, 0.1, h - 0.4, 0.1, mould)
  const arm = y + h - 0.3
  k.box(x, arm, z, 0.52, 0.1, 0.1, mould)
  for (const [a, b] of [
    [0.27, arm],
    [-0.27, arm],
    [0, y + h],
  ])
    k.box(x + a, b, z, 0.12, 0.15, 0.13, mould)
}

/** Raised stones along a gable, ending in small gabled blocks. */
export function coping(k: Kit, x: number, half: number, foot: number, apex: number, thick = 0.42) {
  ribbon(
    k,
    [
      [x - half - 0.06, foot],
      [x, apex],
      [x + half + 0.06, foot],
    ],
    0.2,
    -thick,
    0.08,
    mould
  )
  for (const s of both) {
    k.box(x + s * (half - 0.16), foot - 0.32, -thick / 2 + 0.07, 0.42, 0.7, thick + 0.16, stone)
    k.box(x + s * (half - 0.16), foot + 0.07, -thick / 2 + 0.07, 0.52, 0.12, thick + 0.24, mould)
  }
}

/** Two oak leaves with cusped panels and long hinges, under any head. */
export function doors(k: Kit, h: Head, z: number) {
  plate(k, headRing(h), [], z, oak)
  const leaf = h.w / 2
  for (const s of both) {
    for (let i = 0; i < 3; i++) {
      const x = h.x + s * (0.06 + (i + 0.5) * ((leaf - 0.1) / 3)),
        wide = (leaf - 0.1) / 3 - 0.07,
        top = h.spring - 0.12 + (i < 2 ? 0.16 * h.rise : -0.1)
      plate(k, light(x, wide, h.sill + 0.22, top - wide * 0.7, top), [], z + 0.016, '#583b26')
    }
    k.box(h.x + s * leaf * 0.52, h.sill + 0.95, z + 0.03, leaf * 0.92, 0.14, 0.05, oak)
    for (const y of [0.45, h.spring - h.sill - 0.55])
      k.box(h.x + s * leaf * 0.56, h.sill + y, z + 0.045, leaf * 0.86, 0.06, 0.02, dark)
    k.cyl(h.x + s * 0.12, h.sill + 1.12, z + 0.06, 0.035, 0.035, 0.05, dark, 8, Math.PI / 2)
  }
  k.box(
    h.x,
    h.sill + (h.spring + h.rise * 0.7 - h.sill) / 2,
    z + 0.035,
    0.07,
    h.spring + h.rise * 0.7 - h.sill,
    0.07,
    oak
  )
}

/** Curve that hangs from a point and turns out level at its foot. */
export const ogee = (x: number, half: number, foot: number, peak: number, steps = 6): Pt[] =>
  Array.from({ length: 2 * steps + 1 }, (_, i): Pt => {
    const s = 1 - i / steps,
      a = Math.abs(s)
    // Hollow near the point, round towards the ends.
    const f = a < 0.5 ? 1 - 1.55 * a + 0.35 * a * (1 - 2 * a) * -1 : 0.9 * (1 - a) ** 2
    return [x + half * s, foot + (peak - foot) * Math.max(0, f)]
  })

/** Carved shield. */
export function shield(k: Kit, x: number, y: number, z: number, w: number) {
  const h = w * 1.2
  plate(
    k,
    [
      [x - w / 2, y + h / 2],
      [x - w / 2, y],
      [x, y - h / 2],
      [x + w / 2, y],
      [x + w / 2, y + h / 2],
    ],
    [],
    z,
    mould
  )
  k.box(x, y + h * 0.1, z - 0.03, w * 0.8, h * 0.72, 0.08, mould)
}

/** Dark timber window in a plain opening. */
export type Plain = { x: number; w: number; sill: number; top: number; n?: number; frame?: string }
export const plainHole = ({ x, w, sill, top }: Plain) => rect(x - w / 2, sill, x + w / 2, top)
export function plainWindow(k: Kit, o: Plain) {
  const { x, w, sill, top, n = 2, frame = timber } = o
  const hole = plainHole(o),
    y = (sill + top) / 2,
    h = top - sill,
    each = w / n
  reveal(k, hole, hole, 0, 0.16, stone, 0.7)
  k.box(x, y, -0.15, w, h, 0.02, 'glass:#39434d')
  for (const s of both) {
    k.box(x + s * (w / 2 - 0.04), y, -0.11, 0.08, h, 0.07, frame)
    k.box(x, y + s * (h / 2 - 0.04), -0.112, w, 0.08, 0.066, frame)
  }
  for (let i = 1; i < n; i++) k.box(x - w / 2 + i * each, y, -0.108, 0.1, h, 0.074, frame)
  k.box(x, sill - 0.04, 0.02, w + 0.16, 0.1, 0.12, mould)
}

/** Lead pipe with a hopper, painted pale grey. */
export function drain(k: Kit, x: number, low: number, high: number, z = 0.1) {
  k.cyl(x, (low + high) / 2, z, 0.055, 0.055, high - low, pipe, 8)
  k.box(x, high, z + 0.02, 0.3, 0.26, 0.24, pipe)
  k.box(x, high - 0.2, z + 0.01, 0.18, 0.18, 0.17, pipe)
  for (let y = low + 0.7; y < high - 0.5; y += 1.7) k.box(x, y, z - 0.02, 0.17, 0.08, 0.13, pipe)
}

export { ashlarFace, plate, reveal, ribbon, type Pt }
