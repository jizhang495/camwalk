import type { Vec2 } from '../../geo'
import { cover, oriel, pipe, rect, side, stairs, type Side, type Stair } from '../regional/beaulandsFlats'
import type { Plane } from '../regional/homePlan'
import { frameOn, onPlan } from '../regional/planBlocks'
import type { BuildingDetail } from './types'

// Flats 29 to 37 Beaulands Close: nine flats on three floors in five short
// arms, each with a roof of its own in one shallow slope. The plan is that of
// the west block (w191209734) without its lower wing, so the same helper builds
// it. See regional/beaulandsFlats.ts for the pictures. The road picture of 2026
// shows its north arm from the west, with one window on each floor. Heights and
// slopes come from the 2019 survey, which lies about a metre west of the outline.
// The places of the other windows, the open stairs and the lead window are an
// estimate from the same walls of the sister blocks. The mapped path ends in the
// north recess.
//
// U runs along the wall towards Beaulands Close from the recess to the east
// end, V to the north.
const north: Plane = [0, -0.39, 7.8],
  /** The two ends of the long ridge fall to the south at their own slope. */
  east: Plane[] = [north, [0, 0.36, 10.79]],
  west: Plane[] = [north, [0, 0.335, 10.994]]
/** The south arm: a rake up from the west, a small step, and a rake down to the east. */
const up: Plane = [0.345, 0, 9.441],
  down: Plane = [-0.36, 0, 9.157]
const tower: Plane = [0.36, 0, 10.82]
const at = ([a, b, c]: Plane, u: number, v: number) => a * u + b * v + c
// Lines of the outline.
const [w0, w1, w2, w3, w4] = [-12.16, -8.22, -7.78, -4.12, -3.67],
  [e1, e2, e3] = [3.6, 6.94, 8.45],
  mid = -0.12
const [n1, n2, back] = [0.49, -3.63, -3.42]
const [s1, s2, s3, s4, s5, s6] = [-4.66, -7.53, -7.78, -9.6, -12.1, -13.8]

const outside: Side[] = [
  // The west arm.
  {
    from: [w0, n2],
    to: [w0, s3],
    under: west,
    floors: 3,
    lights: [
      [1.3, 'slot'],
      [2.75, 'pane'],
    ],
  },
  { from: [w0, s3], to: [w1, s3], under: at(west[1], 0, s3), floors: 3, gutter: true, lights: [[2, 'wide']] },
  { from: [w1, s3], to: [w1, s4], under: west, floors: 3, lights: [['right', 'return']] },
  {
    from: [w1, s4],
    to: [w3, s4],
    under: at(west[1], 0, s4),
    floors: 3,
    gutter: true,
    lights: [
      ['left', 'corner'],
      [2.95, 'pane', '01'],
    ],
  },
  // The south arm in two steps.
  {
    from: [w3, s4],
    to: [w3, s5],
    under: at(up, w3, 0),
    floors: 3,
    gutter: true,
    lights: [
      ['right', 'return'],
      [1.05, 'slot'],
    ],
  },
  {
    from: [w3, s5],
    to: [mid, s5],
    under: [up],
    floors: 3,
    lights: [
      ['left', 'corner'],
      [3, 'slot'],
    ],
  },
  { from: [mid, s5], to: [mid, s6], under: at(down, mid, 0), floors: 3 },
  {
    from: [mid, s6],
    to: [e1, s6],
    under: [down],
    floors: 3,
    lights: [
      [1.15, 'pane', '02'],
      [2.55, 'slot', '02'],
      [0.75, 'slot', '1'],
      [2.25, 'pane', '1'],
    ],
  },
  {
    from: [e1, s6],
    to: [e1, s2],
    under: at(down, e1, 0),
    floors: 3,
    gutter: true,
    lights: [
      [1.7, 'slot'],
      [4.5, 'pane'],
    ],
  },
  // The east arm.
  { from: [e1, s2], to: [e2, s2], under: at(east[1], 0, s2), floors: 3, gutter: true, lights: [[1.7, 'wide']] },
  { from: [e2, s2], to: [e2, s1], under: east, floors: 3, lights: [[1.4, 'slot']] },
  { from: [e2, s1], to: [e3, s1], under: at(east[1], 0, s1), floors: 3 },
  {
    from: [e3, s1],
    to: [e3, 0],
    under: east,
    floors: 3,
    lights: [
      [1.3, 'slot'],
      [3.3, 'pane'],
    ],
  },
  {
    from: [e3, 0],
    to: [0, 0],
    under: north[2],
    floors: 3,
    gutter: true,
    lights: [
      [7.1, 'pane'],
      [4.85, 'high', '02'],
      [5, 'slot', '1'],
    ],
  },
  // The recess with the stairs, and the north arm.
  { from: [0, 0], to: [0, back], under: east, floors: 3 },
  { from: [0, back], to: [w4, back], under: at(north, 0, back), floors: 3, boarded: 8.42 },
  { from: [w4, back], to: [w4, n1], under: at(tower, w4, 0), floors: 3 },
  {
    from: [w4, n1],
    to: [w2, n1],
    under: [tower],
    floors: 3,
    lights: [[1.95, 'pane']],
  },
  { from: [w2, n1], to: [w2, n2], under: at(tower, w2, 0), floors: 3, gutter: true, lights: [[1.5, 'pane']] },
  {
    from: [w2, n2],
    to: [w0, n2],
    under: at(north, 0, n2),
    floors: 3,
    boarded: 8.55,
    lights: [
      [1.4, 'pane'],
      [3.1, 'slot'],
    ],
  },
]
const ridge = { east: -3.99, west: -4.405 }
/** Brick which stands on a lower roof beside it. */
const above: Side[] = [
  { from: [mid, s5], to: [mid, -4.76], under: at(up, mid, 0), floors: 0, foot: 9 },
  { from: [mid, -4.76], to: [mid, back], under: west, floors: 0, foot: 8.9 },
  { from: [w4, ridge.west], to: [w4, back], under: at(tower, w4, 0), floors: 0, foot: 8.9 },
  { from: [w4, n2], to: [w2, n2], under: at(north, 0, n2), floors: 0, foot: 7.8, boarded: 9.1 },
]
export const walls = [...outside, ...above]
export const recess: Stair = {
  from: [0, 0],
  to: [w4, 0],
  depth: -back,
  flight: 1.5,
  hand: 'left',
  floors: 3,
  hood: [8.25, 7.5],
}
export const origin: [Vec2, Vec2] = [
  [1006.8, -817.5],
  [1015.2, -816.6],
]

const lip = 0.06
const block: BuildingDetail = {
  id: 'w93136311',
  name: 'Flats 29 to 37 Beaulands Close',
  aliases: ['Beaulands Close flats, east block'],
  view: [1008.5, -827.4, 1003.6, -818.2, 4.6],
  mass(k, b) {
    onPlan(k, b, frameOn(...origin), 5, (bed) => {
      for (const s of walls) side(bed, s)
      cover(
        bed,
        rect(mid, e3 + lip, s1 - lip, lip),
        east,
        [
          [
            [e3, s1],
            [e3, 0],
          ],
        ],
        [
          [mid, ridge.east],
          [e3 + 0.04, ridge.east],
        ]
      )
      cover(
        bed,
        rect(mid, e2 + lip, s2 - lip, s1 - lip),
        [east[1]],
        [
          [
            [e2, s2],
            [e2, s1],
          ],
        ]
      )
      cover(
        bed,
        rect(w0 - lip, mid, s3 - lip, back + 0.02),
        west,
        [
          [
            [w0, n2],
            [w0, s3],
          ],
        ],
        [
          [w0 - 0.04, ridge.west],
          [mid, ridge.west],
        ]
      )
      // Both long slopes run on under the south arm until they lie below it.
      cover(bed, rect(mid, e1, s2 - 0.7, s2 - lip), [east[1]])
      cover(
        bed,
        rect(w1 - lip, mid, s4 - lip, s3 - lip),
        [west[1]],
        [
          [
            [w1, s3],
            [w1, s4],
          ],
        ]
      )
      cover(
        bed,
        rect(w3 - lip, mid, s5 - lip, ridge.west),
        [up],
        [
          [
            [w3, s5],
            [mid, s5],
          ],
        ]
      )
      cover(
        bed,
        rect(mid - lip, e1 + lip, s6 - lip, ridge.east),
        [down],
        [
          [
            [mid, s6],
            [e1, s6],
          ],
        ]
      )
      cover(
        bed,
        rect(w2 - lip, w4 + lip, ridge.west, n1 + lip),
        [tower],
        [
          [
            [w4, n1],
            [w2, n1],
          ],
        ]
      )
      stairs(bed, recess)
      oriel(bed, [w1, s4], [w3, s4], 2.95, 2, at(west[1], 0, s4))
      pipe(bed, [w1, s4], [w3, s4], 3.98, 7.6)
      pipe(bed, [w0, s3], [w1, s3], 0.2, 8.2)
      pipe(bed, [e1, s6], [e1, s2], 6.05, 7.7)
      pipe(bed, [e3, 0], [0, 0], 8.3, 7.65)
      pipe(bed, [w2, n1], [w2, n2], 3.95, 7.85)
      // Vents near the ridge.
      for (const [u, v] of [
        [5.4, -2.7],
        [-6.3, -5.7],
        [-10.4, -5.5],
        [1.9, -10],
      ])
        k.cyl(u, 9.1, -v, 0.06, 0.06, 0.7, '#7b7872', 8)
    })
    return true
  },
}
export default block
