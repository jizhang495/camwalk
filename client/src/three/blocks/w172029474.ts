import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { offset, plate, type Point } from '../regional/magdaleneRiver'
import { axes } from '../regional/quaysidePlan'
import { downpipe } from '../regional/quaysideParts'
import {
  block,
  box,
  crest,
  doors,
  eachWall,
  gutter,
  iron,
  scanOf,
  slate,
  slopes,
  tinted,
  walling,
  white,
  type Light,
} from '../regional/tramYardParts'
import type { BuildingDetail } from './types'

// Adam & Eve Court, on the corner of Dover Street: three storeys of yellow brick
// with white small-paned sashes, a white street level and gables through the eaves.
// https://www.geograph.org.uk/photo/4372829 (N Chadwick, 16 February 2015: sashes,
// string and hipped slates at the Dover Street end)
// https://www.geograph.org.uk/photo/6766239 (John Sutton, 1 March 2021) and
// https://www.geograph.org.uk/photo/7028675 (Tiger, 26 November 2021): white street
// level, paired gables and slated dormers along Adam and Eve Street
// The street views are distant, so the number of bays is an estimate, and so are
// the doors and the garden side. Eaves and ridge follow the height survey of 2019.
const brick = 'gault:#c6b993',
  eaves = 8.3,
  ridge = 10.45,
  string = 3.55,
  levels = [1.25, 4.15, 6.75]

const sash = (x: number, low: number, w = 0.95, h = 1.3): Light => ({
  x,
  sill: low,
  w,
  h,
  cols: 3,
  rows: 4,
  rails: [0.5],
  paint: white,
  rim: 0.055,
  head: 'gault:#d3c7a2',
  high: 0.2,
  ledge: '#e2dfd4',
})

/** White gable that rises through the eaves over a pair of sashes. */
function gablet(k: Kit, x: number, w: number) {
  const [low, spring, top] = [6.35, 8.55, 9.75]
  const half = w / 2
  walling(
    k,
    [
      [x - half, low],
      [x + half, low],
      [x + half, spring],
      [x, top],
      [x - half, spring],
    ],
    brick,
    [sash(x - 0.55, 6.95, 0.85, 1.3), sash(x + 0.55, 6.95, 0.85, 1.3)]
  )
  const deep = 4.2
  for (const s of [-1, 1]) {
    // Slopes back into the roof, cheeks and white barge boards.
    const e = x + s * (half + 0.2),
      y = spring - (0.2 * (top - spring)) / half
    const [a, b, c, d]: Point[] = [
      [e, y, 0.22],
      [x, top + 0.03, 0.22],
      [x, top + 0.03, -deep],
      [e, y, -deep + 1.2],
    ]
    tinted(k, slate, (scan) => {
      const run = Math.hypot(e - x, top - y),
        uv = (p: Point): Vec2 => [-p[2] * s, p[0] === x ? run : 0]
      for (const [q, r] of s > 0
        ? [
            [c, b],
            [d, c],
          ]
        : [
            [b, c],
            [c, d],
          ])
        k.tri(a, q, r, scan, [uv(a), uv(q), uv(r)])
    })
    block(k, x + s * half, (eaves - 0.4 + spring) / 2, -0.8, 0.1, spring - eaves + 0.4, 1.6, brick)
    const run = Math.hypot(half + 0.2, top - y)
    k.box(
      (e + x) / 2,
      (y + top) / 2 - 0.03,
      0.21,
      run,
      0.19,
      0.05,
      white,
      0,
      0,
      -s * Math.atan2(top - y, half + 0.2)
    )
  }
  k.box(x, spring + 0.32, 0.03, 0.34, 0.34, 0.04, white)
}

/** Narrow slated dormer with a white front. */
function dormer(k: Kit, x: number) {
  const [low, high] = [6.75, 8.85]
  k.box(x, (low + high) / 2, -0.55, 1.05, high - low, 1.3, 'metal:#777d83')
  k.box(x, high + 0.05, -0.5, 1.25, 0.1, 1.5, 'metal:#6d7378')
  k.at(x, 0, 0.11, 0, () => {
    plate(k, box(-0.52, low, 0.52, high), [], white, 0)
    const o = sash(0, low + 0.35, 0.8, 1.4)
    k.box(0, o.sill + 0.7, 0.012, 0.76, 1.36, 0.02, 'glass:#39434b')
    for (const u of [-0.4, 0.4]) k.box(u, o.sill + 0.7, 0.03, 0.06, 1.46, 0.05, white)
    for (const u of [-0.127, 0.127]) k.box(u, o.sill + 0.7, 0.026, 0.02, 1.4, 0.02, white)
    for (const y of [0, 0.35, 0.7, 1.05, 1.4])
      k.box(0, o.sill + y, 0.028, 0.8, y === 0.7 ? 0.05 : 0.025, 0.03, white)
  })
}

const model: BuildingDetail = {
  id: 'w172029474',
  name: 'Adam & Eve Court',
  view: [994.6, -37.2, 1005.5, -45, 4.8],
  wall: scanOf(brick),
  roof: scanOf(slate),
  eaves,
  mass(k, site) {
    const p = site.points
    if (p.length !== 11) return false
    const f = axes(p[9], p[10])
    eachWall(k, site, p, (w, i, base, ground) => {
      const g = ground(w / 2)
      const rows = (xs: number[], wide = 0.95) =>
        xs.flatMap((x) => levels.map((y, j) => sash(x, j ? y : Math.max(g, 0) + y, wide)))
      const courses = () => {
        block(k, w / 2, string, 0.02, w + 0.04, 0.13, 0.07, 'gault:#aa9e7c')
        gutter(k, w, eaves - 0.1, 0.26, iron, 0.12)
      }
      if (i === 9) {
        // White street level under brick, gables at the north end and slated dormers after them.
        const doorway = (x: number): Light => ({
          x,
          sill: ground(x) + 0.05,
          w: 1,
          h: 2.25,
          fill: (kit, o) => doors(kit, o, { paint: 'enamel:#28352f', glass: 0.55, cols: 2, rows: 2 }),
        })
        const xs = [1.9, 4.6, 7.3, 10, 12.7, 15.4, 18.1, 20.8, 23.5, 26.2, 28.9]
        const low = xs
          .filter((_, j) => j !== 3 && j !== 8)
          .map((x) => ({ ...sash(x, ground(x) + 0.85, 0.95, 1.55), head: undefined }))
        walling(k, box(0, base, w, 3.05), 'render:#ebe9e2', [...low, doorway(xs[3]), doorway(xs[8])])
        for (const x of [xs[3], xs[8]]) k.box(x, 2.62, 0.22, 1.5, 0.1, 0.5, white)
        k.box(w / 2, 3.1, 0.03, w + 0.02, 0.14, 0.1, '#e6e3d9')
        const split = 14.1
        walling(
          k,
          box(0, 3.05, w, 6.35),
          brick,
          xs.map((x) => sash(x, 3.75))
        )
        for (const x of xs) {
          // Window boxes on black irons.
          k.box(x, 3.62, 0.16, 0.95, 0.17, 0.2, 'matte:#2a2a28')
          k.ball(x - 0.22, 3.78, 0.16, 0.24, 0.12, 0.13, 'foliage:#66804a')
          k.ball(x + 0.2, 3.77, 0.17, 0.25, 0.11, 0.13, 'foliage:#7a8f56')
        }
        // North part: brick to the eaves between gables.
        const gables = [3.25, 11.35]
        const cut = gables.map((x) => [x - 1.45, x + 1.45] as const)
        for (const [l, r] of [
          [0, cut[0][0]],
          [cut[0][1], cut[1][0]],
          [cut[1][1], split],
        ])
          walling(k, box(l, 6.35, r, eaves), brick, r - l > 3 ? [sash(7.3, 6.75)] : [])
        for (const x of gables) gablet(k, x, 2.9)
        // South part: steep slates with dormers.
        const [y0, y1, back] = [6.3, eaves + 0.05, 0.75]
        tinted(k, slate, (scan) => {
          k.tri([split, y0, 0.06], [w, y0, 0.06], [w, y1, -back], scan, [
            [split, 0],
            [w, 0],
            [w, 2.1],
          ])
          k.tri([split, y0, 0.06], [w, y1, -back], [split, y1, -back], scan, [
            [split, 0],
            [w, 2.1],
            [split, 2.1],
          ])
        })
        tinted(k, brick, (scan) =>
          k.tri([split, y0, 0], [split, y1, 0], [split, y1, -back], scan, [
            [0, y0],
            [0, y1],
            [back, y1],
          ])
        )
        k.at(split, 0, 0, 0, () => gutter(k, w - split, y0 + 0.06, 0.16, iron, 0))
        for (const x of xs.filter((v) => v > split)) dormer(k, x)
        for (const [l, r] of [
          [0, cut[0][0]],
          [cut[0][1], cut[1][0]],
          [cut[1][1], split],
        ])
          k.at(l, 0, 0, 0, () => gutter(k, r - l, eaves - 0.1, 0.26, iron, 0))
        for (const x of [5.95, 14.1, 24.85]) downpipe(k, x, ground(x), 6.4, iron, 0.09)
        return
      }
      if (i === 4) {
        // Dover Street end, one column of sashes near each end.
        walling(k, box(0, base, w, eaves), brick, rows([2.2, 5.6, 9.4, 13.4]))
        downpipe(k, 7.6, g, eaves - 0.2, iron, 0.09)
        courses()
      } else if (i >= 5 && i <= 8) {
        walling(k, box(0, base, w, eaves), brick, i % 2 ? rows([w / 2]) : [])
        courses()
      } else if (i === 1) {
        const door = (x: number): Light => ({
          x,
          sill: ground(x) + 0.05,
          w: 1,
          h: 2.2,
          fill: (kit, o) => doors(kit, o, { paint: 'enamel:#28352f', glass: 0.5, cols: 2, rows: 2 }),
        })
        const xs = Array.from({ length: 10 }, (_, j) => 1.9 + j * 3)
        walling(k, box(0, base, w, eaves), brick, [
          ...xs.flatMap((x) => [sash(x, levels[1]), sash(x, levels[2])]),
          ...xs.filter((_, j) => j % 3 !== 1).map((x) => sash(x, Math.max(0, ground(x)) + levels[0])),
          ...xs.filter((_, j) => j % 3 === 1).map(door),
        ])
        for (const x of [6.4, 15.4, 24.4]) downpipe(k, x, ground(x), eaves - 0.2, iron, 0.09)
        courses()
      } else if (i === 2) {
        walling(k, box(0, base, w, eaves), brick, rows([2.1, 5.4]))
        courses()
      } else if (i === 3) {
        walling(k, box(0, base, w, eaves), brick, rows([w / 2]))
        courses()
      } else {
        walling(k, box(0, base, w, eaves), brick, i === 0 ? rows([5.6]) : [])
        block(k, w / 2, string, 0.02, w, 0.13, 0.07, 'gault:#aa9e7c')
      }
    })
    const edge = offset(p, (i) => (i === 0 || i === 10 ? 0.02 : i === 9 ? 0.02 : 0.3)).map(f.local),
      low = eaves - 0.08
    const o = edge.map(([s, d]): Point => [s, d, low])
    const a: Point = [1.6, 7.6, ridge],
      b: Point = [31.6, 7.6, ridge],
      c: Point = [-2.7, 19.6, 9.25]
    const front = (s: number, d: number, y: number): Point => [s, d, y]
    slopes(
      k,
      f,
      [
        // Street slope, up to the eaves in the north and from the head of the slates in the south.
        [front(-0.05, -0.28, low), front(14.1, -0.28, low), [14.1, 7.6, ridge], a],
        [front(14.1, 0.72, eaves + 0.04), front(31.82, 0.72, eaves + 0.04), b, [14.1, 7.6, ridge]],
        [front(-0.05, -0.28, low), a, o[8]],
        [o[7], o[8], a],
        [o[6], o[7], a],
        [o[5], o[6], a],
        [o[4], o[5], a, c],
        [o[3], o[4], c],
        [o[2], o[3], c, a],
        [o[1], o[2], a, b],
      ],
      slate
    )
    crest(k, f, a, b)
    crest(k, f, a, c)
    // Gable towards Garden Court.
    const [m, n] = [f.map([31.62, 0.7]), f.map([31.5, 15.33])]
    k.at(m[0], 0, m[1], Math.atan2(m[1] - n[1], n[0] - m[0]), () => {
      const w = Math.hypot(n[0] - m[0], n[1] - m[1])
      walling(
        k,
        [
          [0, eaves - 0.05],
          [w, eaves - 0.05],
          [6.9, ridge - 0.05],
        ],
        brick
      )
    })
    return true
  },
}
export default model
