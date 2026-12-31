import type { Vec2 } from '../../../../geo'
import { solids } from '../../laidStreet'
import type { PlacePlan } from '../../places'

// East of Broadway, opposite Audley Cottage. The stay is in the verge,
// on the road side of the main pole. The two posts and the first length
// of the stock fence follow John Sutton's view of 17 May 2026.
// https://www.geograph.org.uk/photo/8320036
export const pole: Vec2 = [-1594.88, 2361.18]
export const stay: Vec2 = [-1596.21, 2360.56]
export const fence: Vec2[] = [
  [-1591.09, 2345.1],
  [-1593.62, 2361.22],
  [-1596.83, 2382.48],
  [-1599.52, 2402.96],
  [-1602.61, 2411.39],
]
export const briars: Vec2[] = [
  [-1591.61, 2344.6],
  [-1592.56, 2347.38],
  [-1593.18, 2350.19],
]
export default {
  bounds: [-1607, 2343, -1590, 2412],
  walls: [
    ['wire', fence, 0.075, 1.16],
    ['briars', briars, 1.05, 1.48],
  ],
  solids: [...solids.posts('pole', [pole], 0.219, 8.19), ...solids.posts('stay', [stay], 0.167, 1.41)],
  // The low crown at the turn is well beyond the open foreground in
  // the EA 1 m return. Keep the meadow in front of it free of trees.
  trees: [[-1611.8, 2441.3, 6.84, 5.67]],
} satisfies PlacePlan
