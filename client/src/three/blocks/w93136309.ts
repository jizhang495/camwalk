import type { Vec2 } from '../../geo'
import { cover, oriel, pipe, rect, side, stairs, type Side, type Stair } from '../regional/beaulandsFlats'
import type { Plane } from '../regional/homePlan'
import { frameOn, heightAt, onPlan } from '../regional/planBlocks'
import type { BuildingDetail } from './types'

// The block of flats in the middle of Beaulands Close, on three floors. Its plan
// is that of its neighbour w93136311 in a mirror, turned to face the river path.
// Seen on agents' pictures, for looking only: the side towards the lawn on
// https://www.rightmove.co.uk/properties/159139523 (listed April 2025), and the
// stairs, the west side and the north end on
// https://www.rightmove.co.uk/properties/170761790 (listed 2 January 2026).
// Slopes and steps of the roofs come from the 2019 survey, which lies about a
// metre west of the outline. The windows of the south end are an estimate.
//
// U runs along the south wall from the river side to the lawn, V to the north.
const west: Plane = [0.43, 0, 8.62],
  east: Plane = [-0.29, 0, 9.97],
  /** The arm towards the lawn has its ridge across. */
  south: Plane = [0, 0.4, 6.11],
  north: Plane = [0, -0.4, 12.99]
const long = [west, east],
  cross = [south, north]
/** The north arm falls to the east, and the arm beside the recess to the north. */
const wing: Plane = [-0.4, 0, 11.052],
  tower: Plane = [0, -0.4, 14.536]
const [w0, w1, w2, w3, e1, e2, e3, e4] = [-0.51, 0, 3.38, 3.76, 7.65, 7.84, 9.94, 10.58],
  end = 12.55
const [s1, s2, s3, r1, r2, n1, n2, n3, top] = [-1.7, 0, 5.04, 8.83, 11.84, 13.36, 16.3, 16.75, 20.7],
  step = 8.23,
  ridge = 8.6
const at = ([a, b, c]: Plane, u: number, v: number) => a * u + b * v + c

const outside: Side[] = [
  // The south end, towards the boathouses.
  {
    from: [w1, r1],
    to: [w1, s2],
    under: at(west, w1, 0),
    floors: 3,
    gutter: true,
    lights: [
      [1.3, 'pane'],
      [3.6, 'high', '02'],
      [3.4, 'slot', '1'],
    ],
  },
  {
    from: [w1, s2],
    to: [w3, s2],
    under: long,
    floors: 3,
    lights: [
      [1.35, 'pane'],
      [2.95, 'slot'],
    ],
  },
  { from: [w3, s2], to: [w3, s1], under: at(east, w3, 0), floors: 3 },
  {
    from: [w3, s1],
    to: [e1, s1],
    under: [east],
    floors: 3,
    lights: [
      [1.1, 'slot'],
      ['right', 'corner'],
    ],
  },
  // The side of the lawn, seen on the picture.
  {
    from: [e1, s1],
    to: [e1, s3],
    under: at(east, e1, 0),
    floors: 3,
    gutter: true,
    lights: [
      ['left', 'return'],
      [5.7, 'slot'],
    ],
  },
  { from: [e1, s3], to: [e4, s3], under: at(south, 0, s3), floors: 3 },
  { from: [e4, s3], to: [e4, step], under: [south], floors: 3, lights: [[1.35, 'wide']] },
  { from: [e4, step], to: [end, step], under: at(south, 0, step), floors: 3 },
  {
    from: [end, step],
    to: [end, n1],
    under: cross,
    floors: 3,
    lights: [
      [1.8, 'pane', '02'],
      [3.6, 'slot', '02'],
      [1.45, 'slot', '1'],
      [3.3, 'pane', '1'],
    ],
  },
  { from: [end, n1], to: [e3, n1], under: at(north, 0, n1), floors: 3, gutter: true },
  {
    from: [e3, n1],
    to: [e3, n2],
    under: at(wing, e3, 0),
    floors: 3,
    gutter: true,
    lights: [[1.35, 'pane', '01']],
  },
  { from: [e3, n2], to: [e2, n2], under: [wing], floors: 2 },
  {
    from: [e2, n2],
    to: [e2, top],
    under: at(wing, e2, 0),
    floors: 3,
    gutter: true,
    lights: [['right', 'corner']],
  },
  // The end towards the road.
  { from: [e2, top], to: [w2, top], under: [wing], floors: 3, lights: [['left', 'return']] },
  { from: [w2, top], to: [w2, n3], under: at(wing, w2, 0), floors: 3, lights: [[2.7, 'slot']] },
  { from: [w2, n3], to: [w0, n3], under: at(tower, 0, n3), floors: 3, gutter: true, lights: [[2.7, 'slot']] },
  {
    from: [w0, n3],
    to: [w0, r2],
    under: [tower],
    floors: 3,
    lights: [[2.35, 'pane']],
  },
  // The recess with the stairs. It runs in below the edge which the map draws.
  { from: [w0, r2], to: [w2, r2], under: at(tower, 0, r2), floors: 3 },
  { from: [w2, r2], to: [w2, r1], under: at(wing, w2, 0), floors: 3, boarded: 8.65 },
  { from: [w2, r1], to: [w1, r1], under: long, floors: 3 },
]
/** Brick which stands on a lower roof beside it. */
const above: Side[] = [
  { from: [w2, r1], to: [w2, 7.1], under: [south, north], floors: 0, foot: 8.6 },
  { from: [w2, n3], to: [w2, r2], under: at(wing, w2, 0), floors: 0, foot: 7.7, boarded: 7.95 },
  { from: [5.2, s3], to: [e1, s3], under: at(south, 0, s3), floors: 0, foot: 7.4 },
  { from: [e3, n1], to: [8.3, n1], under: at(north, 0, n1), floors: 0, foot: 6.9 },
  { from: [w2, ridge], to: [3.95, ridge], under: [wing], floors: 0, foot: 9.2 },
]
export const walls = [...outside, ...above]
export const recess: Stair = {
  from: [w1, r2],
  to: [w1, r1],
  depth: w2,
  flight: 1.5,
  hand: 'right',
  floors: 3,
  hood: [8.45, 7.55],
}
export const origin: [Vec2, Vec2] = [
  [974.7, -794.8],
  [978.3, -793.7],
]

const lip = 0.06
const block: BuildingDetail = {
  id: 'w93136309',
  name: 'Beaulands Close flats, middle block',
  view: [973.4, -823.6, 981.5, -806.5, 4.6],
  mass(k, b) {
    onPlan(k, b, frameOn(...origin), 5, (bed) => {
      for (const s of walls) side(bed, s)
      const crown = (east[2] - west[2]) / (west[0] - east[0])
      cover(
        bed,
        rect(w1 - lip, e1 + lip, s2 - lip, r1 + lip),
        long,
        [
          [
            [w1, s2],
            [w3, s2],
          ],
        ],
        [
          [crown, s2 - 0.04],
          [crown, r1],
        ]
      )
      cover(
        bed,
        rect(w3 - lip, e1 + lip, s1 - lip, s2 - lip),
        [east],
        [
          [
            [w3, s1],
            [e1, s1],
          ],
        ]
      )
      cover(
        bed,
        rect(w2, end + lip, step - lip, n1 + lip),
        cross,
        [
          [
            [end, step],
            [end, n1],
          ],
        ],
        [
          [3.95, ridge],
          [end + 0.04, ridge],
        ]
      )
      cover(
        bed,
        rect(w2, e4 + lip, s3 - lip, step - lip),
        [south],
        [
          [
            [e4, s3],
            [e4, step],
          ],
        ]
      )
      cover(
        bed,
        rect(w2 - lip, e2 + lip, ridge, top + lip),
        [wing],
        [
          [
            [e2, top],
            [w2, top],
          ],
        ]
      )
      cover(
        bed,
        rect(e2 + lip, e3 + lip, n1 - 1.2, n2 + lip),
        [wing],
        [
          [
            [e3, n2],
            [e2, n2],
          ],
        ]
      )
      cover(
        bed,
        rect(w0 - lip, w2, r2 - lip, n3 + lip),
        [tower],
        [
          [
            [w0, n3],
            [w0, r2],
          ],
        ]
      )
      stairs(bed, recess)
      oriel(bed, [e3, n1], [e3, n2], 1.35, 2, at(wing, e3, 0))
      pipe(bed, [e2, n2], [e2, top], 0.2, 7.8)
      pipe(bed, [e1, s1], [e1, s3], 6.5, 7.5)
      pipe(bed, [w2, n3], [w0, n3], 3.7, 7.7)
      pipe(bed, [w1, r1], [w1, s2], 0.2, 8.5)
      for (const [u, v] of [
        [3.1, 3.4],
        [6.6, 9.9],
        [11.2, 7.9],
        [4.6, 18.2],
      ]) {
        const y = Math.max(Math.min(at(west, u, v), at(east, u, v)), Math.min(at(south, 0, v), at(north, 0, v)))
        k.cyl(u, v > n1 ? heightAt(wing, [u, v]) + 0.2 : y + 0.2, -v, 0.06, 0.06, 0.7, '#7b7872', 8)
      }
    })
    return true
  },
}
export default block
