import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { onEdge } from './gwydirParts'
import { course, soldiers, type Item } from './catharineParts'
import { coat, dim, panel, shaded, sheet, type Coat, type Point } from './homeFinish'

// Brick, slates, windows and doors of School Court, the sheltered flats between
// Catharine Street and Thoday Street. Both ranges share them.
// Seen on: https://www.geograph.org.uk/photo/8058106 (27 May 2025, the canted
// corner of the Catharine Street range), the page of Capturing Cambridge on
// 8 Catharine Street (added by September 2021, the front as far as the archway),
// https://capturingcambridge.org/romsey/catharine-street/8-catharine-street/
// and the picture of Cambridge City Council (camera date 8 April 2008, doors and
// the low roofs of the court),
// https://www.cambridge.gov.uk/school-court-sheltered-housing-scheme
export const buff = coat('gault:#d6b78c'),
  red = coat('brick:#a35843'),
  slates = coat('slate:#50545d')
export const crest = '#a4563f',
  white = '#eceeee',
  black = '#222427',
  navy = '#22386a',
  stone = '#b3ab9b'
export const wallBands: [number, Coat][] = [[99, buff]]

/** Height of the eaves board of the two storeys, over the brick courses below it. */
export const eaves = 5.05,
  gutterLine = 4.87

export type Pane = {
  /** Share of the width. */
  wide: number
  /** Share of the height above which a top light opens. */
  over?: number
  glass?: string
}
const curtains = ['glass:#8d958e', 'glass:#7b8787', 'glass:#98a09a', 'glass:#6d7a7e']
/** White plastic frame with its lights. */
export function plastic(k: Kit, l: number, r: number, low: number, top: number, z: number, panes: Pane[]) {
  const f = 0.06,
    y = (low + top) / 2,
    all = panes.reduce((n, p) => n + p.wide, 0)
  for (const x of [l + f / 2, r - f / 2]) k.box(x, y, z + 0.035, f, top - low, 0.07, white)
  for (const h of [low + f / 2, top - f / 2]) k.box((l + r) / 2, h, z + 0.035, r - l - 2 * f, f, 0.07, white)
  let from = l + f
  panes.forEach((p, i) => {
    const to = from + ((r - l - 2 * f) * p.wide) / all,
      glass = p.glass ?? curtains[Math.abs(Math.round(l * 3.7 + low * 5 + i)) % 4]
    sheet(k, from, to, low + f, top - f, z + 0.01, glass)
    if (i) k.box(from, y, z + 0.034, 0.05, top - low - 2 * f, 0.068, white)
    const leaf = (a: number, b: number) => {
      // Rim of an opening light.
      const [x0, x1, e] = [from + 0.02, to - 0.02, 0.042]
      for (const x of [x0 + e / 2, x1 - e / 2]) k.box(x, (a + b) / 2, z + 0.052, e, b - a, 0.05, white)
      for (const h of [a + e / 2, b - e / 2])
        k.box((x0 + x1) / 2, h, z + 0.052, x1 - x0 - 2 * e, e, 0.05, white)
      sheet(k, x0 + e, x1 - e, a + e, b - e, z + 0.03, glass)
    }
    if (p.over) {
      const h = low + (top - low) * p.over
      k.box((from + to) / 2, h, z + 0.034, to - from, 0.05, 0.068, white)
      sheet(k, from, to, h, top - f, z + 0.012, glass)
      const [x0, x1, e, a, b] = [from + 0.02, to - 0.02, 0.042, h + 0.01, top - f + 0.02]
      for (const x of [x0 + e / 2, x1 - e / 2]) k.box(x, (a + b) / 2, z + 0.055, e, b - a, 0.05, white)
      for (const g of [a + e / 2, b - e / 2])
        k.box((x0 + x1) / 2, g, z + 0.055, x1 - x0 - 2 * e, e, 0.05, white)
    } else if (i) leaf(low + f - 0.02, top - f + 0.02)
    from = to
  })
}
export const sillStone = (k: Kit, from: number, to: number, low: number, deep = 0.09) =>
  k.box((from + to) / 2, low - 0.065, 0.045 - deep / 2, to - from, 0.13, deep + 0.09, stone)

/** Window over a stone sill, with bricks on end above it where it is on the ground floor. */
export const window = (
  from: number,
  to: number,
  low: number,
  top: number,
  panes: Pane[] = [{ wide: 1 }, { wide: 1.1, over: 0.66 }]
): Item => ({
  from,
  to,
  low,
  top,
  deep: 0.09,
  paint: (k) => {
    plastic(k, from, to, low, top, -0.09, panes)
    sillStone(k, from - 0.07, to + 0.07, low)
    if (top < 3) soldiers(k, from - 0.04, to + 0.04, top, red)
  },
})
/** Blue door with two tall lights, set back beside a pier. */
export const blueDoor = (from: number, to: number, top = 2.1): Item => ({
  from,
  to,
  top,
  deep: 0.55,
  paint: (k, o) => {
    const z = -o.deep,
      f = 0.07,
      h = o.top - o.low,
      frame = '#3a2c28'
    for (const t of [-1, 1]) k.box(o.x + t * (o.w / 2 - f / 2), o.low + h / 2, z + 0.05, f, h, 0.09, frame)
    k.box(o.x, o.top - f / 2, z + 0.05, o.w - 2 * f, f, 0.09, frame)
    k.box(o.x, o.low + (h - f) / 2, z + 0.03, o.w - 2 * f, h - f, 0.05, navy)
    const wide = o.w - 2 * f
    for (const t of [-1, 1]) {
      const c = o.x + (t * wide) / 4
      for (const [a, b, tint] of [
        [o.low + 0.95, o.top - 0.24, 'glass:#8b9793'],
        [o.low + 0.2, o.low + 0.78, dim(navy, 1.12)],
      ] as const) {
        sheet(k, c - wide / 4 + 0.075, c + wide / 4 - 0.055, a, b, z + 0.057, dim(navy, 0.6))
        sheet(k, c - wide / 4 + 0.09, c + wide / 4 - 0.07, a + 0.015, b - 0.015, z + 0.06, tint)
      }
    }
    k.box(o.x, o.low + 0.86, z + 0.06, 0.26, 0.055, 0.015, '#d8d9d4')
    k.box(o.x + wide / 2 - 0.09, o.low + 1, z + 0.075, 0.1, 0.03, 0.05, '#c9cccb')
    k.box(o.x, o.low - 0.02, z / 2 + 0.05, o.w, 0.06, o.deep + 0.1, '#cfc6b0')
    soldiers(k, o.x - o.w / 2 - 0.1, o.x + o.w / 2 + 0.1, o.top, red)
    // White meter box on the pier.
    k.box(o.x + o.w / 2 + 0.28, o.low + 0.95, 0.09, 0.32, 0.55, 0.17, '#dfe0dc')
  },
})

/**
 * Two red courses with a buff one between, clear of the bricks on end. They run
 * on behind the bricks of an archway in the middle of `arch`.
 */
export function redCourses(k: Kit, w: number, gaps: Vec2[] = [], arch?: number) {
  const rows: [number, number][] = [
    [2.25, 1],
    [2.4, 0.55],
  ]
  for (const [y, half] of rows) {
    const all = arch === undefined ? gaps : [...gaps, [arch - half, arch + half] as Vec2]
    const stops = [0, ...all.sort((a, b) => a[0] - b[0]).flat(), w]
    for (let i = 0; i < stops.length; i += 2)
      if (stops[i + 1] - stops[i] > 0.05) panel(k, stops[i], stops[i + 1], y, y + 0.07, 0.004, red)
  }
}
/** Red course and red and buff headers in turn, under the white board and the gutter. */
export function cornice(k: Kit, w: number) {
  course(k, 0, w, 4.58, 4.69, red, 0.03)
  course(k, 0, w, 4.69, 4.775, shaded(red, 0.85), 0.045)
  const n = Math.round(w / 0.32)
  for (let i = 0; i < n; i++) {
    const x = ((i + 0.25) * w) / n
    k.box(x + 0.08, 4.735, 0.035, 0.17, 0.066, 0.05, '#cbb283')
  }
}
/** White board and gutter along the edge of a roof at the height of the gutter. */
export function eavesLine(k: Kit, p: Vec2, q: Vec2, y = gutterLine, out = 0.24) {
  onEdge(k, p, q, (w) => {
    k.box(w / 2, y - 0.03, out / 2 - 0.02, w, 0.16, out - 0.04, white)
    k.box(w / 2, y + 0.02, out + 0.015, w, 0.1, 0.11, black)
  })
}

/** Buff stack with a red cap and short clay pots. The long side runs along Z. */
export function redStack(
  k: Kit,
  {
    x,
    z,
    wide,
    long,
    low,
    top,
    pots,
  }: { x: number; z: number; wide: number; long: number; low: number; top: number; pots: number }
) {
  k.at(x, 0, z, 0, () => {
    const ring = (y0: number, y1: number, out: number, paint: Coat) => {
      for (let i = 0; i < 4; i++) {
        const w = (i % 2 ? long : wide) + 2 * out,
          d = (i % 2 ? wide : long) / 2 + out
        k.at(0, 0, 0, (i * Math.PI) / 2, () =>
          panel(k, -w / 2, w / 2, y0, y1, d, i % 2 ? shaded(paint, 0.94) : paint)
        )
      }
    }
    ring(low, top - 0.3, 0, buff)
    ring(top - 0.3, top, 0.02, red)
    k.box(0, top + 0.015, 0, wide + 0.03, 0.04, long + 0.03, '#8d8880')
    for (let i = 0; i < pots; i++) {
      const d = (i - (pots - 1) / 2) * ((long - 0.4) / Math.max(1, pots - 1))
      k.cyl(0, top + 0.17, d, 0.15, 0.115, 0.28, '#a9553c', 10)
      k.cyl(0, top + 0.3, d, 0.158, 0.158, 0.05, '#99492f', 10)
      k.cyl(0, top + 0.328, d, 0.11, 0.11, 0.012, '#2b211d', 10)
    }
  })
}
/** Red tiles along a ridge or a hip. */
export function crestTiles(k: Kit, a: Point, b: Point) {
  const long = Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]),
    n = Math.max(1, Math.round(long / 0.45))
  k.rod(a[0], a[1] + 0.015, a[2], b[0], b[1] + 0.015, b[2], 0.1, crest, 6)
  for (let i = 1; i < n; i++) {
    const p = a.map((v, j) => v + ((b[j] - v) * i) / n) as Point,
      q = a.map((v, j) => v + ((b[j] - v) * (i + 0.05)) / n) as Point
    k.rod(p[0], p[1] + 0.015, p[2], q[0], q[1] + 0.015, q[2], 0.108, dim(crest, 0.8), 6)
  }
}
