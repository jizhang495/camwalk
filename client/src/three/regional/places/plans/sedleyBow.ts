import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'

// D06 B784-07. The listed front hall of w172139003 bows out from
// the straight wall in OSM. Both the brick skin and the walker guard
// use the same short chords, from left to right facing the house.
export const hall: Vec2[] = [
  [-1.73, 0],
  [-1.63, 0.38],
  [-1.38, 0.75],
  [-0.7, 1.13],
  [0.7, 1.13],
  [1.38, 0.75],
  [1.63, 0.38],
  [1.73, 0],
]
const front = frameAt([1106.1, 2660.5], Math.atan2(8, 9.3))
export const centre = Math.hypot(9.3, 8) / 2
const guards: NonNullable<PlacePlan['solids']> = hall.slice(1).map(([x, z], i) => {
  const [a, b] = hall[i]
  return [
    `hall-${i}`,
    [front(centre + a, -0.05), front(centre + a, b), front(centre + x, z), front(centre + x, -0.05)],
    5.34,
  ]
})

// Keep the drive to the playing field clear on the south side.
const road = frameAt([1134.1, 2679.3], Math.atan2(315, -20.4))
export const west = (s: number, back: number) => road(s, -back)
export const hedgeLine = [west(22.59, 6.64), west(28.32, 6.64), west(28.32, 8.12)]
export const rail = [west(28.62, 6.43), west(34.66, 6.43)]
export const door = front(centre, 1.13)
export default {
  bounds: [1111, 2644, 1153, 2660],
  walls: [
    ['privet', hedgeLine, 0.69, 1.04],
    ['fence', rail, 0.14, 0.91],
  ],
  solids: guards,
} satisfies PlacePlan
