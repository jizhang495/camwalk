import type { PlacePlan } from '../../places'
import { plot } from '../../yardPlan'
import { frameAt } from '../../solidSpans'

// Huntingdon Road Surgery. Along the recessed front from the middle of the
// old doorway, then out towards the street. The footway is at 6.3–7.3 m.
export const front = frameAt([-505.35, -1123.65], Math.PI * 0.75)
export const fence = [front(-11.8, 5.05), front(-7.25, 5.05)]
export const hedges = [
  [front(-7.25, 5.05), front(-0.85, 4.9)],
  [front(0.85, 4.9), front(6.5, 4.75)],
  [front(13.92, 4.67), front(18.9, 4.53)],
]
// Keep clear the path from the door and the way in beside the modern wing.
export const gate = [front(-0.8, 4.9), front(-0.73, 3.34)]
export const depth = 0.9
export const height = 2.05

// The 2024 entrance view looks past the projecting tiled porch,
// three short timber bollards and a hedge towards Buckingham Road.
// Wall loops are surveyed at n9514302593, against the right return.
export const posts = [front(7.96, 3.45), front(11.79, 3.439)]
export const bollards = [front(7.24, 5.015), front(9.11, 4.97), front(11.03, 4.86)]
export const plate = front(6.19, 5.31)
const cycles = plot(front(12.98, 3.044), Math.PI * 0.75, 1.246, 1.849)

const yaw = Math.PI * 0.75
const solids: NonNullable<PlacePlan['solids']> = [
  ['cycles', cycles, 1.05],
  ['plate', plot(plate, yaw, 0.079, 0.079), 3.02],
]
posts.forEach((p, i) => solids.push(['porch-' + i, plot(p, yaw, 0.153, 0.161), 2.416]))
bollards.forEach((p, i) => solids.push(['bollard-' + i, plot(p, yaw, 0.132, 0.134), 0.873]))

export default {
  solids,
  bounds: [-522, -1147, -487, -1111],
  walls: [
    ['fence', fence, 0.1, 1.25],
    ['gate', gate, 0.1, 1.3],
    ['east', hedges[0], depth, height],
    ['west', hedges[1], depth, height],
    ['wing', hedges[2], depth, 1.85],
  ],
  trees: [
    [...front(-4.2, 3.05), 3.62, 3.9, 'Acer'],
    [...front(-13.12, 2.59), 8.38, 6.29],
  ],
} satisfies PlacePlan
