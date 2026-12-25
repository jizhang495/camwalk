import type { Vec2 } from '../../geo'
import { terrain, type Kit } from '../kit'
import { onEdge, opening, pipe, verge, wall, type Site } from './gwydirParts'
import { coat, dim, panel, shaded, sheet, type Coat } from './homeFinish'
import { glazing, windowed } from './stMartinParts'
import type { Item } from './sturtonYardParts'

// Brick, roofs, windows and doors of the two supported homes behind St Martin's
// on Suez Road, no. 128 and the eight flats of no. 130. The case study named in
// stMartinParts.ts dates the home at no. 128 to about 1986. No photograph of
// either was found, so everything here except the outlines and the heights is an
// estimate for housing of that time: buff brick with upright heads, brown
// concrete tiles, white boards and casements.
export const buff = coat('gault:#b4966e'),
  head = coat('gault:#9c7a56'),
  tiles = coat('concrete:#5b4a3b'),
  tileTint = '#594a3c'
export const trim = '#e4e2da',
  gutter = '#dcdad2',
  frosted = 'glass:#a7b5b6',
  stone = '#b9b1a0'

/** Doors have no `low`: they stand on the ground outside. All places are metres from P, seen from outside. */
export function side(
  k: Kit,
  s: Site,
  p: Vec2,
  q: Vec2,
  {
    tops,
    items = [],
    phase = 0,
    paint = buff,
  }: { tops: number | Vec2[]; items?: Item[]; phase?: number; paint?: Coat },
  fittings?: (w: number) => void
) {
  const long = Math.hypot(q[0] - p[0], q[1] - p[1]),
    [dx, dz] = [(q[0] - p[0]) / long, (q[1] - p[1]) / long]
  const ops = items.map((o) => {
    const at = (o.from + o.to) / 2
    const low = o.low ?? s.grade(p[0] + dx * at - dz * 0.35, p[1] + dz * at + dx * 0.35) + 0.03
    return opening(at, o.to - o.from, low, o.top, o.deep ?? 0.09)
  })
  wall(k, s, p, q, { tops, bands: [[99, paint]], ops, phase }, (w) => {
    ops.forEach((o, i) => {
      items[i].paint(k, o, paint)
      soldiers(k, o.x - o.w / 2 - 0.05, o.x + o.w / 2 + 0.05, o.top)
    })
    fittings?.(w)
  })
}
/** Bricks on end over an opening. */
function soldiers(k: Kit, from: number, to: number, y: number) {
  panel(k, from, to, y, y + 0.215, 0.004, head)
  const n = Math.round((to - from) / 0.075)
  for (let i = 0; i <= n; i++) {
    const x = from + ((to - from) * i) / n
    sheet(k, x - 0.005, x + 0.005, y, y + 0.215, 0.008, '#b9ab93')
  }
}

/** White casements. The outer lights open, and `obscure` is for bathrooms. */
export const casement = (from: number, to: number, low: number, top: number, obscure = false): Item => {
  const n = Math.max(1, Math.round((to - from) / 0.62))
  return windowed(
    from,
    to,
    low,
    top,
    Array.from({ length: n }, (_, i) => ({
      wide: 1,
      glass: obscure ? frosted : undefined,
      bars: n === 1 || i === n - 1 ? [0.7] : [],
      hinged: n === 1 || i === 0 || i === n - 1 ? '#eef0ee' : undefined,
    })),
    { sill: stone }
  )
}
/** Pair of glazed doors to the garden, over a slab. */
export const frenchDoors = (from: number, to: number, top: number): Item => ({
  from,
  to,
  top,
  deep: 0.09,
  paint: (k, o) => {
    glazing(
      k,
      o,
      [
        { wide: 1, bars: [0.09], hinged: '#eef0ee' },
        { wide: 1, bars: [0.09], hinged: '#eef0ee' },
      ],
      { f: 0.06 }
    )
    for (const t of [-1, 1]) k.box(o.x + t * 0.05, o.low + 1.02, -0.01, 0.025, 0.2, 0.05, '#aeb2b3')
    k.box(o.x, o.low - 0.02, 0.3, o.w + 0.5, 0.06, 0.7, 'flags:#b5b1a6')
  },
})
/** Door with a tall light in it and a fixed light on its left. */
export const entrance = (from: number, to: number, top: number, tint: string, beside = 0.45): Item => ({
  from,
  to,
  top,
  deep: 0.1,
  paint: (k, o) => {
    const z = -o.deep,
      f = 0.06,
      h = o.top - o.low,
      l = o.x - o.w / 2,
      a = l + beside,
      b = l + o.w - f,
      mid = (a + b) / 2
    for (const x of [l + f / 2, a - f / 2, l + o.w - f / 2])
      k.box(x, o.low + h / 2, z + 0.05, f, h, 0.09, '#eef0ee')
    k.box(o.x, o.top - f / 2, z + 0.05, o.w - 2 * f, f, 0.09, '#eef0ee')
    sheet(k, l + f, a - f, o.low + 0.04, o.top - f, z + 0.02, 'glass:#47555c')
    k.box((l + a) / 2, o.low + 0.5, z + 0.04, a - l - 2 * f, 0.06, 0.05, '#eef0ee')
    k.box(mid, o.low + (h - f) / 2, z + 0.03, b - a - 0.015, h - f - 0.02, 0.05, tint)
    sheet(k, mid - 0.16, mid + 0.16, o.low + 0.95, o.top - 0.3, z + 0.058, 'glass:#516068')
    for (const x of [mid - 0.17, mid + 0.17])
      k.box(x, (o.low + 0.95 + o.top - 0.3) / 2, z + 0.06, 0.025, o.top - o.low - 1.25, 0.02, dim(tint, 0.75))
    k.box(b - 0.1, o.low + 1.02, z + 0.085, 0.03, 0.22, 0.05, '#b9bdbe')
    k.box(mid, o.low + 0.13, z + 0.058, b - a - 0.12, 0.18, 0.012, '#a9adad')
    k.box(o.x, o.low - 0.02, 0.06, o.w + 0.1, 0.06, 0.32, 'flags:#b5b1a6')
  },
})
/** Plain door of a store or a plant room. */
export const flushDoor = (from: number, to: number, top: number, tint: string, leaves = 1): Item => ({
  from,
  to,
  top,
  deep: 0.08,
  paint: (k, o) => {
    const h = o.top - o.low
    for (const t of [-1, 1]) k.box(o.x + t * (o.w / 2 - 0.03), o.low + h / 2, -0.03, 0.06, h, 0.07, trim)
    k.box(o.x, o.top - 0.03, -0.03, o.w - 0.12, 0.06, 0.07, trim)
    const wide = (o.w - 0.12) / leaves
    for (let i = 0; i < leaves; i++) {
      const x = o.x - o.w / 2 + 0.06 + (i + 0.5) * wide
      k.box(x, o.low + (h - 0.06) / 2, -0.05, wide - 0.014, h - 0.08, 0.04, tint)
      k.box(x + (i ? -1 : 1) * (wide / 2 - 0.1), o.low + 1.02, -0.015, 0.03, 0.16, 0.04, '#b9bdbe')
    }
  },
})

/** Flat hood on two brackets over a door. */
export function hood(k: Kit, from: number, to: number, y: number, out = 0.95) {
  const mid = (from + to) / 2
  k.box(mid, y, out / 2, to - from, 0.16, out, trim)
  k.box(mid, y + 0.095, out / 2, to - from + 0.05, 0.035, out + 0.04, '#83888a')
  for (const x of [from + 0.12, to - 0.12]) {
    k.box(x, y - 0.45, 0.04, 0.06, 0.75, 0.07, trim)
    k.rod(x, y - 0.75, 0.06, x, y - 0.1, out - 0.2, 0.032, trim, 4)
  }
}
export function wallLamp(k: Kit, x: number, y: number) {
  k.box(x, y, 0.045, 0.24, 0.17, 0.09, '#d9d8d2')
  k.box(x, y - 0.02, 0.092, 0.2, 0.1, 0.02, '#f2efe0')
}
/** White rainwater pipe with its collars and the bend under the boards. */
export function drop(k: Kit, x: number, low: number, top: number) {
  pipe(k, x, low, top, 0.07, gutter, 0.036)
  for (let y = low + 0.4; y < top; y += 1.5) k.box(x, y, 0.05, 0.11, 0.05, 0.1, dim(gutter, 0.92))
  k.rod(x, top, 0.07, x, top + 0.14, 0.34, 0.036, gutter, 6)
}
export const boards = (k: Kit, p: Vec2, q: Vec2, line: (w: number) => Vec2[], over = 0.1) =>
  onEdge(k, p, q, (w) => verge(k, line(w), over, trim, 0.2, 0.05))
export const dimBuff = shaded(buff, 0.9)

/** Level paving round the homes, given by points of the map. */
export function paveMap(k: Kit, s: Site, points: Vec2[], tint: string, y = 0.012) {
  const ring = points.map((p) => s.local(p))
  const area = ring.reduce((sum, [x, z], i) => {
    const [a, b] = ring[(i + 1) % ring.length]
    return sum + x * b - a * z
  }, 0)
  terrain(k, () => k.convexGround(area > 0 ? ring.reverse() : ring, y, tint))
}
