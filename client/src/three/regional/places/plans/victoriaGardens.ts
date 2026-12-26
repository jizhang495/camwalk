import type { Vec2 } from '../../../../geo'
import { solids } from '../../laidStreet'
import { earl, parker, victoria } from '../../parkerStreets'
import type { PlacePlan } from '../../places'
import { gardens, together, wallsOf, type Fence } from '../../terraceYards'

// Gardens and yards between Earl Street, Victoria Street and Parker Street. The
// yard behind 7 to 12 Emmanuel Road has cracked concrete, flat garages with
// coloured doors and brick garden walls. It was seen in aerial views of 2025 kept
// for reference only. The rest follows the 2022 height survey and the party lines of
// the fronts. Heights, paving and plants are estimates.
const e = (s: number, right: number) => earl.at(s, right)
const v = (s: number, right: number) => victoria.at(s, right)
/** Far end of the gardens between Earl and Victoria Street, from Victoria Street. */
const middle = 27.9
const north = [98.2, 90.9, 86, 81.1, 76.3],
  south = [71.4, 65.9, 60.1, 55.2, 50.3, 45.5, 40.6, 36.8, 33, 29.2, 25.3, 19.4]
const wall = (high: number, ...line: Vec2[]): Fence => ({ line, kind: 'brick', high })
export const yards = together(
  // 13 to 23 Earl Street, then the lower row up to Clarendon Street.
  gardens(earl, [48.9, 54.2, 59.7, 65.1], 15.2, 27.6),
  gardens(earl, [70.6, 76.1, 81.4], 15.2, 29.3, 1),
  gardens(earl, [85.6, 89.8, 94, 98.2, 102.4, 106.6, 110.8, 115], 13.4, 29.3, 1),
  // 7 to 11 Earl Street, behind their low extension.
  gardens(earl, [37.6, 43.2], 15.3, 20.4),
  // 2 to 18 Victoria Street.
  gardens(victoria, north, 12.4, middle + 1.5, 1),
  gardens(victoria, south, 12, middle, 2),
  // 20 to 25 Victoria Street and 7A to 13 Parker Street.
  gardens(victoria, [30.7, 37.1, 43.8, 49, 55.2, 63.5, 70.6], -11.9, -30, 1),
  gardens(parker, [27, 35.4, 44.4], 22, 36.4, 2),
  gardens(parker, [52.6, 60.8], 20.2, 36),
  // 1 to 6 Parker Street, up to the back of the low row.
  gardens(parker, [67.3, 75.5, 84.6, 93.6, 102.7, 111.8], 9.4, 15.6),
  {
    fences: [
      wall(1.8, v(19.4, middle), v(71.4, middle)),
      wall(1.8, v(71.4, middle + 1.5), v(98.2, middle + 1.5)),
      // Around the yard behind 7 to 12.
      wall(2.1, e(28.2, 9.8), e(28.2, 23.6)),
      wall(2, e(32.1, 15.3), e(32.1, 20.4), e(40.2, 20.4), e(48.8, 20.4)),
      wall(2, e(40.2, 20.4), e(40.2, 26.8)),
      wall(1.8, v(24.8, -30), v(74.9, -30)),
      // Christ's Court and the end of the gardens towards Clarendon Street.
      wall(1.9, v(74.9, -12), v(74.9, -41)),
      wall(1.8, v(22.3, -14.2), v(22.3, -33)),
      wall(1.9, [607.6, -96.4], [598.6, -84.4]),
    ],
    paved: [
      {
        outline: [
          e(28.4, 8.7),
          e(31.8, 8.7),
          e(31.9, 20.3),
          e(40, 20.3),
          e(40, 27),
          e(34.6, 29.2),
          e(33.8, 31.6),
          e(27, 31.6),
          e(27, 23.8),
          e(28.4, 23.8),
        ],
        finish: 'asphalt:#c2bcae',
      },
      // Brick drive beside the studio of Victoria House.
      { outline: [v(98.3, 13), v(101.8, 13), v(101.8, 26), v(98.3, 27.6)], finish: 'herringbone:#d9c3b2' },
      // Car court of Christ's Court before the low row.
      {
        outline: [
          v(75.1, -27.2),
          v(83.1, -27.2),
          v(83.2, -29.1),
          v(94.4, -29.1),
          v(97.6, -40.6),
          v(75.1, -41.2),
        ],
        finish: 'asphalt:#a09c96',
      },
    ],
    shrubs: [
      [611.8, -164.4, 1.3, '#5d7f45'],
      [614.8, -166.2, 1.5, '#6f8a45'],
      [618.2, -165, 1.2, '#4f7038'],
      [586.8, -95.2, 2.3, '#4f7038'],
      [589.4, -90.6, 2, '#5d7f45'],
      [582.4, -90.8, 1.9, '#6f8a45'],
      [593.8, -88, 2.4, '#58783f'],
      [588.4, -84.6, 1.8, '#7f9a48'],
      [598.4, -93.4, 2.1, '#5d7f45'],
    ],
    trees: [
      [585, -99.4, 5, 3.6],
      [599.6, -91.4, 5.5, 4],
      [591, -100.4, 6, 4.4],
      [584.6, -86.8, 4.6, 3.8],
      // Tops of the same survey between the gardens.
      [656.4, -134.6, 4.8, 4.4],
      [622.4, -78.4, 5.4, 4],
    ],
  }
)
export const parkedInCourt = [
  { at: v(79.2, -38.4), yaw: victoria.yaw(80) + Math.PI / 2, paint: 2 },
  { at: v(82.1, -38.4), yaw: victoria.yaw(80) - Math.PI / 2, paint: 4 },
  { at: v(90.6, -38.2), yaw: victoria.yaw(80) + Math.PI / 2, paint: 6 },
]

export default {
  bounds: [578, -170, 705, -45],
  walls: wallsOf(yards.fences),
  trees: yards.trees,
  solids: [
    ...solids.cars(parkedInCourt),
    // Only shrubs that reach above the knee stop a walker.
    ...yards.shrubs.flatMap(([x, z, size], i) =>
      size > 0.9 ? solids.posts('shrub-' + i, [[x, z]], size * 0.7, size) : []
    ),
  ],
} satisfies PlacePlan
