import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { lights, slab } from './boathouseParts'
import { ground, on } from './defrevilleParts'
import { coat, face, flat, panel, type Point } from './homeFinish'

// River elevation of w13989501, in metres along edge 3 and back into
// the building. The taller club room only occupies the first eight metres.
export const west = 8.04,
  east = 26.46,
  gallery = 3.88,
  slip = -0.16
export const buff = coat('gault:#a08249:#917a5a:0.94')
export const iron = 'enamel:#272629'
const width = 31.069,
  length = 23.33,
  shed = 2.65,
  hall = 7.95
const roof = flat('ribbedMetal:#7d7872')
const returnBrick = coat('gault:#917047:#8b7457:0.9')
const threshold = 'castConcrete:#5e4f3b'

// Environment Agency 1 m cross sections, 10–21 m behind the front.
// Two shallow shoulders flank three steeper pitches on the long hall.
const profile: Vec2[] = [
  [0, 3.37],
  [3.08, 2.99],
  [west, 4.04],
  [10.22, 5.04],
  [13.84, 3.51],
  [17.54, 5.12],
  [21.12, 3.52],
  [24.68, 5.1],
  [east, 4.18],
  [width, 3.14],
]

function shell(k: Kit) {
  // Retain a high window band on the unphotographed sides and rear.
  // End it just below the lowest trough of the irregular roof.
  function wall(a: Vec2, b: Vec2) {
    on(k, a, b, (w) => {
      panel(k, 0, w, -0.24, 2.07, 0, returnBrick)
      panel(k, 0, 0.61, 2.07, 2.54, 0, returnBrick)
      panel(k, w - 0.61, w, 2.07, 2.54, 0, returnBrick)
      lights(k, w / 2, 2.07, 2.54, w - 1.22, [Math.ceil(w / 3.8), 1], iron, { z: 0, bar: 0.094 })
    })
  }
  wall([width, length], [0, length])
  wall([0, length], [0, shed])
  wall([width, shed], [width, length])
  on(k, [0, length], [0, shed], (w) => panel(k, 0, w, 2.54, 3.37, 0, returnBrick))
  on(k, [width, shed], [width, length], (w) => panel(k, 0, w, 2.54, 3.14, 0, returnBrick))

  for (let i = 1; i < profile.length; i++) {
    const [a, low] = profile[i - 1],
      [b, high] = profile[i]
    const wing = b <= west || a >= east
    const start = wing ? shed : hall
    const span = Math.hypot(b - a, high - low),
      run = length - start
    face(
      k,
      [
        [a, low, -start],
        [b, high, -start],
        [b, high, -length],
        [a, low, -length],
      ],
      roof,
      [
        [0, 0],
        [span, 0],
        [span, run],
        [0, run],
      ]
    )
    face(
      k,
      [
        [b, 2.54, -length],
        [a, 2.54, -length],
        [a, low, -length],
        [b, high, -length],
      ],
      returnBrick,
      [
        [b, 2.54],
        [a, 2.54],
        [a, low],
        [b, high],
      ]
    )
    if (wing) {
      face(
        k,
        [
          [a, 2.4, -shed],
          [b, 2.4, -shed],
          [b, high, -shed],
          [a, low, -shed],
        ],
        returnBrick,
        [
          [a, 2.4],
          [b, 2.4],
          [b, high],
          [a, low],
        ]
      )
      k.box(
        (a + b) / 2,
        (low + high) / 2 - 0.047,
        -shed + 0.042,
        span,
        0.115,
        0.106,
        iron,
        0,
        0,
        Math.atan2(high - low, b - a)
      )
    } else {
      // Close only the exposed part of the back of the club room.
      face(
        k,
        [
          [b, high, -hall],
          [a, low, -hall],
          [a, 6.76, -hall],
          [b, 6.76, -hall],
        ],
        buff,
        [
          [b, high],
          [a, low],
          [a, 6.76],
          [b, 6.76],
        ]
      )
      if (high > 5) k.box(b, high, -(hall + length) / 2, 0.146, 0.086, length - hall, iron)
    }
  }
  // The steps are in front of the low roofs, beside the end walls.
  on(k, [west, shed], [west, 0.12], (w) => panel(k, 0, w, -0.24, gallery - 0.16, 0, returnBrick))
  on(k, [east, 0.12], [east, shed], (w) => panel(k, 0, w, -0.24, gallery - 0.16, 0, returnBrick))
  on(k, [west, hall], [west, shed], (w) => panel(k, 0, w, 4.04, 6.76, 0, buff))
  on(k, [east, shed], [east, hall], (w) => panel(k, 0, w, 4.18, 6.76, 0, buff))
}

// Fold each leaf in depth. All facets take their colour from the same
// finish, with some darkening on every other return in the deep pleats.
export function folding(k: Kit, a: number, b: number, depth: number, top: number, side = false) {
  const n = Math.max(6, 2 * Math.round((b - a) / 0.54))
  const points = Array.from(
    { length: n + 1 },
    (_, i): Vec2 => [a + ((b - a) * i) / n, -depth - (i % 2 ? 0.27 : 0.095)]
  )
  for (let i = 0; i < n; i++) {
    const [x, z] = points[i],
      [u, v] = points[i + 1]
    const w = Math.hypot(u - x, v - z)
    face(
      k,
      [
        [x, -0.14, z],
        [u, -0.14, v],
        [u, top, v],
        [x, top, z],
      ],
      flat('metal:#acb9bd', (side ? 0.56 : 1) * (i % 2 ? 0.8 : 1)),
      [
        [0, -0.14],
        [w, -0.14],
        [w, top],
        [0, top],
      ],
      [0.85, 0.85, 1.05, 1.05]
    )
  }
  for (const x of [a, b]) k.box(x, top / 2 - 0.075, -depth - 0.136, 0.085, top + 0.15, 0.285, iron)
  k.box((a + b) / 2, top - 0.014, -depth - 0.13, b - a, 0.065, 0.278, iron)
}

// The outside apron meets the mapped wall line. Only the recessed
// thresholds and the landings inside the footprint are drawn here.
export function sill(k: Kit, left: number, right: number, depth: number) {
  if (k.scope === 'district')
    k.at(0, -slip, 0, 0, () =>
      ground(
        k,
        [
          [left, 0],
          [right, 0],
          [right, depth],
          [left, depth],
        ],
        threshold,
        -0.027
      )
    )
  else slab(k, [left, right], [0, depth], 0, 0.08, threshold)
}

export function returns(k: Kit, grade: (u: number, v: number) => number) {
  shell(k)
  // Only the inboard jambs of the low boat stores are clearly visible.
  for (const [l, a, b, r] of [
    [0, 1.63, 5.63, west],
    [east, 28.91, 30.89, width],
  ]) {
    panel(k, l, a, -0.24, 2.4, -shed, returnBrick, 0, 0.73, 0.93)
    panel(k, b, r, -0.24, 2.4, -shed, returnBrick, 0, 0.73, 0.93)
    folding(k, a, b, shed, 2.4, true)
    sill(k, l, r, shed)
    if (k.scope === 'district')
      k.at(0, -slip, 0, 0, () =>
        ground(
          k,
          [
            [a, shed],
            [b, shed],
            [b, shed + 0.3],
            [a, shed + 0.3],
          ],
          threshold,
          -0.027
        )
      )
  }
  stair(k, 6.31, 1, grade(6.31, 1.36) - 0.03)
  stair(k, 28.34, -1, grade(28.34, 1.36) - 0.03)
}

// Both views show solid concrete winders below fine iron balusters.
// Mirror the turn so that the last riser meets the inner half landing.
function stair(k: Kit, x: number, side: number, foot: number) {
  const concrete = 'castConcrete:#a8906c'
  const n = 20
  const point = (i: number, y: number, r = 1.24): Point => {
    const angle = Math.PI / 2 - (2 * Math.PI * i) / n
    return [x + side * r * Math.cos(angle), y, -1.36 - r * Math.sin(angle)]
  }
  function quad(a: Point, b: Point, c: Point, d: Point) {
    const [p, q] = side > 0 ? [b, d] : [d, b]
    k.tri(a, p, c, concrete)
    k.tri(a, c, q, concrete)
  }
  k.cyl(x, (foot + 5.01) / 2, -1.36, 0.157, 0.157, 5.17 - foot, concrete, 12)
  slab(k, side > 0 ? [x, west] : [east, x], [0.12, shed], gallery, 0.16, iron)
  for (let i = 0; i < n; i++) {
    const j = i + 1
    const low = foot + ((gallery - foot) * i) / n
    const top = foot + ((gallery - foot) * j) / n
    const a = point(i, top, 0.15),
      b = point(j, top, 0.15)
    const c = point(j, top),
      d = point(i, top)
    const start = point(i, low - 0.077),
      end = point(j, top - 0.077)
    quad(a, b, c, d)
    quad(point(i, low, 0.15), a, d, point(i, low))
    quad(start, d, c, end)
    quad(point(i, low - 0.077, 0.15), start, end, point(j, top - 0.077, 0.15))
    const [u, , z] = point(i, low)
    k.box(u, top + 0.375, z, 0.023, 0.8, 0.023, iron)
    k.rod(...point(i, low + 0.964), ...point(j, top + 0.964), 0.018, iron, 5)
  }
  k.box(x, gallery + 0.48, -2.6, 0.03, 0.967, 0.03, iron)
  for (const y of [4.15, 4.39, 4.63]) k.box(x, y, -0.74, 0.05, 0.132, 1.24, '#47332b')
}
