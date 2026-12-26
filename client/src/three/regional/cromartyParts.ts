import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { course, plane, soldiers, type Item } from './catharineParts'
import { onEdge, type Opening, type Site } from './gwydirParts'
import { coat, dim, sheet } from './homeFinish'
import { at } from './rossParts'
import { crestTiles, plastic } from './schoolCourtParts'

// Brick, windows and porches of Cromarty Place, built by the Granta Housing Society in
// 1992. The street side is on Keith Edkins's picture of 2 June 2008, with green frames,
// https://www.geograph.org.uk/photo/827892, and on John Sutton's of 18 February 2021,
// with white ones, https://www.geograph.org.uk/photo/6757214. The model shows 2021.
export const brown = coat('gault:#ab987c'),
  red = coat('brick:#a4705c'),
  tiles = coat('slate:#5d5f63'),
  pale = coat('gault:#bba88a')
export const black = '#1f2022'

/** White window of two or three lights with top lights, under bricks on end. */
export const light = (mid: number, w: number, low: number, top: number, turn = false): Item => ({
  from: mid - w / 2,
  to: mid + w / 2,
  low,
  top,
  deep: 0.08,
  paint: (k) => {
    const [l, r] = [mid - w / 2, mid + w / 2]
    const parts = w < 1 ? [{ wide: 1, over: 0.7 }] : [{ wide: 1.35 }, { wide: 1, over: 0.68 }]
    plastic(k, l, r, low, top, -0.08, turn ? parts.reverse() : parts)
    k.box(mid, low - 0.035, 0.02, w + 0.08, 0.07, 0.2, '#4d5054')
    soldiers(k, l - 0.03, r + 0.03, top, pale, { joint: '#8c7f69' })
  },
})
/** Door with two tall lights. */
export const flatDoor = (mid: number, paint: string): Item => ({
  from: mid - 0.48,
  to: mid + 0.48,
  top: 2.12,
  deep: 0.1,
  paint: (k, o: Opening) => {
    const z = -o.deep,
      h = o.top - o.low,
      white = '#eceeee'
    for (const t of [-1, 1]) k.box(mid + t * 0.445, o.low + h / 2, z + 0.045, 0.07, h, 0.09, white)
    k.box(mid, o.top - 0.035, z + 0.045, 0.82, 0.07, 0.09, white)
    k.box(mid, o.low + (h - 0.07) / 2, z + 0.02, 0.82, h - 0.07, 0.05, paint)
    for (const t of [-1, 1]) {
      sheet(
        k,
        mid + t * 0.18 - 0.1,
        mid + t * 0.18 + 0.1,
        o.low + 0.95,
        o.top - 0.22,
        z + 0.047,
        dim(paint, 0.6)
      )
      sheet(
        k,
        mid + t * 0.18 - 0.085,
        mid + t * 0.18 + 0.085,
        o.low + 0.965,
        o.top - 0.235,
        z + 0.05,
        'glass:#5c6a70'
      )
    }
    k.box(mid, o.low + 0.8, z + 0.05, 0.26, 0.05, 0.014, '#cfd1cc')
    k.box(mid, o.low - 0.03, 0, 1, 0.07, 0.3, '#a29b8f')
  },
})

/** Red courses below the sills, at the heads of the lower windows and in a toothed band under the gutter. */
export function redCourses(
  k: Kit,
  w: number,
  openings: Vec2[],
  heads: Vec2[],
  eaves: number,
  doors: Vec2[] = []
) {
  const run = (y0: number, y1: number, gaps: Vec2[], out = 0.004) => {
    let from = 0
    for (const [a, b] of [...gaps.slice().sort((p, q) => p[0] - q[0]), [w, w] as Vec2]) {
      if (a - from > 0.06) course(k, from, a, y0, y1, red, out)
      from = Math.max(from, b)
    }
  }
  run(3.24, 3.38, [])
  run(0.48, 0.62, doors)
  run(2.18, 2.38, openings)
  run(eaves - 0.42, eaves - 0.26, heads)
  // Every other header of the upper band stands out.
  for (let x = 0.16; x < w - 0.1; x += 0.23)
    if (!heads.some(([a, b]) => x > a - 0.09 && x < b + 0.09))
      k.box(x, eaves - 0.3, 0.018, 0.105, 0.065, 0.036, '#8f7a58')
}

/** Small slate gable on two black brackets over a door. */
export function porch(k: Kit, s: Site, mid: number, wall: number) {
  const half = 0.92,
    out = 1.05,
    low = 2.42,
    top = 3.12
  const c = (u: number, d: number, y: number) => at([mid + u, wall - d], y)
  for (const t of [-1, 1]) {
    plane(k, s, tiles, low, c(t * half, -0.02, low), c(t * half, out, low), c(0, out, top), c(0, -0.02, top))
    // Boards under the slates.
    k.at(mid, 0, -wall, 0, () =>
      k.box(
        (t * half) / 2,
        (low + top) / 2 - 0.05,
        out / 2,
        Math.hypot(half, top - low),
        0.05,
        out - 0.02,
        '#2a2b2d',
        0,
        0,
        -t * Math.atan2(top - low, half)
      )
    )
  }
  crestTiles(k, c(0, 0.02, top), c(0, out + 0.02, top))
  k.at(mid, 0, -wall, 0, () => {
    for (const t of [-1, 1]) {
      const x = t * (half - 0.2)
      k.box(x, 2.0, 0.05, 0.1, 0.95, 0.1, black)
      k.box(x, low - 0.03, out / 2, 0.09, 0.1, out - 0.06, black)
      k.rod(x, 1.6, 0.06, x, low - 0.06, out - 0.16, 0.05, black, 4)
      k.box(
        (t * half) / 2,
        (low + top) / 2 - 0.04,
        out + 0.005,
        Math.hypot(half, top - low),
        0.13,
        0.04,
        black,
        0,
        0,
        -t * Math.atan2(top - low, half)
      )
    }
    k.box(0, low + 0.02, out - 0.03, 2 * half - 0.3, 0.09, 0.07, black)
  })
}
/** Paint on the wall between two points given as u and v. */
export const onWall = (k: Kit, p: Vec2, q: Vec2, paint: (w: number) => void) =>
  onEdge(k, [p[0], -p[1]], [q[0], -q[1]], paint)
