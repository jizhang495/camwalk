import type { Feature, Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { plainDoor } from '../regional/parsonageParts'
import { door } from '../regional/parkerParts'
import { slope } from '../regional/wesleyCourt'
import {
  at,
  elevation,
  iron,
  masonry,
  mix,
  opening,
  panel,
  trim,
  type Opening,
  type Point,
} from './botolphMasonry'

// North Terrace and Brunswick Walk. Openings and the joined slopes take their
// extents from the mapped walls, including the tapered ends beside Butt Green.
export const gault = 'stock:#ccc5ab',
  pale = 'paintedStock:#f1eee4'
const glass = ['glass:#34404c', 'glass:#475363', 'glass:#394552', 'glass:#505e66']

export function pitch(
  k: Kit,
  b: Feature,
  h: number,
  rise: number,
  north: string,
  south: string,
  slate: string
) {
  const [a, d, c, f] = b.points
  const l = at(mix(a, f, 0.5), h + rise),
    r = at(mix(d, c, 0.5), h + rise)
  slope(k, slate, at(a, h), at(d, h), r, l)
  slope(k, slate, at(c, h), at(f, h), l, r)
  k.rod(...l, ...r, 0.09, '#5c5650', 6)
  for (const [i, paint] of [
    [1, north],
    [3, south],
  ] as const)
    elevation(k, b, b.points[i], b.points[(i + 1) % 4], (w, base) => {
      masonry(k, w, base, h, paint)
      k.tri([-w / 2, h, 0], [w / 2, h, 0], [0, h + rise, 0], paint)
      for (const s of [-1, 1]) k.rod(0, h + rise, 0.02, (s * w) / 2, h, 0.02, 0.085, '#79766e', 5)
    })
}

// Sliding lights with a physical meeting rail set forward of the glass. Narrow
// glazing bars are planes, here and in the small windows of the painted house.
export function light(k: Kit, o: Opening, seed: number, cols = 1, rows = 1) {
  const { x, w, sill, head, depth } = o,
    h = head - sill,
    y = (head + sill) / 2,
    z = -depth
  panel(k, x, y, z, w, h, trim)
  panel(k, x, y, z + 0.012, w - 0.116, h - 0.12, glass[seed % 4], 0.98, 0.66)
  for (let i = 1; i < cols; i++)
    panel(k, x + (i / cols - 0.5) * (w - 0.11), y, z + 0.024, 0.026, h - 0.11, trim)
  for (let i = 1; i < rows * 2; i++)
    if (i !== rows) panel(k, x, sill + 0.06 + (i / (rows * 2)) * (h - 0.12), z + 0.025, w - 0.11, 0.024, trim)
  k.box(x, y, z + 0.034, w - 0.085, 0.058, 0.054, trim)
}

export function cill(k: Kit, o: Opening, tint = 'stone:#ded7c6') {
  k.box(o.x, o.sill - 0.033, 0.033 - o.depth / 2, o.w + 0.14, 0.09, 0.095 + o.depth, tint)
}

export function entrance(k: Kit, o: Opening, tint: string, base: number, light: number, ground?: number) {
  panel(k, o.x, (o.sill + o.head) / 2, -o.depth - 0.01, o.w, o.head - o.sill, '#312c28')
  door(k, o, 'enamel:' + tint, { light, bars: 1, frame: trim })
  // At Brunswick Walk the flight has to fit between the recessed door and
  // the mapped wall margin. Return the top three steps into the reveal.
  if (ground !== undefined) {
    const rise = (o.sill - ground) / 7
    for (let n = 0; n < 7; n++) {
      const front = 0.24 - n * 0.06,
        rear = -o.depth
      const low = n === 0 ? base : ground + n * rise,
        top = ground + (n + 1) * rise
      k.box(
        o.x,
        (low + top) / 2,
        (front + rear) / 2,
        o.w - 0.004,
        top - low,
        front - rear,
        n % 2 ? 'stone:#8e8579' : 'stone:#867f74'
      )
    }
    return
  }
  const foot = o.sill - 0.1
  k.box(o.x, (base + foot) / 2, 0.08, o.w + 0.14, foot - base, 0.2, 'stock:#988e75')
  k.box(o.x, o.sill - 0.048, 0.02, o.w + 0.2, 0.104, 0.45, 'stone:#aea798')
}

// A shallow three-face canted bay, splayed to stay against the mapped wall.
// The two rows share the carved course. Only the Walk has stacked windows.
export function bay(
  k: Kit,
  x: number,
  w: number,
  base: number,
  top: number,
  lights: Vec2[],
  paint: string,
  seed: number,
  carving: boolean
) {
  const l = w / 2,
    r = w * 0.262
  const points: Vec2[] = [
    [-l, 0],
    [-r, 0.185],
    [r, 0.185],
    [l, 0],
  ]
  for (let i = 0; i < 3; i++) {
    const [a, b] = points[i],
      [c, d] = points[i + 1],
      wide = Math.hypot(c - a, d - b)
    k.at(x + (a + c) / 2, 0, (b + d) / 2, Math.atan2(b - d, c - a), () => {
      const cut = lights.map(([low, head]) =>
        opening(0, wide - (i === 1 ? 0.33 : 0.22), low, head, i === 1 ? 0.08 : 0.02)
      )
      masonry(k, wide, base, top, paint, cut, '#afa085')
      cut.forEach((o, j) => {
        light(k, o, seed + i + j)
        k.box(0, o.sill - 0.031, -0.015, wide, 0.086, 0.13, paint)
        // Shallow segmental heads, with a straight lintel on the low lights.
        if (o.head - o.sill > 1) {
          const half = o.w / 2,
            rise = Math.min(0.12, half * 0.22)
          for (const side of [-1, 1]) {
            const edge = side * half
            const corner: Point = [edge, o.head, 0],
              end: Point = [edge, o.head - rise, 0]
            const mid: Point = [edge * 0.45, o.head - rise * 0.16, 0],
              centre: Point = [0, o.head, 0]
            k.tri(corner, side < 0 ? end : mid, side < 0 ? mid : end, paint)
            k.tri(corner, side < 0 ? mid : centre, side < 0 ? centre : mid, paint)
          }
        }
      })
      if (cut.length === 3) k.box(0, (cut[2].sill + cut[1].head) / 2, -0.01, wide + 0.016, 0.13, 0.125, paint)
      k.box(0, top - 0.036, -0.011, wide + 0.021, 0.1, 0.137, paint)
      if (carving) {
        const n = i === 1 ? 4 : 1
        for (let m = 0; m < n; m++)
          k.box(
            ((m + 0.5) / n - 0.5) * wide,
            top - 0.23,
            0.011,
            0.124,
            0.124,
            0.026,
            '#837965',
            0,
            0,
            Math.PI / 4
          )
      }
    })
  }
  // Cover only the projecting polygon. Its rear edge is the brick face.
  const verts = points.map(([u, v]): Point => [x + u, top, v])
  k.tri(verts[0], verts[1], verts[2], '#85817a')
  k.tri(verts[0], verts[2], verts[3], '#85817a')
}

export function gutter(k: Kit, x: number, w: number, h: number) {
  k.box(x, h - 0.115, 0.056, w, 0.19, 0.138, '#574c43')
  k.box(x, h - 0.035, 0.139, w + 0.04, 0.105, 0.107, iron)
}

// The Council map shows projecting rear wings but the playable footprint
// stops at the main roof. Keep garden doors and stair lights on that line.
export function garden(k: Kit, b: Feature, h: number, plots: number, tall: boolean) {
  const [a, d] = b.points
  elevation(k, b, a, d, (w, base, grade) => {
    const openings: Opening[] = []
    for (let j = 0; j < plots; j++) {
      const x = ((j + 0.5) / plots - 0.5) * w,
        s = j % 2 ? 1 : -1
      const side = x + 1.28 * s,
        wide = x - 1.1 * s,
        foot = grade(side) + 0.09
      const entry = opening(side, 1.06, foot, foot + 2.31)
      openings.push(entry)
      panel(k, entry.x, (foot + entry.head) / 2, -entry.depth, entry.w, entry.head - foot, '#3a342d')
      plainDoor(k, side, entry.w, foot, entry.head, j % 3 ? '#5f655c' : '#6a4933', { pane: [0.45, 0.9] })
      const windows = [
        opening(wide, 1.45, 0.95, 2.58),
        opening(wide, 1.21, 4.08, 5.87),
        opening(side, 0.76, 4.24, 5.58),
      ]
      if (tall) windows.push(opening(wide, 1.14, 8.28, 10.09), opening(side, 0.86, 8.54, 9.95))
      for (const o of windows) {
        openings.push(o)
        light(k, o, j)
        cill(k, o)
      }
      if (j % 2 === 0) k.box(x - w / (plots * 2) + 0.18, (h + base) / 2, 0.065, 0.085, h - base, 0.1, iron)
    }
    masonry(k, w, base, h, gault, openings)
    gutter(k, 0, w, h)
  })
}
