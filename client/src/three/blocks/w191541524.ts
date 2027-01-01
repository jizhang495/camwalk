import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { pitch, plate, type Point } from '../regional/magdaleneRiver'
import { archId, axes, ways } from '../regional/quaysidePlan'
import { downpipe, leadDark, leaf, paveWay, pierced, slate, white, type Hole } from '../regional/quaysideParts'
import { bigCasement, framedGable, post, quatrefoil, rail, timber } from '../regional/quaysideTimber'
import { along } from '../regional/wallFrame'
import { bridgeWineBar, merchantSign } from '../regional/bridgeWineBar'
import type { BuildingDetail } from './types'

// The half-timbered corner between Quayside and Bridge Street, with a square
// cupola on its corner and a service way under the gabled wing beside it. The
// council's appraisal calls the framing work of the twentieth century on an
// older house.
// https://www.geograph.org.uk/photo/3854464 (27 October 2013)
// https://www.geograph.org.uk/photo/5224718 (18 June 2016)
// https://www.geograph.org.uk/photo/4357770 (10 January 2015)
// https://www.greatercambridgeplanning.org/media/ajqhfgg0/bridge-street.pdf
// Heights follow the 2022 lidar surface. The yard side is an estimate, and so
// is the depth of the strip of No. 30 that the map counts to this outline.
const panel = 'matte:#f0ede4',
  cream = 'matte:#e9dcbf',
  navy = 'enamel:#26313f',
  grey = 'matte:#c9d3d0',
  brick = 'stock:#cfc2a6',
  roofing = 'slate:#a2a4a8'
const at = (s: number, h: number, d: number): Point => [s, h, -d]
const rect = (l: number, b: number, r: number, t: number): Vec2[] => [
  [l, b],
  [r, b],
  [r, t],
  [l, t],
]
const sides = [-1, 1]
const { l, r, clear } = ways[archId]
const gable = { foot: 10.4, apex: 14 }

/** Two storeys of framing on one face of the corner house. */
function framing(k: Kit, w: number, windows: [x: number, w: number, lights: number][], posts: number[]) {
  plate(k, rect(0, 4.1, w, gable.foot + 0.05), [], panel)
  for (const [y, h] of [
    [4.22, 0.22],
    [4.86, 0.14],
    [6.72, 0.16],
    [7.66, 0.16],
    [9.42, 0.15],
    [10.02, 0.12],
    [10.42, 0.2],
  ])
    rail(k, 0, w, y, h)
  for (const x of posts) post(k, x, 4.2, gable.foot, 0.2, 0.034)
  // Short studs below the sills and above the heads.
  for (let x = 0.55; x < w - 0.3; x += 0.62) {
    post(k, x, 4.3, 4.8, 0.11)
    post(k, x, 9.48, 10.38, 0.11)
  }
  for (const [x, width, lights] of windows) {
    for (const sill of [5.08, 7.88]) {
      const h = sill < 6 ? 1.5 : 1.42
      bigCasement(k, x, sill, width, h, lights)
      for (const s of sides) post(k, x + s * (width / 2 + 0.14), sill - 0.15, sill + h + 0.15, 0.12)
    }
    const n = Math.max(1, Math.round(width / 1.05))
    for (let i = 0; i < n; i++) quatrefoil(k, x + (i - (n - 1) / 2) * 1.02, 7.19, 0.92)
  }
}

/** The two shop windows turn the corner. Both leaves stay closed, with rooms visible through the top lights. */
function shop(
  k: Kit,
  w: number,
  base: number,
  foot: number,
  parts: { l: number; r: number; bays: number }[],
  door: number,
  dw: number
) {
  const holes = parts.map((s): Hole => ({ x: (s.l + s.r) / 2, sill: foot + 0.5, w: s.r - s.l, h: 2.6 - foot }))
  holes.push({ x: door, w: dw, sill: foot, h: 3.1 - foot })
  pierced(k, rect(0, base, w, 4.15), holes, navy, 0.34)
  for (const s of parts) {
    const c = (s.l + s.r) / 2,
      run = s.r - s.l
    for (let i = 0; i <= s.bays; i++)
      k.box(s.l + (run * i) / s.bays, foot / 2 + 1.8, -0.05, 0.07, 2.6 - foot, 0.09, navy)
    k.box(c, 2.62, -0.05, run, 0.05, 0.07, navy)
    k.box(c, foot + 0.46, 0.03, run + 0.1, 0.08, 0.16, navy)
    k.box(c, foot + 0.22, 0.02, run - 0.1, 0.3, 0.05, 'enamel:#2e3b4b')
  }
  for (const { x, sill, w: span } of holes)
    plate(k, rect(x - span / 2, sill, x + span / 2, 3.1), [], 'plateGlass:#869696', -0.093)
  for (const side of sides)
    k.box(door + side * (dw / 2 - 0.039), (3.1 + foot) / 2, -0.021, 0.078, 3.1 - foot, 0.111, navy)
  k.box(door, foot + 0.186, -0.041, dw, 0.372, 0.074, navy)
  for (const y of [2.423, 3.049]) k.box(door, y, -0.043, dw, 0.098, 0.092, navy)
  k.box(door + dw * 0.367, 1.254, 0.033, 0.033, 0.367, 0.075, 'metal:#bd9c5b')
  k.box(w / 2, 3.62, 0.09, w + 0.16, 0.62, 0.2, navy)
  k.box(w / 2, 4.02, 0.16, w + 0.3, 0.14, 0.34, navy)
  k.box(w / 2, 3.24, 0.07, w + 0.1, 0.1, 0.18, navy)
}

const model: BuildingDetail = {
  id: archId,
  name: 'Bridge Street Archway House',
  aliases: ['Cambridge Wine Merchants, Bridge Street', 'Bridge Street Wine Bar', '31 Bridge Street'],
  view: [-49.3, -633.2, -35.4, -632, 6.4],
  wall: panel,
  roof: slate,
  eaves: gable.foot,
  mass(k, site) {
    const p = site.points
    if (p.length !== 11) return false
    const base = k.scope === 'building' ? -0.12 : -0.6
    const A = axes(p[8], p[9]),
      D = axes(p[10], p[0])

    // Archway wing: one wide gable in cream and black.
    along(k, p[8], p[9], (w) => {
      const low = 4.12,
        foot = 9.95,
        apex = 13.05,
        mid = w / 2
      plate(k, rect(0, base, l, low), [], brick)
      plate(k, rect(r, base, w, low), [], panel)
      plate(k, rect(l, clear, r, low), [], panel)
      k.box(0.42, 1.45, 0.03, 0.5, 2.9, 0.05, 'matte:#838d89')
      // White boarded beam. The height notice has no readable wording here.
      k.box(w / 2, clear + 0.36, 0.1, w - 0.1, 0.62, 0.22, '#e9e7df')
      k.box(w / 2, clear + 0.71, 0.14, w, 0.08, 0.32, '#dcd9cf')
      k.box(w / 2, clear + 0.36, 0.215, 2.5, 0.34, 0.02, '#f7f6f0')
      k.at(0, 0, 0.14, 0, () => {
        plate(k, rect(0, low, w, foot), [], cream)
        for (const [y, h] of [
          [low + 0.1, 0.22],
          [4.86, 0.14],
          [6.42, 0.14],
          [6.95, 0.14],
          [7.52, 0.14],
          [9.02, 0.14],
          [foot, 0.18],
        ])
          rail(k, 0, w, y, h)
        for (const x of [0.12, 0.72, mid, w - 0.72, w - 0.12]) post(k, x, low, foot, 0.17, 0.034)
        for (let x = 0.45; x < w - 0.3; x += 0.43) {
          if (Math.abs(x - mid) < 0.2) continue
          post(k, x, low + 0.1, 4.8, 0.1)
          post(k, x, 6.98, 7.5, 0.1)
          post(k, x, 9.05, foot, 0.1)
          if (Math.abs(x - 2.05) > 1.1 && Math.abs(x - (w - 2.05)) > 1.1) {
            post(k, x, 4.9, 6.4, 0.1)
            post(k, x, 7.55, 9, 0.1)
          }
        }
        for (const x of [2.05, w - 2.05])
          for (const sill of [5.02, 7.68]) bigCasement(k, x, sill, 2, 1.22, 4, 2)
        framedGable(k, 0, w, foot, apex, 0.42, cream, { skip: 0.7 })
        rail(k, 1.6, w - 1.6, 11.18, 0.13)
        bigCasement(k, mid, 10.12, 1.12, 0.92, 2, 2)
        for (const s of sides) post(k, mid + s * 0.72, foot, 11.9, 0.12)
        post(k, mid, 11.2, apex - 0.2, 0.12)
      })
      const o = 0.6,
        rise = (apex - foot) / mid
      for (const s of sides)
        pitch(
          k,
          [
            at(mid, apex + 0.2, -o),
            at(mid + s * (mid + 0.3), foot + 0.2 - 0.3 * rise, -o),
            at(mid + s * (mid + 0.3), foot + 0.2 - 0.3 * rise, 6.2),
            at(mid, apex + 0.2, 6.2),
          ],
          slate
        )
      k.box(mid, apex + 0.22, -2.8, 0.24, 0.09, 6.8, leadDark)
      paveWay(k, l, r, 5.95, 'flags:#bdb7ab', 0.5)
      // The way through: brick sides, a boarded ceiling on beams.
      along(k, [l, 0], [l + 0.04, -5.98], (run) =>
        plate(k, rect(0, base, run, clear), [], 'paintedStock:#e4ded0')
      )
      along(k, [r, -5.95], [r, 0], (run) => plate(k, rect(0, base, run, clear), [], 'stock:#c7b99c'))
      k.tri(at(l, clear, 0), at(l, clear, 6), at(r, clear, 6), '#b9b2a4')
      k.tri(at(l, clear, 0), at(r, clear, 6), at(r, clear, 0), '#b9b2a4')
      for (let d = 0.7; d < 6; d += 1.05) k.box((l + r) / 2, clear - 0.1, -d, r - l, 0.2, 0.16, timber)
      k.box((l + r) / 2, clear - 0.12, -3.3, 0.5, 0.08, 0.16, '!#ffeccb')
    })

    // Quayside face, with the door to the rooms above at its left end.
    along(k, p[9], p[10], (w) => {
      paveWay(k, 0, w + 0.6, 0.1, 'flags:#c9c3b7', 0.9)
      shop(k, w, base, 0.12, [{ l: 1.55, r: 5.595, bays: 3 }], 6.5, 1.106)
      merchantSign(k, w, true)
      k.box(0.72, 1.7, 0.03, 1.3, 3.4, 0.08, 'enamel:#2b468f')
      k.box(0.72, 1.18, 0.07, 0.86, 2.1, 0.06, '#e8e6de')
      k.box(0.72, 1.62, 0.105, 0.6, 0.9, 0.02, 'glass:#3d4a5a')
      k.box(0.72, 2.62, 0.07, 0.86, 0.46, 0.05, 'glass:#3d4a5a')
      k.box(0.72, 0.05, 0.16, 1.1, 0.16, 0.34, 'stone:#bdb5a5')
      // Glazed door on the corner, up one step.

      k.box(6.5, 0.2, 0.2, 1.4, 0.2, 0.44, 'stone:#c9c2b3')
      for (const s of sides) k.box(6.5 + s * 0.66, 1.7, 0.08, 0.18, 3, 0.1, navy)
      framing(
        k,
        w,
        [
          [1.85, 2.15, 3],
          [5.05, 2.25, 3],
        ],
        [0.1, 3.45, 6.6, w - 0.1]
      )
      framedGable(k, 0.1, 6.7, gable.foot, gable.apex, 0.56, panel)
      plate(k, rect(6.4, gable.foot - 0.1, w, gable.foot + 0.6), [], panel)
      downpipe(k, 0.02, 4.2, gable.foot, 'enamel:#2c5a4c', 0.1)
    })

    // Bridge Street face, under two smaller gables.
    const flank = D.local(p[2])
    along(k, p[10], p[0], (w) => {
      paveWay(k, 0, D.local(p[1])[0] - 0.3, 0.1, 'flags:#c9c3b7', 1.6)
      shop(
        k,
        w,
        base,
        0.3,
        [
          { l: 0.5, r: 3.1, bays: 3 },
          { l: 4.25, r: 6.4, bays: 2 },
        ],
        3.68,
        0.931
      )
      merchantSign(k, w, false)
      bridgeWineBar(k)
      k.box(3.68, 0.3, 0.16, 1, 0.14, 0.34, 'stone:#c9c2b3')
      framing(
        k,
        w,
        [
          [1.75, 1.85, 3],
          [3.72, 0.8, 1],
          [5.45, 1.6, 2],
        ],
        [0.1, 3, 4.4, w - 0.1]
      )
      for (const [a, b] of [
        [1.15, 3.85],
        [3.95, w - 0.05],
      ]) {
        framedGable(k, a, b, gable.foot, 12.9, 0.45, panel, { over: 0.2 })
        for (const s of sides)
          pitch(
            k,
            [
              at((a + b) / 2, 13.02, -0.36),
              at((a + b) / 2 + s * ((b - a) / 2 + 0.12), gable.foot - 0.1, -0.36),
              at((a + b) / 2 + s * ((b - a) / 2 + 0.12), gable.foot - 0.1, 0.4),
              at((a + b) / 2, 13.02, 3.1),
            ],
            roofing
          )
      }
      downpipe(k, w - 0.12, 4.2, gable.foot, 'enamel:#2c5a4c', 0.1)

      // Main roof with its ridge along the street, then the strip beside No. 30.
      const ridge = 4.38,
        far = 7.75
      pitch(
        k,
        [at(-0.4, 10.3, 0.05), at(w, 10.3, 0.05), at(w, gable.apex, ridge), at(-0.4, gable.apex, ridge)],
        roofing
      )
      pitch(
        k,
        [at(-0.4, gable.apex, ridge), at(w, gable.apex, ridge), at(w, 11.2, far), at(-0.4, 11.2, far)],
        roofing
      )
      k.box(w / 2, gable.apex + 0.03, -ridge, w + 0.8, 0.1, 0.24, leadDark)
      const end = flank[0],
        out = -1.4
      pitch(
        k,
        [at(w, 9.2, out - 0.2), at(end, 9.2, out - 0.2), at(end, 13.7, ridge), at(w, 13.7, ridge)],
        'slate:#a08672'
      )
      pitch(
        k,
        [at(w, 13.7, ridge), at(end, 13.7, ridge), at(end, 10.9, 9.1), at(w, 10.9, 9.1)],
        'slate:#a08672'
      )
      // Buff stack above the grey flank.
      k.box(w + 0.75, 13.1, -2.2, 0.95, 5.2, 1.9, 'stock:#c3b28c')
      k.box(w + 0.75, 15.5, -2.2, 1.15, 0.2, 2.1, 'stock:#b3a27d')
      for (const d of [1.6, 2.2, 2.8]) k.cyl(w + 0.75, 15.85, -d, 0.12, 0.14, 0.5, '#b06a4e', 8)

      // White cupola on the corner.
      const c = 0.62
      k.box(c, 12.2, -c, 1.24, 3.9, 1.24, panel)
      for (const s of sides)
        for (const t of sides) k.box(c + s * 0.57, 12.1, -c + t * 0.57, 0.14, 3.8, 0.14, timber)
      for (const y of [10.55, 11.95]) k.box(c, y, -c, 1.3, 0.15, 1.3, timber)
      k.box(c, 13.1, -c, 1.3, 2.05, 1.3, panel)
      k.box(c, 14.14, -c, 1.42, 0.08, 1.42, white)
      const cap = (s: number, t: number, e: number, y: number): Point => [c + s * e, y, -c + t * e]
      for (let i = 0; i < 4; i++) {
        const [a, b] = [
          [-1, 1],
          [1, 1],
          [1, -1],
          [-1, -1],
        ].flatMap((q, j, all) => (j === i ? [q, all[(j + 1) % 4]] : []))
        k.tri(cap(a[0], a[1], 0.92, 14.02), cap(b[0], b[1], 0.92, 14.02), cap(b[0], b[1], 0.6, 14.5), roofing)
        k.tri(cap(a[0], a[1], 0.92, 14.02), cap(b[0], b[1], 0.6, 14.5), cap(a[0], a[1], 0.6, 14.5), roofing)
        k.tri(cap(a[0], a[1], 0.6, 14.5), cap(b[0], b[1], 0.6, 14.5), [c, 16.7, -c], roofing)
        k.tri(cap(b[0], b[1], 0.92, 14.02), cap(a[0], a[1], 0.92, 14.02), [c, 14.02, -c], white)
      }
      k.cyl(c, 16.8, -c, 0.02, 0.05, 0.36, leadDark, 6)
    })

    // The pale flank and front corner of No. 30, which the map counts here. Its parapet runs on from there.
    along(k, p[0], p[1], (w) =>
      plate(
        k,
        [
          [0, base],
          [w, base],
          [w, 9.3],
          [0, 10.39],
        ],
        [],
        grey
      )
    )
    along(k, p[1], p[2], (w) => {
      plate(k, rect(0, base, w, 9.3), [], grey)
      k.box(w / 2, 9.26, 0.09, w, 0.2, 0.2, '#e4e6e0')
      k.box(w / 2, 6.6, 0.03, w, 0.1, 0.08, '#e4e6e0')
    })
    along(k, p[2], p[3], (w) =>
      plate(
        k,
        [
          [0, base],
          [w, base],
          [w, 10.9],
          [5.8, 13.7],
          [0, 9.3],
        ],
        [],
        brick,
        -0.03
      )
    )

    // Yard side: plain brick under a flat roof. Openings are estimates.
    const flat = 11.2
    const plain = (x: number, sill: number) => {
      k.box(x, sill + 0.65, 0, 1.12, 1.42, 0.05, white)
      for (const s of sides) leaf(k, x + s * 0.25, sill + 0.65, 0.03, 0.48, 1.3, 1, 3)
      k.box(x, sill - 0.08, 0.05, 1.2, 0.08, 0.14, 'stone:#bdb5a5')
    }
    along(k, p[3], p[4], (w) => {
      plate(k, rect(0, base, w, flat), [], brick)
      for (const x of [2, 5.2]) for (const y of [4.6, 7.8]) plain(x, y)
    })
    along(k, p[4], p[5], (w) => {
      plate(k, rect(0, base, w, flat), [], brick)
      for (const y of [1.2, 4.6, 7.8]) plain(w / 2, y)
    })
    along(k, p[5], p[6], (w) => plate(k, rect(0, base, w, flat), [], brick))
    along(k, p[6], p[7], (w) => {
      const s = A.local(p[6])[0],
        [a, b] = [s - r, s - l],
        joint = s - A.w
      plate(k, rect(0, base, a, clear), [], brick)
      plate(k, rect(b, base, w, clear), [], brick)
      plate(k, rect(0, clear, joint, flat), [], brick)
      plate(
        k,
        [
          [joint, clear],
          [w, clear],
          [w, 10.6],
          [joint + A.w / 2, 13.15],
          [joint, 9.95],
        ],
        [],
        brick
      )
      for (const y of [4.6, 7.8]) {
        plain(2.4, y)
        plain(joint + 1.9, y)
        plain(joint + 5, y)
      }
      k.box((a + b) / 2, clear + 0.14, 0.03, b - a + 0.4, 0.28, 0.12, timber)
      k.box(3.4, 1.05, 0.02, 1, 2.1, 0.08, 'enamel:#2f5a86')
    })
    const roof = [p[9], A.map([A.w, 5.95]), p[6], p[5], p[4], p[3], D.map([D.w, 7.9])]
    pitch(
      k,
      roof.map(([x, z]): Point => [x, flat - 0.03, z]),
      'metal:#8b9196'
    )
    // Wall between the flat roof and the gabled wing.
    along(k, p[9], A.map([A.w, 5.95]), (w) => plate(k, rect(0, 9.8, w, flat), [], brick))
    along(k, A.map([A.w, 5.95]), p[9], (w) => plate(k, rect(0, 9.8, w, flat), [], brick))

    return true
  },
}
export default model
