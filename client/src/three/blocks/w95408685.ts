import type { Feature } from '../../geo'
import { foundationLevel, wallProfile } from '../foundations'
import { terrain, type Kit } from '../kit'
import { coat } from '../regional/homeFinish'
import {
  brickFace,
  casement,
  darkLead,
  downpipe,
  hole,
  iron,
  moulded,
  run,
  type UV,
} from '../regional/parkerBrick'
import { hostel } from '../regional/parkerCollegePlan'
import { cover } from '../regional/wallFrame'
import type { Point } from './botolphMasonry'
import type { BuildingDetail } from './types'

// Range beside the drive east of the Hostel, on the Parker Street edge of
// Emmanuel College. Its name, date and use are not verified. The red street
// wall with its brick coping and iron spikes is in two dated photographs:
// https://www.geograph.org.uk/photo/920953 (14 August 2008) and
// https://www.geograph.org.uk/photo/1257507 (17 February 2009).
// No photograph of the range behind it was found. Its heights, the long slope
// at the street end and the low annexe follow the 2022 surface. The brick,
// windows and doors are plain estimates.
const wallBrick = 'brick:#cdb7c4',
  body = 'brick:#cfc3c6',
  reveal = '#8a6a5e',
  frame = '#dcd8cc'
const slates = coat('slate:#6f7276')
// U and V are those of the Hostel: along the street from its east end, and back.
const N = 2.75,
  S = 38.1,
  /** Front of the two-storey part, and the foot of the slope before it. */
  tall = 14.2,
  low = 6.4
const eaves = 6.05,
  foot = 3.2,
  ridge = 6.62,
  street = 3.15
const both = [-1, 1]
// The side walls keep to the mapped lines, which leave the square and fit the 2022 surface.
/** Wall beside the drive. */
const west = (v: number) => -3.67 + ((v - 2.7) * 0.76) / 35.4
const east = (v: number) => -10.39 + ((v - 2.8) * 0.32) / 35.4
const roofAt = (v: number) =>
  v < low ? foot : Math.min(eaves, foot + ((v - low) * (eaves - foot)) / (tall - low))

/** Side wall between two depths, cut to the slope of the roof. */
function flank(k: Kit, south: boolean, v0: number, v1: number, base: number, windows: UV[], doors: number[]) {
  const u = (v: number) => (south ? west(v) : east(v))
  const ends: [UV, UV] = [
    [u(v0), v0],
    [u(v1), v1],
  ]
  if (!south) ends.reverse()
  run(k, ...ends, (w) => {
    const x = (v: number) => (south ? v - v0 : v1 - v)
    const holes = [
      ...windows.map(([v, sill]) => hole(x(v), 1.15, sill, sill + 1.3)),
      ...doors.map((v) => hole(x(v), 1, 0.3, 2.45, 0.16)),
    ]
    brickFace(k, 0, w, base, foot, body, holes, reveal)
    // Upper storey, then the triangle beside the slope.
    const t = Math.max(v0, tall),
      [a, b] = [x(t), x(v1)].sort((p, q) => p - q)
    brickFace(k, a, b, foot, eaves, body, holes, reveal)
    if (v0 <= low) {
      const p: Point = [x(low), foot, 0],
        q: Point = [x(tall), foot, 0],
        r: Point = [x(tall), eaves, 0]
      if (south) k.tri(p, q, r, body)
      else k.tri(q, p, r, body)
    }
    holes.forEach((o, i) => {
      if (i < windows.length) {
        casement(k, o, 2, 1, 2)
        k.box(o.x, o.sill - 0.05, 0.03, o.w + 0.16, 0.08, 0.14, 'portland:#b3ab9c')
      } else {
        k.box(o.x, 1.4, -0.14, o.w, 2.1, 0.06, '#3f4a45')
        k.box(o.x, 0.26, 0.1, o.w + 0.2, 0.1, 0.36, 'portland:#a39b8c')
        for (const s of both) k.box(o.x + s * (o.w / 2 - 0.03), 1.4, -0.08, 0.06, 2.1, 0.08, frame)
      }
      k.box(o.x, o.head + 0.11, 0.002, o.w + 0.24, 0.22, 0.02, moulded)
    })
    k.box((a + b) / 2, eaves + 0.02, 0.08, b - a, 0.09, 0.12, darkLead)
    for (const v of [16.4, 27.2, 37.6]) if (v > v0 && v < v1) downpipe(k, x(v), base, eaves - 0.3, false)
  })
}

function spikes(k: Kit, w: number, top: number) {
  const n = Math.round(w / 0.17)
  k.box(w / 2, top + 0.24, -0.1, w, 0.025, 0.025, iron)
  for (let i = 0; i < n; i++) {
    const x = ((i + 0.5) * w) / n
    k.box(x, top + 0.24, -0.1, 0.014, 0.36, 0.014, iron, i % 2 ? 0.5 : -0.5)
  }
  for (let i = 0; i <= Math.round(w / 1.6); i++)
    k.box((i * w) / Math.round(w / 1.6), top + 0.1, -0.1, 0.03, 0.32, 0.03, iron)
}

/** Street wall on three sides of the yard, with a coping of bricks on edge. */
function streetWall(k: Kit, base: number) {
  const height = street
  for (const [a, b] of [
    [
      [east(low), low],
      [east(N), N],
    ],
    [
      [east(N), N],
      [west(N), N],
    ],
    [
      [west(N), N],
      [west(low), low],
    ],
  ] as [UV, UV][])
    run(k, a, b, (w) => {
      brickFace(k, 0, w, base, height, wallBrick)
      // The inner face shows above the low roof behind it.
      k.box(w / 2, height - 0.12, -0.17, w, 0.3, 0.32, wallBrick)
      k.box(w / 2, height + 0.03, -0.15, w + 0.08, 0.07, 0.46, moulded)
      k.box(w / 2, height + 0.12, -0.15, w + 0.02, 0.12, 0.36, wallBrick)
      spikes(k, w, height + 0.14)
    })
}

function mass(k: Kit, site: Feature) {
  const [x, z] = hostel.origin,
    level = foundationLevel(site)
  let base = 0
  if (k.scope === 'district')
    base = Math.min(
      ...(
        [
          [east(N), N, west(N), N],
          [east(N), N, east(S), S],
          [west(N), N, west(S), S],
          [-14.8, 18.2, -14.8, 23.4],
        ] as const
      ).map(([a, b, c, d]) => wallProfile(hostel.at(a, b), hostel.at(c, d), level, -0.12).base)
    )
  k.at(x, 0, z, hostel.yaw, () => {
    streetWall(k, base)
    const upper = [17.6, 21, 24.4, 29.6, 33, 36.2]
    const rows = (skip: number[]): UV[] => [
      ...upper.map((v): UV => [v, 3.95]),
      ...upper.filter((v) => !skip.includes(v)).map((v): UV => [v, 1.15]),
    ]
    flank(k, true, low, S, base, [...rows([24.4]), [11.6, 1.15]], [24.4])
    flank(k, false, low, S, base, rows([21]), [])
    run(k, [west(S), S], [east(S), S], (w) => {
      const holes = [1.9, 5.3].flatMap((u) => [hole(u, 1.15, 1.15, 2.45), hole(u, 1.15, 3.95, 5.25)])
      brickFace(k, 0, w, base, eaves, body, holes, reveal)
      for (const o of holes) {
        casement(k, o, 2, 1, 2)
        k.box(o.x, o.sill - 0.05, 0.03, o.w + 0.16, 0.08, 0.14, 'portland:#b3ab9c')
      }
      k.box(w / 2, eaves + 0.02, 0.08, w, 0.09, 0.12, darkLead)
    })
    // Low roof behind the street wall, the long slope and the shallow roof.
    const plane = (points: Point[]) =>
      cover(
        k,
        points.map(([u, v, y]): Point => [u, y, -v]),
        slates
      )
    k.box(
      (west(N) + east(N)) / 2,
      foot - 0.08,
      -(N + 0.3 + low) / 2,
      west(N) - east(N) - 0.4,
      0.1,
      low - N - 0.3,
      darkLead
    )
    plane([
      [east(low) - 0.1, low, roofAt(low)],
      [west(low) + 0.1, low, roofAt(low)],
      [west(tall) + 0.1, tall, eaves],
      [east(tall) - 0.1, tall, eaves],
    ])
    const mid = (west(N) + east(N)) / 2
    for (const [u, t] of [
      [east(tall) - 0.12, east(S) - 0.12],
      [west(tall) + 0.12, west(S) + 0.12],
    ])
      plane([
        [u, tall, eaves],
        [t, S + 0.12, eaves],
        [mid, S - 3, ridge],
        [mid, tall + 2.4, ridge],
      ])
    for (const [v, r] of [
      [tall, tall + 2.4],
      [S + 0.12, S - 3],
    ])
      plane([
        [east(v) - 0.12, v, eaves],
        [west(v) + 0.12, v, eaves],
        [mid, r, ridge],
      ])
    k.box(mid, ridge + 0.02, -(tall + S - 0.6) / 2, 0.24, 0.09, S - tall - 5.4, '#6b6d6f')
    // Low annexe on the far side.
    const annexe: [UV, UV][] = [
      [
        [east(23.4), 23.4],
        [-14.8, 23.4],
      ],
      [
        [-14.8, 23.4],
        [-14.8, 18.2],
      ],
      [
        [-14.8, 18.2],
        [east(18.2), 18.2],
      ],
    ]
    for (const [a, b] of annexe)
      run(k, a, b, (w) => {
        brickFace(k, 0, w, base, 2.62, body)
        k.box(w / 2, 2.66, -0.06, w + 0.1, 0.1, 0.26, darkLead)
      })
    k.box((east(20.8) - 14.8) / 2, 2.62, -20.8, east(20.8) + 14.75, 0.08, 5.1, darkLead)
    if (k.scope === 'district')
      // Paving from the mapped footway back to the wall and the setts of the gate.
      terrain(k, () =>
        k.convexGround(
          [
            [east(N), -N],
            [east(N), -0.4],
            [-3.72, -0.4],
            [-3.72, -N],
          ],
          0.004,
          'flags:#d9d0c0'
        )
      )
  })
  return true
}

export default {
  id: 'w95408685',
  name: 'Range on the drive, Emmanuel College',
  partOf: 'w161131065',
  view: [622, -48.4, 616, -42.4, 2.4],
  mass,
} satisfies BuildingDetail
