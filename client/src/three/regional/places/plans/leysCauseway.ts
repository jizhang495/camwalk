import type { PlacePlan } from '../../places'
import { carSolids } from '../../sturtonEdges'

type Vec2 = [number, number]
/** Front boundary, three metres behind the middle of the shared path. */
export const front = (x: number, out = 3): Vec2 => [x, 739.4 - (x - 145) * 0.07897 + out]
export const gate = [front(202.4), front(210)]
export const piers = [front(149), front(160), ...gate, front(211.8)]
/** Low plinth with continuous iron railings before Kelvin House. */
export const railed = [front(149.25), front(202.15)]
/** Low wall with a clipped hedge behind it at the lodge. */
export const lodge: Vec2[] = [front(212.2), front(228.6)]
export const clipped: Vec2[] = [front(212.6, 3.75), front(228.2, 3.75)]
/** High wall of pale brick before North House. */
export const high: Vec2[] = [front(228.8), front(283.5)]
/** Creeper on the pool's gable. */
export const creeper: Vec2[] = [
  [151.9, 747.72],
  [165.8, 748.16],
]
export const behind = [front(150.5, 3.37), front(201, 3.37)]

// Geograph 3922385, 12 January 2014. Three occupied bays between the
// railings and service lane w675071604. Heights and positions of the trees
// and the sizes, colours and orientation of the cars are estimates.
export const cars = [
  [171.75, 5.37, 2, 0.79],
  [174.25, 5.42, 6, 0.81],
  [189.85, 5.8, 3, 0.91],
].map(([x, out, paint, scale]) => {
  const yaw = Math.PI + Math.atan(0.07897)
  const along: Vec2 = [Math.sin(yaw), Math.cos(yaw)]
  return { centre: front(x, out), along, yaw, paint, scale, height: 1 }
})

export default {
  bounds: [146, 730, 285, 755],
  solids: carSolids(cars),
  trees: [
    [...front(195.35, 3.43), 11.6, 9.5],
    [...front(185.7, 3.43), 5.1, 1.2],
  ],
  walls: [
    ['railed', railed, 0.24, 1.5],
    ['lodge', lodge, 0.35, 0.9],
    ['clipped', clipped, 0.9, 1.9],
    ['high', high, 0.34, 2.3],
    ['creeper', creeper, 0.35, 3],
    ['behind', behind, 0.38, 1.1],
    ...piers.map(([x, z], i): [string, Vec2[], number, number] => [
      'pier-' + i,
      [
        [x - 0.3, z],
        [x + 0.3, z],
      ],
      0.6,
      1.9,
    ]),
  ],
} satisfies PlacePlan
