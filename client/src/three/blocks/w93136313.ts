import type { Vec2 } from '../../geo'
import { cover, doorOn, flight, pipe, rect, side, type Flight, type Side } from '../regional/beaulandsFlats'
import type { Plane } from '../regional/homePlan'
import { frameOn, onPlan } from '../regional/planBlocks'
import type { BuildingDetail } from './types'

// The long block of flats at the east end of Beaulands Close, on two floors
// round two sides of the lawn. The pictures of No. 40 in
// https://www.rightmove.co.uk/properties/149047016 (listed June 2025, for looking
// only) show the north end with its stairs and the whole west side: raked ends,
// windows round the corners, a red course over both floors and white boards
// where one roof stands above the next. Slopes come from the 2019 survey, which
// lies about a metre west of the outline. The east and south windows and the
// stairs of the south entrance, where the mapped path ends, are an estimate.
//
// U runs along the north wall from the lawn to the path, V to the north.
const north: Plane = [0, -0.385, 5.22],
  court: Plane = [0, 0.35, 8.25],
  /** The long arm: a lower slope to the lawn and a higher one to the east. */
  lawn: Plane = [0.33, 0, 4.053],
  path: Plane = [-0.4, 0, 10.148],
  /** The south arm, in the same way. */
  inner: Plane = [0, -0.33, -0.317],
  river: Plane = [0, 0.335, 14.02],
  /** The arm at the very end rises to the east, and a low hip closes the roofs before it. */
  end: Plane = [0.41, 0, 4.11],
  hip: Plane = [-0.5, 0, 10.035]
const at = ([a, b, c]: Plane, u: number, v: number) => a * u + b * v + c
const [w0, w1, w2, w3, w4, w5, w6] = [0, 1.7, 4.48, 3.68, 1.31, -1.21, 3.17],
  [e1, e2, e3, e4] = [9.47, 11.6, 8.95, 7.87],
  crown = 7.87
const [v1, v2, v3, v4, v5, v6, v7] = [-4.64, -7.46, -13.6, -17.8, -20.96, -26.3, -29.53],
  [n1, n2, n3] = [-5.21, -18.1, -25.65]

const outside: Side[] = [
  // The raked end and the west side, seen on the pictures.
  {
    from: [w0, 0],
    to: [w0, v1],
    under: [north],
    floors: 2,
    lights: [
      [1.2, 'slot', '1'],
      [2.85, 'pane', '1'],
      [1.6, 'pane', '0'],
      [3.15, 'slot', '0'],
    ],
  },
  { from: [w0, v1], to: [w1, v1], under: at(north, 0, v1), floors: 2 },
  { from: [w1, v1], to: [w1, v2], under: [court], floors: 2, lights: [['right', 'corner']] },
  {
    from: [w1, v2],
    to: [w2, v2],
    under: at(court, 0, v2),
    floors: 2,
    gutter: true,
    lights: [['left', 'return']],
  },
  {
    from: [w2, v2],
    to: [w2, v3],
    under: at(lawn, w2, 0),
    floors: 2,
    gutter: true,
    lights: [
      [1, 'slot', '1'],
      [1.7, 'wide', '0'],
      [4.4, 'wide', '1'],
      [5, 'slot', '0'],
    ],
  },
  { from: [w2, v3], to: [w3, v3], under: [lawn], floors: 2 },
  {
    from: [w3, v3],
    to: [w3, v4],
    under: at(lawn, w3, 0),
    floors: 2,
    gutter: true,
    lights: [
      [1.4, 'wide', '1'],
      [3.6, 'slot', '1'],
      [0.9, 'slot', '0'],
      [2.9, 'wide', '0'],
    ],
  },
  {
    from: [w3, v4],
    to: [w4, v4],
    under: at(inner, 0, v4),
    floors: 2,
    gutter: true,
    lights: [['right', 'return']],
  },
  { from: [w4, v4], to: [w4, v5], under: [inner], floors: 2, lights: [['left', 'corner']] },
  { from: [w4, v5], to: [w5, v5], under: at(river, 0, v5), floors: 2, lights: [[1.4, 'pane']] },
  {
    from: [w5, v5],
    to: [w5, v6],
    under: [river],
    floors: 2,
    lights: [
      [1.5, 'pane'],
      [3.4, 'slot'],
    ],
  },
  // The end towards the boathouses.
  { from: [w5, v6], to: [w6, v6], under: at(river, 0, v6), floors: 2, gutter: true, lights: [[2.3, 'wide']] },
  { from: [w6, v6], to: [w6, v7], under: at(end, w6, 0), floors: 2, gutter: true, lights: [[1.6, 'slot']] },
  {
    from: [w6, v7],
    to: [e4, v7],
    under: [end],
    floors: 2,
    lights: [
      [1.4, 'pane'],
      [3.2, 'slot'],
    ],
  },
  { from: [e4, v7], to: [e4, n3], under: at(end, e4, 0), floors: 2, lights: [[2, 'pane']] },
  // The side of the path with its two entrances.
  { from: [e4, n3], to: [e3, n3], under: at(river, 0, n3), floors: 2 },
  {
    from: [e3, n3],
    to: [e3, n2],
    under: [river, hip],
    floors: 2,
    lights: [
      [1.2, 'slot'],
      [3, 'pane'],
    ],
  },
  { from: [e3, n2], to: [e2, n2], under: [path], floors: 2 },
  {
    from: [e2, n2],
    to: [e2, n1],
    under: at(path, e2, 0),
    floors: 2,
    gutter: true,
    lights: [
      [1.4, 'pane'],
      [3.2, 'slot'],
      [5.6, 'wide'],
      [8, 'slot'],
      [9.9, 'pane'],
      [11.8, 'slot'],
    ],
  },
  { from: [e2, n1], to: [e1, n1], under: [path], floors: 2 },
  { from: [e1, n1], to: [e1, v1], under: at(path, e1, 0), floors: 2 },
  { from: [e1, v1], to: [e1, 0], under: [north], floors: 2 },
  {
    from: [e1, 0],
    to: [w0, 0],
    under: north[2],
    floors: 2,
    gutter: true,
    lights: [
      [1.4, 'pane'],
      [3.2, 'slot'],
    ],
  },
]
/** White boards where one roof stands above the next. */
const above: Side[] = [
  { from: [w1, v1], to: [crown, v1], under: at(north, 0, v1), floors: 0, foot: 6.45, boarded: 6.6 },
  { from: [crown, v1], to: [e1, v1], under: at(north, 0, v1), floors: 0, foot: 6.3 },
  { from: [crown, v1], to: [crown, n2], under: at(path, crown, 0), floors: 0, foot: 6.5, boarded: 6.62 },
  { from: [crown, n2], to: [e3, n2], under: [path], floors: 0, foot: 5.5 },
  { from: [6.05, v5], to: [w4, v5], under: at(river, 0, v5), floors: 0, foot: 6.45, boarded: 6.58 },
  { from: [e4, n3], to: [3.4, n3], under: [end], floors: 0, foot: 5.35 },
]
export const walls = [...outside, ...above]
/** The stairs rise in the open, one at each entrance. */
export const flights: Flight[] = [
  {
    foot: [10.98, 0.2],
    head: [10.98, -3.6],
    wide: 1.1,
    landing: [e1 + 0.02, e2, n1 + 0.02, -3.6],
    guards: [
      [
        [e1 + 0.06, -3.62],
        [10.4, -3.62],
      ],
      [
        [e2 - 0.05, -3.62],
        [e2 - 0.05, n1 + 0.08],
      ],
    ],
    posts: [
      [e2 - 0.08, -3.68],
      [e1 + 0.1, -3.68],
    ],
  },
  {
    foot: [9.75, -24.9],
    head: [9.75, -21.1],
    wide: 1.1,
    landing: [e3 + 0.02, 10.4, -21.1, n2 - 0.02],
    guards: [
      [
        [10.35, -21.08],
        [10.35, n2 - 0.06],
      ],
    ],
    posts: [
      [10.32, -21.02],
      [10.32, n2 - 0.1],
    ],
  },
]
export const origin: [Vec2, Vec2] = [
  [1020.1, -810.5],
  [1029.5, -809.5],
]

const lip = 0.06
const block: BuildingDetail = {
  id: 'w93136313',
  name: 'Beaulands Close flats, east block',
  view: [1007.4, -795.6, 1022.4, -803.4, 3],
  mass(k, b) {
    onPlan(k, b, frameOn(...origin), 5, (bed) => {
      for (const s of walls) side(bed, s)
      const verge = (p: Vec2, q: Vec2): [Vec2, Vec2] => [p, q]
      cover(
        bed,
        rect(w0 - lip, e1 + lip, v1 - lip, lip),
        [north],
        [verge([w0, 0], [w0, v1]), verge([e1, v1], [e1, 0])],
        [
          [w0 - 0.04, v1],
          [e1 + 0.04, v1],
        ]
      )
      cover(bed, rect(w1 - lip, crown, v2 - lip, v1 - lip), [court], [verge([w1, v1], [w1, v2])])
      cover(bed, rect(w2 - lip, crown, v3, v1 - lip), [lawn])
      cover(bed, rect(w3 - lip, crown, n2, v3), [lawn], [verge([w2, v3], [w3, v3])])
      cover(
        bed,
        rect(crown, e2 + lip, n2 - lip, v1),
        [path],
        [verge([crown, n2], [e2, n2]), verge([e2, n1], [e1, n1])],
        [
          [crown, v1],
          [crown, n2 - 0.04],
        ]
      )
      // The roofs of the south arm end in a low hip to the east.
      cover(bed, rect(w3 - lip, e3 + lip, v5, n2), [lawn, hip])
      cover(bed, rect(w4 - lip, e3 + lip, v5, v4 + lip), [inner, hip], [verge([w4, v4], [w4, v5])])
      cover(
        bed,
        rect(w5 - lip, e4, v6 - lip, v5 + lip),
        [river, hip],
        [verge([w5, v5], [w5, v6])],
        [
          [w5 - 0.04, v5],
          [6.05, v5],
        ]
      )
      cover(bed, rect(e4, e3 + lip, n3 - lip, v5 + lip), [river, hip])
      cover(bed, rect(w6 - lip, e4 + lip, v7 - lip, n3 + lip), [end], [verge([w6, v7], [e4, v7])])
      for (const f of flights) flight(bed, f)
      for (const floor of [0, 1]) {
        doorOn(bed, [e2, n1], [e1, n1], 1.5, floor)
        doorOn(bed, [e1, n1], [e1, 0], floor ? 0.85 : 3.4, floor)
        doorOn(bed, [e3, n3], [e3, n2], 5.4, floor)
        doorOn(bed, [e3, n3], [e3, n2], 6.8, floor)
      }
      pipe(bed, [e1, 0], [w0, 0], 9.2, 5)
      pipe(bed, [w1, v2], [w2, v2], 2.65, 5.4)
      pipe(bed, [w3, v3], [w3, v4], 4, 5.1)
      pipe(bed, [e2, n2], [e2, n1], 0.3, 5.3)
      pipe(bed, [w6, v6], [w6, v7], 0.2, 5.2)
      for (const [u, v, y] of [
        [6.2, -1.9, 6.1],
        [9.3, -9.4, 6.5],
        [2.4, -22.6, 6.6],
      ])
        k.cyl(u, y, -v, 0.06, 0.06, 0.7, '#7b7872', 8)
    })
    return true
  },
}
export default block
