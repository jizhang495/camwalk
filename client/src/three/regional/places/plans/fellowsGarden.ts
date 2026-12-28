import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { plot } from '../../yardPlan'

// Christ's College, looking at the end of w147487969 from Christ's Pieces.
// N Chadwick, 3 October 2020 and 6 December 2014.
// https://www.geograph.org.uk/photo/6922991
// https://www.geograph.org.uk/photo/4326736
// Follow the edge of Fellows' Garden w147488009. Positive u goes north,
// positive depth into the garden. The photograph shows only part of the
// wall. Stop short of w137684027 at the south and leave both inner paths.
export const yaw = Math.atan2(54.55, 20.5)
const c = Math.cos(yaw),
  s = Math.sin(yaw)
export const at = (u: number, depth = 0): Vec2 => [410.94 + u * c - depth * s, -194.26 - u * s - depth * c]

export const start = -5.46,
  left = -3.24,
  right = 5.04,
  end = 17.9
export const pier = 0.58,
  thickness = 0.36
export const door = { at: -4.85, w: 0.89, h: 1.98 }
export const piers = [
  [left, 4.18],
  [right, 4.36],
]
export const green = at(-4.4, 1.65),
  copper = at(13.4, 2.18),
  shrub = at(10.9, 1.45),
  lamp = at(-3.89, -3.81)
export const sill = 0.83,
  rail = 2.65,
  high = 3.65,
  low = 2.48
export const shoulder = right + 3.07

export default {
  bounds: [402, -214, 421, -184],
  walls: [
    ['door', [at(start), at(left - pier / 2)], thickness, high],
    ['iron', [at(left + pier / 2), at(right - pier / 2)], thickness, rail],
    ['shoulder', [at(right + pier / 2), at(shoulder)], thickness, high + 0.12],
    ['garden', [at(shoulder), at(end)], thickness, low],
  ],
  solids: [
    ...piers.map(([u, h], i): NonNullable<PlacePlan['solids']>[number] => [
      'pier-' + i,
      plot(at(u), yaw, pier, pier),
      h,
    ]),
    ['green', plot(green, yaw, 0.44, 0.44), 4.1],
    ['copper', plot(copper, yaw, 0.45, 0.45), 3.3],
    ['shrub', plot(shrub, yaw, 1.62, 1.42), 4.28],
    ['lamp', plot(lamp, yaw, 0.19, 0.19), 5.25],
  ],
} satisfies PlacePlan
