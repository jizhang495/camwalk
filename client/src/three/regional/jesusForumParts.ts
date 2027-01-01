import { panel, sheet, type Point } from '../blocks/botolphMasonry'
import type { Kit } from '../kit'
import { stockBricks } from './stockBricks'
import { brickwork, type Hole } from './wesleyRanges'

// Brickwork and dark metal joinery shared by the Forum of Jesus College and the
// squash courts beside it. Tints are matched by eye to the photographs of 2020.
export const forumBrick = 'stock:#e6d9c3',
  redBrick = 'stock:#eca184',
  paleBrick = 'stock:#fff3da',
  darkBrick = 'stock:#8f867e',
  mended = 'stock:#fff0d6',
  steel = 'metal:#26282a',
  membrane = '#4a4d50',
  pane = 'glass:#4b5450'
export const both = [-1, 1]

/** Single bricks of other colours over a wall of stock brick, on the same joints. */
export function oddBricks(
  k: Kit,
  [l, r]: [number, number],
  low: number,
  top: (x: number) => number,
  holes: Hole[],
  share: { red: number; pale: number; dark: number }
) {
  let seed = Math.round((r - l) * 977) + 31
  const next = () => (seed = (seed * 16807) % 2147483647) / 2147483647
  const high = Math.max(...[l, (l + r) / 2, r].map((x) => top(x))) + 1.5
  for (let i = Math.floor(l / 2); i * 2 < r; i++)
    for (let j = Math.floor(low / 2); j * 2 < high; j++)
      for (const [u, v, wide, tall] of stockBricks) {
        const pick = next()
        if (pick > share.red + share.pale + share.dark) continue
        const x = i * 2 + u / 1000,
          y = j * 2 + v / 1000,
          a = wide / 2000,
          b = tall / 2000
        if (x - a < l + 0.02 || x + a > r - 0.02 || y - b < low || y + b > top(x) - 0.12) continue
        if (holes.some((h) => x + a > h.l - 0.02 && x - a < h.r + 0.02 && y + b > h.low && y - b < h.high))
          continue
        const tint = pick < share.red ? redBrick : pick < share.red + share.pale ? paleBrick : darkBrick
        panel(k, x, y, 0.004, 2 * a, 2 * b, tint)
      }
}

/** Brick sides, head and foot of an opening. */
export function reveals(k: Kit, { l, r, low, high }: Hole, deep: number, tint: string) {
  const side = (x: number, inward: number) => {
    const p: Point[] = [
      [x, low, 0],
      [x, low, -deep],
      [x, high, -deep],
      [x, high, 0],
    ]
    const uv = (q: Point): [number, number] => [q[2], q[1]]
    const order = inward > 0 ? [0, 1, 2, 3] : [1, 0, 3, 2]
    const [a, b, c, d] = order.map((i) => p[i])
    const shade = (q: Point) => (q[2] < 0 ? 0.55 : 0.95)
    k.tri(a, b, c, tint, [uv(a), uv(b), uv(c)], [shade(a), shade(b), shade(c)])
    k.tri(a, c, d, tint, [uv(a), uv(c), uv(d)], [shade(a), shade(c), shade(d)])
  }
  side(l, 1)
  side(r, -1)
  sheet(k, [r, high, 0], [l, high, 0], [l, high, -deep], [r, high, -deep], '#6d6050', 0.8, 0.45)
  sheet(k, [l, low, 0], [r, low, 0], [r, low, -deep], [l, low, -deep], '#8a7a66', 1, 0.6)
}

/** Tall dark window: two lights over one large pane. The top lights open outwards. */
export function tallWindow(k: Kit, { l, r, low, high }: Hole, open = false) {
  const x = (l + r) / 2,
    w = r - l,
    y = (low + high) / 2,
    h = high - low,
    z = -0.17,
    bar = high - 0.33 * h
  const clear = 'plateGlass:#a2b3bd'
  panel(k, x, (low + bar) / 2, z, w, bar - low, clear)
  if (!open) panel(k, x, (bar + high) / 2, z, w, high - bar, clear)
  for (const s of both) k.box(x + s * (w / 2 - 0.035), y, z + 0.04, 0.07, h, 0.1, steel)
  k.box(x, high - 0.035, z + 0.04, w, 0.07, 0.1, steel)
  k.box(x, low + 0.04, z + 0.04, w, 0.08, 0.1, steel)
  k.box(x, bar, z + 0.045, w, 0.14, 0.11, steel)
  k.box(x, (bar + high) / 2, z + 0.04, 0.09, high - bar, 0.1, steel)
  k.box(x, low, -0.06, w + 0.04, 0.04, 0.22, steel)
  if (open)
    for (const s of both) {
      // Hung from the head, a hand open at the foot.
      const wide = w / 2 - 0.12,
        tall = high - bar - 0.16
      k.at(x + (s * w) / 4, high - 0.08, z + 0.09, 0, () => {
        const lean = 0.3
        const mid = (d: number): [number, number] => [-d * Math.cos(lean), d * Math.sin(lean)]
        const [my, mz] = mid(tall / 2)
        // A single sheet in its tilted frame leaves the aperture open below.
        const a = (wide - 0.08) / 2
        const point = (u: number, d: number): Point => [u, ...mid(d)]
        sheet(k, point(-a, tall), point(a, tall), point(a, 0), point(-a, 0), clear)
        for (const d of [0.03, tall - 0.03]) {
          const [py, pz] = mid(d)
          k.box(0, py, pz, wide, 0.06, 0.035, steel, -lean)
        }
        for (const t of both) k.box((t * (wide - 0.05)) / 2, my, mz, 0.05, tall, 0.035, steel, -lean)
      })
    }
}

/** Grey plastic pipe with a white cap, cut off below the eaves. */
export function standPipe(k: Kit, x: number, low: number, top: number) {
  k.cyl(x, (low + top) / 2, 0.11, 0.055, 0.055, top - low, '#85898b', 8)
  k.cyl(x, top, 0.11, 0.072, 0.072, 0.14, '#d9d8d2', 8)
  k.box(x, low + 0.5, 0.05, 0.05, 0.05, 0.1, '#85898b')
}
/** Square black rainwater pipe with brackets. */
export function blackPipe(k: Kit, x: number, low: number, top: number, out = 0.08) {
  k.box(x, (low + top) / 2, out, 0.085, top - low, 0.085, steel)
  for (let y = low + 0.9; y < top - 0.3; y += 1.3) k.box(x, y, out - 0.03, 0.14, 0.05, 0.1, steel)
}
/** Dark cylinder lamp on a small plate. */
export function wallLamp(k: Kit, x: number, y: number) {
  k.box(x, y, 0.03, 0.1, 0.16, 0.06, '#54504a')
  k.cyl(x, y + 0.02, 0.15, 0.06, 0.13, 0.24, '#5d5850', 10)
}

export { brickwork, panel, sheet, type Hole, type Point }
