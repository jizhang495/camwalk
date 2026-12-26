import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { side, soldiers, type Item } from './catharineParts'
import { door, onEdge, opening, room, type Site } from './gwydirParts'
import { coat, dim, sheet, type Coat, type Point } from './homeFinish'
import { archedDoor, at, brickSash, P, slates, soffit } from './rossParts'
import { crestTiles, navy, plastic, red, sillStone, white } from './schoolCourtParts'

// Parts shared by the two courts of council homes between Catharine Street, Thoday Street
// and Ross Street: canted bays under slate hoods, sashes, doors and plain windows.

/** Bill Briggs Court: buff brick, blue-black slates, white sashes and navy doors. */
export const buffBrick = coat('gault:#b09a72'),
  arches = coat('gault:#97815d'),
  blueBrick = coat('brick:#4a4648'),
  blueSlate = coat('slate:#484e5a'),
  doorBlue = '#1f3566'
const lead = '#8d9399'

export const sashOf = (mid: number, w: number, low: number, top: number, rise = 0.09): Item =>
  brickSash(mid, w, low, top, { brick: arches, rise })
export const doorOf = (mid: number, top = 2.12, paint = doorBlue, deep = 0.12): Item =>
  archedDoor(mid, 0.96, top, paint, { brick: arches, deep })

/** Plain white window for walls away from the street. */
export const casement = (from: number, to: number, low: number, top: number): Item => ({
  from,
  to,
  low,
  top,
  deep: 0.09,
  paint: (k) => {
    const [z, f, x, y] = [-0.09, 0.06, (from + to) / 2, (low + top) / 2]
    sheet(k, from + 0.02, to - 0.02, low + 0.02, top - 0.02, z + 0.008, room(from * 3 + low))
    for (const e of [from + f / 2, to - f / 2]) k.box(e, y, z + 0.035, f, top - low, 0.07, white)
    for (const h of [low + f / 2, top - f / 2]) k.box(x, h, z + 0.035, to - from - 2 * f, f, 0.07, white)
    if (to - from > 0.8) k.box(x, y, z + 0.034, 0.07, top - low - 2 * f, 0.068, white)
    sillStone(k, from - 0.07, to + 0.07, low)
    if (top < 3) soldiers(k, from - 0.04, to + 0.04, top, red)
  },
})
/** Navy door with two tall lights in a deep opening on the street. */
export const streetDoor = (mid: number, w = 0.95, top = 2.1): Item => ({
  from: mid - w / 2,
  to: mid + w / 2,
  top,
  deep: 0.42,
  paint: (k, o) => {
    const z = -o.deep,
      f = 0.06,
      wide = o.w - 2 * f,
      h = o.top - o.low
    for (const t of [-1, 1]) k.box(o.x + t * (o.w / 2 - f / 2), o.low + h / 2, z + 0.05, f, h, 0.09, '#3a2c28')
    k.box(o.x, o.top - f / 2, z + 0.05, wide, f, 0.09, '#3a2c28')
    k.box(o.x, o.low + (h - f) / 2, z + 0.03, wide, h - f, 0.05, navy)
    for (const t of [-1, 1]) {
      const c = o.x + (t * wide) / 4,
        half = wide / 4 - 0.055
      for (const [a, b, tint] of [
        [o.low + 0.92, o.top - 0.16, 'glass:#a5b0a8'],
        [o.low + 0.16, o.low + 0.76, dim(navy, 1.14)],
      ] as const) {
        sheet(k, c - half, c + half, a, b, z + 0.057, dim(navy, 0.6))
        sheet(k, c - half + 0.015, c + half - 0.015, a + 0.015, b - 0.015, z + 0.06, tint)
      }
    }
    k.box(o.x, o.low + 0.84, z + 0.06, 0.26, 0.05, 0.015, '#d8d9d4')
    k.box(o.x - wide / 2 + 0.09, o.low + 1, z + 0.075, 0.1, 0.03, 0.05, '#c9cccb')
    k.box(o.x, o.low - 0.02, z / 2 + 0.04, o.w, 0.06, o.deep + 0.08, '#b9b1a0')
    soldiers(k, mid - w / 2 - 0.04, mid + w / 2 + 0.04, o.top, red)
  },
})
/** Boarded door of a store in a white frame. */
export const storeDoor = (mid: number, top = 1.98): Item => ({
  from: mid - 0.48,
  to: mid + 0.48,
  top,
  deep: 0.07,
  paint: (k, o) => {
    door(k, o, { paint: doorBlue, frame: '#e9ebea', kind: 'boards', step: false })
    k.box(o.x + 0.27, o.low + 1.02, -o.deep + 0.08, 0.02, 0.17, 0.03, '#d5d8d8')
    k.box(o.x + 0.36, o.low + 0.8, -o.deep + 0.06, 0.06, 0.07, 0.04, '#6d6a62')
  },
})

type Bay = { half: number; face: number; out: number }
type Hood = {
  low: number
  top: number
  paint: Coat
  /** Clay tiles on the hips in place of lead. */
  tiles?: boolean
  gutter?: string
}
/** Canted bay against a wall along u. `fit` gives the window of each side, whose width it gets. */
export function cantedBay(
  k: Kit,
  s: Site,
  mid: number,
  { half, face, out }: Bay,
  brick: Coat,
  fit: (w: number, part: 'left' | 'front' | 'right') => Item[],
  { low, top, paint, tiles, gutter = '#26282b' }: Hood
) {
  const ring: Vec2[] = [
    [mid - half, 0],
    [mid - face, -out],
    [mid + face, -out],
    [mid + half, 0],
  ]
  const parts = ['left', 'front', 'right'] as const
  parts.forEach((part, i) => {
    const [a, b] = [ring[i], ring[i + 1]],
      w = Math.hypot(b[0] - a[0], b[1] - a[1])
    side(k, s, P(a), P(b), { tops: low, bands: [[99, brick]], items: fit(w, part) })
  })
  // The hood hangs a hand's breadth over the brick.
  const over = 0.15
  const rim: Vec2[] = [
    [mid - half - over, 0],
    [mid - face - over * 0.5, -out - over],
    [mid + face + over * 0.5, -out - over],
    [mid + half + over, 0],
  ]
  const e = rim.map((p) => at(p, low)),
    [l, r]: Point[] = [at([mid - face * 0.72, 0.01], top), at([mid + face * 0.72, 0.01], top)]
  slates(k, s, paint, low, e[1], e[2], r, l)
  for (const three of [
    [e[0], e[1], l],
    [e[2], e[3], r],
  ])
    slates(k, s, paint, low, three[0], three[1], three[2], three[2])
  soffit(k, '#383432', ...rim.map((p) => at(p, low - 0.02)))
  for (let i = 0; i < 3; i++)
    onEdge(k, P(rim[i]), P(rim[i + 1]), (w) => k.box(w / 2, low - 0.01, 0.02, w + 0.05, 0.09, 0.09, gutter))
  for (const [a, b] of [
    [e[1], l],
    [e[2], r],
  ])
    if (tiles) crestTiles(k, a, b)
    else k.rod(a[0], a[1] + 0.015, a[2], b[0], b[1] + 0.015, b[2], 0.05, lead, 6)
  // Lead over the top and in steps down both sides.
  k.box(mid, top + 0.02, 0.018, 1.5 * face, 0.1, 0.035, lead)
  for (const [a, b] of [
    [e[0], l],
    [e[3], r],
  ])
    for (let i = 0; i < 6; i++) {
      const t = (i + 0.5) / 6
      k.box(a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t + 0.07, 0.012, 0.13, 0.12, 0.024, lead)
    }
}
/** Bay with a sash in each side between brick piers. */
export const sashBay = (k: Kit, s: Site, mid: number, bay: Bay, top = 2.98) =>
  cantedBay(
    k,
    s,
    mid,
    bay,
    buffBrick,
    (w, part) => [
      brickSash(w / 2, part === 'front' ? 0.92 : Math.min(0.46, w - 0.3), 0.62, 2.2, {
        brick: arches,
        rise: 0.02,
      }),
    ],
    { low: 2.36, top, paint: blueSlate }
  )
/** Bay of School Court, with white frames from corner to corner. */
export function whiteBay(k: Kit, s: Site, mid: number, bay: Bay, brick: Coat, paint: Coat) {
  cantedBay(
    k,
    s,
    mid,
    bay,
    brick,
    (w, part) => [
      {
        from: part === 'left' ? 0.12 : 0.01,
        to: part === 'right' ? w - 0.12 : w - 0.01,
        low: 0.62,
        top: 2.24,
        deep: 0.05,
        paint: (k, o) => {
          const [l, r] = [o.x - o.w / 2, o.x + o.w / 2]
          plastic(
            k,
            l,
            r,
            o.low,
            o.top,
            -0.05,
            part === 'front'
              ? [{ wide: 0.02 }, { wide: 1, over: 0.66, glass: 'glass:#a6b1a8' }]
              : [{ wide: 1, glass: 'glass:#a6b1a8' }]
          )
          sillStone(k, l - 0.02, r + 0.02, o.low, 0.05)
        },
      },
    ],
    { low: 2.42, top: 3.3, paint, tiles: true }
  )
  for (const t of [-1, 1])
    k.box(mid + t * (bay.face - 0.02), 1.43, bay.out - 0.035, 0.13, 1.62, 0.13, white, 0, t * 0.44)
}
/** Small lamp or box on a wall. */
export const fitting = (k: Kit, x: number, y: number, w: number, h: number, tint: string) =>
  k.box(x, y, 0.04, w, h, 0.08, tint)
/** A door on a wall without an opening. */
export const wallDoor = (k: Kit, x: number, low: number, paint = doorBlue) =>
  door(k, opening(x, 0.96, low, low + 2.08, -0.004), { paint, frame: '#e9ebea', kind: 'panels', step: false })
