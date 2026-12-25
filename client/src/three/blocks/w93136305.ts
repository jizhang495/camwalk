import type { Vec2 } from '../../geo'
import { cover, oriel, pipe, rect, side, stairs, type Side, type Stair } from '../regional/beaulandsFlats'
import type { Plane } from '../regional/homePlan'
import { frameOn, onPlan } from '../regional/planBlocks'
import type { BuildingDetail } from './types'

// The block of flats beside the back road to the boathouses in Beaulands Close:
// two floors at the west end, three behind it and in the long arm to the east.
// No picture shows it from near. See regional/beaulandsFlats.ts for the sister
// blocks. Storeys, slopes and steps of the roofs come from the 2019 survey, and
// the places of the windows follow the same walls of w93136311, whose plan is
// close to this one. They are an estimate. The mapped path from the road ends in
// the north recess, so the open stairs stand there.
//
// U runs from the west corner along the south wall, V to the north.
const lowNorth: Plane = [0, -0.4, 8.04],
  lowSouth: Plane = [0, 0.4, 5.64],
  /** One slope rises from the low wing across the block, with a step to the high part. */
  middle: Plane = [0.4, 0, 4.26],
  high: Plane = [0.4, 0, 5.21],
  down: Plane = [-0.39, 0, 13.84],
  north: Plane = [0, -0.385, 11.42],
  south: Plane = [0, 0.36, 7.86]
const low = [lowNorth, lowSouth],
  east = [north, south]
const [u1, u2, u3, u4, u5, u6, end] = [4.05, 7.47, 8.31, 11.33, 15.61, 18.8, 20.21],
  mouth = 11.66
const [v0, v1, v2, v3, v4, v5, v6, top] = [0, -1.23, -4.1, -5.56, -0.24, 3.61, 4.1, 8.62],
  back = 5,
  ridge = 4.79
const at = ([a, b, c]: Plane, u: number, v: number) => a * u + b * v + c

const outside: Side[] = [
  // Two storeys at the west end.
  {
    from: [0, v6],
    to: [0, v0],
    under: low,
    floors: 2,
    lights: [
      [1.2, 'slot'],
      [2.8, 'pane'],
    ],
  },
  { from: [0, v0], to: [u1, v0], under: at(lowSouth, 0, 0), floors: 2, gutter: true, lights: [[2, 'wide']] },
  { from: [u1, v0], to: [u1, v1], under: at(middle, u1, 0), floors: 2 },
  {
    from: [u1, v1],
    to: [u2, v1],
    under: [middle],
    floors: 2,
    lights: [
      ['left', 'corner'],
      [2.7, 'slot'],
    ],
  },
  // The high part in two rakes.
  {
    from: [u2, v1],
    to: [u2, v2],
    under: at(high, u2, 0),
    floors: 3,
    gutter: true,
    lights: [
      ['right', 'return'],
      [1.1, 'slot'],
    ],
  },
  {
    from: [u2, v2],
    to: [u4, v2],
    under: [high],
    floors: 3,
    lights: [
      ['left', 'corner'],
      [2.9, 'slot'],
    ],
  },
  { from: [u4, v2], to: [u4, v3], under: at(down, u4, 0), floors: 3 },
  {
    from: [u4, v3],
    to: [u5, v3],
    under: [down],
    floors: 3,
    lights: [
      [1.35, 'pane', '02'],
      [3, 'slot', '02'],
      [1, 'slot', '1'],
      [2.75, 'pane', '1'],
    ],
  },
  {
    from: [u5, v3],
    to: [u5, v4],
    under: at(down, u5, 0),
    floors: 3,
    gutter: true,
    lights: [
      [1.5, 'slot'],
      [3.6, 'pane', '01'],
    ],
  },
  { from: [u5, v4], to: [u6, v4], under: at(south, 0, v4), floors: 3, gutter: true, lights: [[1.6, 'wide']] },
  { from: [u6, v4], to: [u6, v5], under: [south], floors: 3, lights: [[1.6, 'slot']] },
  { from: [u6, v5], to: [end, v5], under: at(south, 0, v5), floors: 3 },
  {
    from: [end, v5],
    to: [end, top],
    under: east,
    floors: 3,
    lights: [
      [1.3, 'slot'],
      [3.3, 'pane'],
    ],
  },
  {
    from: [end, top],
    to: [mouth, top],
    under: at(north, 0, top),
    floors: 3,
    gutter: true,
    lights: [
      [1.45, 'pane'],
      [3.2, 'high', '02'],
      [3.4, 'slot', '1'],
      [5.4, 'pane'],
      [7.4, 'slot'],
    ],
  },
  // The recess with the stairs. It runs in below the edge which the map draws.
  { from: [mouth, top], to: [mouth, back], under: [north], floors: 3 },
  { from: [mouth, back], to: [u3, back], under: [high], floors: 3 },
  { from: [u3, back], to: [u3, 8.45], under: at(middle, u3, 0), floors: 2 },
  {
    from: [u3, 8.45],
    to: [3.98, 8.45],
    under: [middle],
    floors: 2,
    lights: [
      [1.4, 'pane'],
      [3.1, 'slot'],
    ],
  },
  {
    from: [3.98, 8.45],
    to: [3.98, v6],
    under: at(middle, 3.98, 0),
    floors: 2,
    gutter: true,
    lights: [[2.3, 'slot']],
  },
  { from: [3.98, v6], to: [0, v6], under: at(lowNorth, 0, v6), floors: 2, gutter: true, lights: [[2, 'pane']] },
]
/** Brick which stands on a lower roof beside it. */
const above: Side[] = [
  { from: [5.35, v6], to: [3.98, v6], under: at(lowNorth, 0, v6), floors: 0, foot: 5.7 },
  { from: [u2, back], to: [u2, v1], under: at(high, u2, 0), floors: 0, foot: 6.9 },
  { from: [u3, back], to: [u2, back], under: [high], floors: 0, foot: 6.9 },
  { from: [u4, v2], to: [u4, back], under: at(high, u4, 0), floors: 0, foot: 9.2, boarded: 9.44 },
]
export const walls = [...outside, ...above]
export const recess: Stair = {
  from: [mouth, 8.5],
  to: [u3, 8.5],
  depth: 8.5 - back,
  flight: 1.5,
  hand: 'left',
  floors: 3,
  hood: [8.4, 7.55],
}
export const origin: [Vec2, Vec2] = [
  [945.1, -806.5],
  [949.1, -807],
]

const lip = 0.06
const block: BuildingDetail = {
  id: 'w93136305',
  name: 'Beaulands Close flats, block by the boathouses',
  view: [945.8, -826.6, 954.6, -812.4, 4.4],
  mass(k, b) {
    onPlan(k, b, frameOn(...origin), 5, (bed) => {
      for (const s of walls) side(bed, s)
      cover(
        bed,
        rect(-lip, 6.5, -lip, v6 + lip),
        low,
        [
          [
            [0, v6],
            [0, v0],
          ],
        ],
        [
          [-0.04, 3],
          [6.3, 3],
        ]
      )
      cover(
        bed,
        rect(u1 - 0.07 - lip, u3, v1 - lip, 8.45 + lip),
        [middle],
        [
          [
            [u3, 8.45],
            [3.98, 8.45],
          ],
          [
            [u1, v1],
            [u2, v1],
          ],
        ]
      )
      cover(
        bed,
        rect(u2 - lip, u4, v2 - lip, back + 0.02),
        [high],
        [
          [
            [u2, v2],
            [u4, v2],
          ],
        ]
      )
      cover(
        bed,
        rect(u4 - lip, u5 + lip, v3 - lip, ridge),
        [down],
        [
          [
            [u4, v3],
            [u5, v3],
          ],
        ]
      )
      cover(
        bed,
        rect(u4, u6 + lip, v4 - lip, v5 - lip),
        [south],
        [
          [
            [u6, v4],
            [u6, v5],
          ],
        ]
      )
      cover(
        bed,
        rect(u4, end + lip, v5 - lip, back),
        east,
        [
          [
            [end, v5],
            [end, back],
          ],
        ],
        [
          [u4, ridge],
          [end + 0.04, ridge],
        ]
      )
      cover(
        bed,
        rect(mouth - lip, end + lip, back, top + lip),
        [north],
        [
          [
            [end, back],
            [end, top],
          ],
        ]
      )
      stairs(bed, recess)
      oriel(bed, [u5, v3], [u5, v4], 3.6, 2, at(down, u5, 0))
      pipe(bed, [u5, v3], [u5, v4], 5.1, 7.5)
      pipe(bed, [end, top], [mouth, top], 8.3, 7.9)
      pipe(bed, [u2, v1], [u2, v2], 0.2, 8)
      pipe(bed, [3.98, v6], [0, v6], 0.2, 6.2)
      for (const [u, v, y] of [
        [2.2, 2.2, 6.7],
        [10.4, 0.6, 9.55],
        [14.2, 6.4, 9.1],
        [18, 5.6, 9.4],
      ])
        k.cyl(u, y, -v, 0.06, 0.06, 0.7, '#7b7872', 8)
    })
    return true
  },
}
export default block
