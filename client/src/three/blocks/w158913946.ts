import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { course, dressing } from '../regional/chapelCourtStone'
import {
  battlements,
  brickFace,
  chimneys,
  copedGable,
  gabled,
  hole,
  lodgeRed,
  lodgeTile,
  pair,
  pipe,
  plinth,
  ridge,
  row3,
  square,
  stoneLights,
  tiles,
  type Gable,
  type Window,
} from '../regional/mastersLodgeParts'
import { lodgeGrounds } from '../regional/mastersLodgeGrounds'
import { bar, both, headLine, light, panel, parallel, pierced, quad, type Point } from '../regional/selwynStone'
import { along } from '../regional/wallFrame'
import type { BuildingDetail } from './types'

// The Master's Lodge of St John's College, 1863 to 1865 by George Gilbert Scott:
// red brick with lozenges of blue headers, stone windows with pointed lights,
// steep coped gables and groups of eight-sided chimneys. The taller half stands
// to the south-east behind battlements, a lower one with three gables follows.
// https://historicengland.org.uk/listing/the-list/list-entry/1104837
// Measured on these pictures and on the 2022 lidar surface:
// https://www.geograph.org.uk/photo/5224414 (18 June 2016, entrance side)
// https://www.geograph.org.uk/photo/5712009 (12 November 2017, entrance side)
// https://www.geograph.org.uk/photo/2358504 (19 March 2011, garden side)
// Trees hide the ground floor of the garden front, and no picture shows the two
// ends: their windows are estimates.
const top = 8.65,
  low = 6.3,
  /** Where the lower half begins, and the depth of both halves. */
  joint = 25.73,
  deep = 13.51,
  shallow = 12.25,
  porch = { l: 11.85, r: 16.06, out: 1.75 }
const w = (x: number, lights: number, sill: number, head: number, wide?: number, transom?: number): Window => ({
  x,
  lights,
  sill,
  head,
  wide,
  transom,
})
const tall = (x: number, lights: number, wide = 0.5) => w(x, lights, 4.15, 7.1, wide, 5.75)
const at = (s: number, y: number, d: number): Point => [s, y, -d]

/** Low roofs over a gable on a front, back to the slope behind them. */
function gableRoof(
  k: Kit,
  { x, half, foot, apex }: Gable,
  face: number,
  inward: 1 | -1,
  slope: (y: number) => number
) {
  const y = apex - 0.32,
    start = face + inward * 0.12,
    end = slope(y)
  for (const s of both)
    tiles(k, [[at(x + s * half, foot + 0.05, start), at(x, y, start), at(x, y, end)]], lodgeTile)
  ridge(k, at(x, y, start + inward * 0.1), at(x, y, end))
}

/** Two pointed arches on a shaft in front of a deep porch. */
function porchDoor(k: Kit, half: number, base: number) {
  const arches = both.map((s) => light(s * 0.78, 1.18, 0.05, 1.5, 1.12, 0.8, dressing))
  const windows = [
    w(-0.84, 2, 4.12, 7.28, 0.46, 5.8),
    w(0.84, 2, 4.12, 7.28, 0.46, 5.8),
    w(0, 1, 8.75, 10.3, 0.5),
  ]
  const line = gabled(-half, half, top, [{ x: 0, half, foot: top, apex: 12.3 }])
  brickFace(k, -half, half, base, line, windows, { others: arches, from: 3.2, to: 11.4 })
  for (const o of arches) {
    panel(k, o.x - 0.6, o.x + 0.6, 0.05, 2.65, -0.78, 'matte:#4b3729')
    for (const u of [-0.4, -0.2, 0, 0.2, 0.4]) k.box(o.x + u, 1.25, -0.765, 0.025, 2.4, 0.02, '#35261c')
    bar(k, headLine(parallel(o, 0.09), 6), 0.05, 0.16, 0.12, dressing)
    bar(k, headLine(parallel(o, 0.24), 6), 0.07, 0.09, 0.14, dressing)
  }
  for (const x of [-1.42, 0, 1.42]) {
    k.cyl(x, 0.86, 0.06, 0.09, 0.09, 1.35, dressing, 10)
    for (const y of [0.16, 1.55]) k.box(x, y, 0.06, 0.28, 0.14, 0.26, dressing)
  }
  course(k, -half, half, 3.14, dressing, 0.1, 0.14)
  course(k, -half, half, 8.27, dressing, 0.14, 0.2)
  copedGable(k, { x: 0, half, foot: top, apex: 12.3 }, 0.7)
  for (const s of both) k.box(s * (half - 0.17), (base + 3.1) / 2, 0.14, 0.42, 3.1 - base, 0.3, lodgeRed)
  for (const s of both) k.box(s * (half - 0.17), 3.2, 0.12, 0.46, 0.22, 0.3, dressing, 0.35)
}

/** A square stone bay on a splayed foot, with battlements. */
function oriel(k: Kit, x: number, half: number, out: number) {
  const [foot, sill, head, crown] = [3.45, 4.64, 7.64, 8.45]
  k.at(x, 0, out, 0, () => {
    const front = w(0, 4, sill, head, 0.52, 6.3)
    pierced(k, -half, half, foot + 0.55, crown, dressing, [hole(front)])
    stoneLights(k, front)
    k.box(0, crown + 0.02, -0.12, 2 * half + 0.16, 0.12, 0.44, dressing)
    for (let i = -2; i <= 2; i++) k.box(i * 0.68, crown + 0.25, -0.12, 0.4, 0.36, 0.26, dressing)
    quad(
      k,
      [-half + 0.5, foot, -out],
      [half - 0.5, foot, -out],
      [half, foot + 0.55, 0],
      [-half, foot + 0.55, 0],
      dressing
    )
  })
  for (const s of both) {
    const u = x + s * half,
      v = x + s * (half - 0.5)
    const corner: Point = [u, foot + 0.55, 0],
      tip: Point = [u, foot + 0.55, out],
      heel: Point = [v, foot, 0]
    if (s > 0) k.tri(heel, corner, tip, dressing)
    else k.tri(corner, heel, tip, dressing)
    k.at(u, 0, s > 0 ? out : 0, (s * Math.PI) / 2, () => {
      const run = out
      pierced(k, 0, run, foot + 0.55, crown, dressing, [
        light(run / 2, 0.42, sill, head - 0.24, 0.24, 0.18, dressing),
      ])
      panel(k, run / 2 - 0.22, run / 2 + 0.22, sill, head, -0.17, 'leaded:#777378')
      k.box(run / 2, crown + 0.02, -0.1, run, 0.12, 0.36, dressing)
    })
  }
  const lid: Point[] = [
    [x - half, crown, out],
    [x + half, crown, out],
    [x + half, crown, 0],
    [x - half, crown, 0],
  ]
  quad(k, lid[0], lid[1], lid[2], lid[3], 'matte:#7d848a')
}

export default {
  id: 'w158913946',
  name: "Master's Lodge, St John's College",
  view: [-24.2, -567.2, -40.4, -567.8, 5.2],
  wall: lodgeRed,
  roof: lodgeTile,
  eaves: top,
  mass(k, site) {
    const p = site.points
    if (p.length !== 10) return false
    const base = k.scope === 'building' ? -0.12 : -0.8
    lodgeGrounds(k)
    along(k, p[3], p[8], (S) => {
      const wall = ([s, d]: Vec2, [t, e]: Vec2, paint: (run: number) => void) =>
        along(k, [s, -d], [t, -e], paint)

      // Entrance side of the tall half, with the great gable at its left.
      const great: Gable = { x: 3.7, half: 3.7, foot: top, apex: 13.75 },
        entrance = [
          tall(3.7, 3),
          w(3.7, 2, 8.96, 11.1, 0.46),
          tall(9.45, 2),
          tall(18.5, 2),
          tall(23.4, 2),
          w(3.7, 3, 0.95, 2.6, 0.5),
          w(9.3, 2, 0.95, 2.6, 0.5),
          w(18.5, 2, 0.95, 2.6, 0.5),
          w(23.3, 2, 0.95, 2.6, 0.5),
        ]
      brickFace(k, 0, joint, base, gabled(0, joint, top, [great]), entrance, { to: 13 })
      copedGable(k, great, 0.7)
      for (const [l, r] of [
        [0, porch.l],
        [porch.r, joint],
      ]) {
        plinth(k, l, r, base)
        course(k, l, r, 3.14, dressing, 0.09, 0.13)
      }
      course(k, 0, 7.6, 8.2, dressing, 0.12, 0.16)
      battlements(k, 7.7, porch.l, top)
      battlements(k, porch.r, joint, top)
      for (const x of [7.9, 25.45]) pipe(k, x, base + 0.6, 7.9)

      // Porch.
      const { l, r, out } = porch
      k.at((l + r) / 2, 0, out, 0, () => porchDoor(k, (r - l) / 2, base))
      for (const [a, b] of [
        [
          [l, 0],
          [l, -out],
        ],
        [
          [r, -out],
          [r, 0],
        ],
      ] as [Vec2, Vec2][])
        wall(a, b, (run) => {
          brickFace(k, 0, run, base, top, [], { from: 3.2 })
          course(k, 0, run, 3.14, dressing, 0.1, 0.14)
          battlements(k, 0, run, top)
        })
      tiles(k, [
        [
          at(l + 0.1, top - 0.1, -out + 0.15),
          at(13.955, 11.7, -out + 0.15),
          at(13.955, 11.7, 2.7),
          at(l + 0.1, top - 0.1, 0.5),
        ],
        [
          at(r - 0.1, top - 0.1, -out + 0.15),
          at(r - 0.1, top - 0.1, 0.5),
          at(13.955, 11.7, 2.7),
          at(13.955, 11.7, -out + 0.15),
        ],
      ])
      ridge(k, at(13.955, 11.7, -out + 0.2), at(13.955, 11.7, 2.6))

      // South-east end: the gable of the garden range, then battlements.
      const end: Gable = { x: deep - 9.9, half: 3.45, foot: top, apex: 13.75 }
      wall([0, deep], [0, 0], (run) => {
        brickFace(
          k,
          0,
          run,
          base,
          gabled(0, run, top, [end]),
          [
            tall(end.x, 3),
            w(end.x, 2, 8.96, 11.1),
            w(end.x, 3, 0.95, 2.6),
            tall(10.2, 2),
            w(10.2, 2, 0.95, 2.6),
          ],
          { to: 13 }
        )
        copedGable(k, end)
        plinth(k, 0, run, base)
        course(k, 0, run, 3.14, dressing, 0.09, 0.13)
        course(k, 0, 7.1, 8.2, dressing, 0.12, 0.16)
        battlements(k, 7.1, run, top)
      })

      // Garden side of the tall half. X runs from the joint to the south-east corner.
      const garden: Gable = { x: joint - 11.3, half: 3, foot: top, apex: 13.35 },
        g = (s: number) => joint - s
      wall([joint, deep], [0, deep], (run) => {
        brickFace(
          k,
          0,
          run,
          base,
          gabled(0, run, top, [garden]),
          [
            w(g(24.05), 2, 4.54, 6.72, 0.5),
            tall(g(14.6), 2),
            w(g(7.9), 4, 3.88, 6.92, 0.56, 5.5),
            tall(g(2.7), 3),
            w(garden.x, 2, 8.9, 10.9),
            w(g(24.05), 2, 0.6, 2.5, 0.5),
            w(g(19.8), 4, 0.4, 2.7, 0.52),
            w(g(14.6), 2, 0.4, 2.7, 0.55),
            w(g(7.9), 4, 0.4, 2.7, 0.56),
            w(g(2.7), 3, 0.4, 2.7, 0.52),
          ],
          { to: 12.6 }
        )
        copedGable(k, garden)
        plinth(k, 0, run, base)
        course(k, 0, run, 3.02, dressing, 0.09, 0.13)
        course(k, garden.x - 3.1, garden.x + 3.1, 8.2, dressing, 0.12, 0.16)
        battlements(k, 0, garden.x - 3.1, top)
        battlements(k, garden.x + 3.1, run, top)
        oriel(k, g(19.83), 1.58, 0.85)
        for (const s of [22.6, 12.9, 5]) pipe(k, g(s), base + 0.6, 7.9)
      })

      // The tall half above the roofs of the lower one: two coped gables and the valley between them.
      const back: Gable[] = [3.9, 9.9].map((x) => ({ x, half: 3.45, foot: top, apex: 13.75 }))
      wall([joint, 0], [joint, deep], (run) => {
        const line: Vec2[] = [
          [0, top],
          [0.45, top],
          [3.9, 13.75],
          [6.9, 9.35],
          [9.9, 13.75],
          [13.35, top],
          [run, top],
        ]
        pierced(k, 0, shallow, low - 0.6, line, lodgeRed)
        pierced(k, shallow, run, base, line, lodgeRed)
        for (const o of back) copedGable(k, o, 0.45)
      })

      // Its roofs: two ranges with a lead valley, and one across them at the south-east end.
      const [y, e, v] = [13.5, 8.45, 9.3]
      tiles(k, [
        [at(0.35, e, 0.2), at(3.7, y, 0.2), at(3.7, y, 3.9), at(0.35, e, 6.9)],
        [at(7.05, e, 0.2), at(3.7, y, 3.9), at(3.7, y, 0.2)],
        [at(7.05, e, 0.33), at(joint - 0.2, e, 0.33), at(joint - 0.2, y, 3.9), at(3.7, y, 3.9)],
        [at(joint - 0.2, v, 6.9), at(0.94, v, 6.9), at(3.7, y, 3.9), at(joint - 0.2, y, 3.9)],
        [at(0.2, v, 6.9), at(joint - 0.2, v, 6.9), at(joint - 0.2, y, 9.9), at(0.2, y, 9.9)],
        [at(joint - 0.2, e, deep - 0.33), at(0.2, e, deep - 0.33), at(0.2, y, 9.9), at(joint - 0.2, y, 9.9)],
      ])
      ridge(k, at(3.7, y, 0.3), at(3.7, y, 3.9))
      ridge(k, at(3.7, y, 3.9), at(joint - 0.3, y, 3.9))
      ridge(k, at(0.3, y, 9.9), at(joint - 0.3, y, 9.9))
      gableRoof(
        k,
        { ...garden, x: 11.3 },
        deep,
        -1,
        (h) => deep - 0.33 - ((h - e) * (deep - 0.33 - 9.9)) / (y - e)
      )
      // Lead gutters behind the battlements.
      const lead = 'matte:#7d848a'
      for (const [a, b, c, d] of [
        [0.05, joint, 0.05, 0.42],
        [0.05, joint, deep - 0.42, deep - 0.05],
        [0.05, 0.42, 0.05, 6.95],
      ])
        quad(k, at(a, e - 0.02, d), at(b, e - 0.02, d), at(b, e - 0.02, c), at(a, e - 0.02, c), lead)

      // Entrance side of the lower half: three gables and a chimney breast.
      const small = (x: number, half: number): Gable => ({ x, half, foot: low, apex: 9.95 }),
        near = [small(28.4, 2.3), small(33.6, 2.2), small(39.9, 2.37)]
      k.at(0, 0, 0, 0, () => {
        brickFace(
          k,
          joint,
          S,
          base,
          gabled(joint, S, low, near),
          [
            w(27.4, 2, 4.1, 6.2),
            w(29.75, 1, 4.1, 6.2),
            w(33.9, 2, 4.1, 6.2),
            w(39.4, 2, 4.1, 6.2),
            w(27.4, 2, 0.95, 2.2),
            w(33.9, 2, 0.95, 2.2),
            w(39.4, 2, 0.95, 2.2),
          ],
          { to: 9.4 }
        )
        for (const o of near) copedGable(k, o, 0.4)
        for (const [a, b] of [
          [joint, 30.05],
          [31.45, S],
        ]) {
          plinth(k, a, b, base)
          course(k, a, b, 2.86, dressing, 0.08, 0.12)
        }
        k.box(30.75, (base + 8.3) / 2, 0.02, 1.35, 8.3 - base, 0.62, lodgeRed)
        for (const [q, wide] of [
          [2.9, 1.5],
          [8.35, 1.52],
          [8.75, 1.3],
        ])
          k.box(30.75, q, 0.02, wide, 0.2, 0.74, dressing)
        k.box(30.75, 8.56, 0.02, 1.2, 0.3, 0.56, lodgeRed)
        for (const x of [26, 36.4]) pipe(k, x, base + 0.6, 6)
      })
      chimneys(k, 30.75, 0.02, 7.9, 11.7, pair, 0.6)

      // Garden side of the lower half.
      const far = [small(S - 39.7, 2.55), small(S - 34.5, 2.6), small(S - 29.2, 2.65)],
        f = (s: number) => S - s
      wall([S, shallow], [joint, shallow], (run) => {
        brickFace(
          k,
          0,
          run,
          base,
          gabled(0, run, low, far),
          [
            w(f(39.6), 3, 3.92, 6.1),
            w(f(34.1), 3, 3.92, 6.1, 0.56),
            w(f(28.7), 2, 3.92, 6.1),
            w(f(39.6), 3, 0.8, 2.1),
            w(f(35.4), 2, 0.8, 2.1),
            w(f(32.8), 2, 0.8, 2.1),
            w(f(28.7), 2, 0.8, 2.1),
          ],
          { to: 9.4 }
        )
        for (const o of far) copedGable(k, o, 0.4)
        plinth(k, 0, run, base)
        course(k, 0, run, 2.8, dressing, 0.08, 0.12)
        for (const s of [37.1, 31.9]) pipe(k, f(s), base + 0.6, 6)
      })
      wall([S, 0], [S, shallow], (run) => {
        const pairs = [2.6, 9.4].flatMap((x) => [w(x, 2, 4, 6.05), w(x, 2, 0.9, 2.2)])
        brickFace(k, 0, run, base, low, pairs, { to: 6 })
        plinth(k, 0, run, base)
        course(k, 0, run, 2.83, dressing, 0.08, 0.12)
        k.box(run / 2, low - 0.02, 0.1, run, 0.14, 0.24, 'enamel:#2c3338')
      })

      // Its roofs: two ranges behind the gables and the wing across their end.
      const peak = 9.72,
        gutter = 6.32,
        dip = 6.95,
        wing = 39.8
      tiles(k, [
        [at(joint, gutter, 0.05), at(wing, gutter, 0.05), at(wing, peak, 3.3), at(joint, peak, 3.3)],
        [at(wing, dip, 6.35), at(joint, dip, 6.35), at(joint, peak, 3.3), at(wing, peak, 3.3)],
        [at(joint, dip, 6.35), at(wing, dip, 6.35), at(wing, peak, 9.2), at(joint, peak, 9.2)],
        [
          at(wing, gutter, shallow - 0.05),
          at(joint, gutter, shallow - 0.05),
          at(joint, peak, 9.2),
          at(wing, peak, 9.2),
        ],
        [
          at(37.4, gutter, shallow - 0.2),
          at(37.4, gutter, 0.2),
          at(wing, peak + 0.02, 0.2),
          at(wing, peak + 0.02, shallow - 0.2),
        ],
        [
          at(S + 0.12, gutter - 0.1, 0.2),
          at(S + 0.12, gutter - 0.1, shallow - 0.2),
          at(wing, peak + 0.02, shallow - 0.2),
          at(wing, peak + 0.02, 0.2),
        ],
      ])
      ridge(k, at(joint, peak, 3.3), at(wing, peak, 3.3))
      ridge(k, at(joint, peak, 9.2), at(wing, peak, 9.2))
      ridge(k, at(wing, peak + 0.02, 0.3), at(wing, peak + 0.02, shallow - 0.3))
      const rise = peak - gutter
      for (const o of near.slice(0, 2))
        gableRoof(k, o, 0, 1, (h) => Math.min(3.3, 0.05 + ((h - gutter) * 3.25) / rise))
      for (const o of far.slice(1))
        gableRoof(k, { ...o, x: S - o.x }, shallow, -1, (h) =>
          Math.max(9.2, shallow - 0.05 - ((h - gutter) * 3) / rise)
        )

      // Chimneys.
      chimneys(k, 3.7, -6.9, 8.6, 16.9, pair)
      chimneys(k, 15.3, -3.9, 11.6, 17.3, pair)
      chimneys(k, 25, -3.9, 11.6, 17.1, square)
      chimneys(k, 15.4, -9.9, 11.6, 17, row3)
      chimneys(k, 18.6, -9.9, 11.6, 15.3, pair)
      chimneys(k, 24.95, -9.9, 11.6, 17.4, square)
      chimneys(k, 38.3, -9.1, 8.2, 13.2, row3)
      chimneys(k, 37, -3.3, 8.6, 11.3, pair)
    })
    return true
  },
} satisfies BuildingDetail
