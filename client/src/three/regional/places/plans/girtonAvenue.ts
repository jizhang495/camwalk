import type { Vec2 } from '../../../../geo'
import { box, on, type Grid } from '../../churchillCollegeGrids'
import type { PlacePlan } from '../../places'

// Tower Drive, in the frame of the gatehouse. +V leads out to Huntingdon Road.
// Tree positions and crown sizes are estimates from local maxima in the
// 2022 EA composite, checked against the January 2021 approach photograph.
// https://commons.wikimedia.org/wiki/File:Girton_College_entrance_-_geograph.org.uk_-_6766997.jpg
export const tower: Grid = { at: [-2313.433, -2713.062], yaw: -0.67664353 }
export const at = (u: number, v: number) => on(tower, u, v)
export const pots: Vec2[] = [-7.1, -5.68, 4.17, 5.68, 7.11].map((u) => [u, 1.04])
export const pairs: Vec2[] = [
  [-2.67, 1.22],
  [2.67, 1.22],
  [-3.15, 11.9],
  [2.72, 11.9],
]
export const yew = [at(-12.4, 54.5), at(-5.42, 54.5), at(-5.29, 48)]
export const borders = [-1, 1].map((s) => [at(s * 8.18, 2.28), at(s * 15.55, 2.28)])
export default {
  bounds: [-2358, -2722, -2302, -2672],
  trees: [
    [...at(-6.91, 18.3), 10.5, 13.9],
    [...at(-8.31, 29.86), 19.6, 18.6],
    [...at(-8.86, 41), 16.7, 12.8],
    [...at(8.64, 20.6), 19.4, 18.7],
    [...at(13.5, 25.15), 19.9, 11.4],
    [...at(11.28, 57.8), 13.3, 8.6],
  ],
  walls: [
    ['yew', yew, 1.13, 2.15],
    ['west-bed', borders[0], 1.05, 0.79],
    ['east-bed', borders[1], 1.05, 0.79],
  ],
  solids: [
    ...pots.map(([u, v], i): NonNullable<PlacePlan['solids']>[number] => [
      'pot-' + i,
      box(tower, u - 0.29, v - 0.29, u + 0.29, v + 0.29),
      0.61,
    ]),
    ...pairs.map(([u, v], i): NonNullable<PlacePlan['solids']>[number] => [
      'post-' + i,
      box(tower, u - 0.085, v - 0.085, u + 0.085, v + 0.085),
      0.93,
    ]),
  ],
} satisfies PlacePlan
