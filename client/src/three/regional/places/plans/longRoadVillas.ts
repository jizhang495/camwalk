import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'

// D06 B784-07. The public cycleway is w215386040 and the existing
// drive to the west garage is w1562947904. Preserve both surfaces.
export const eastern = frameAt([1368.4, 2744.8], 0)
export const western = frameAt([1346.8, 2742.1], Math.atan2(0.3, 12.2))
export const frontHedges = [
  [eastern(-1.08, 2.4), eastern(0.12, 11.71), eastern(9.07, 12.83)],
  [eastern(15.9, 14.17), eastern(20.52, 14.82)],
]
export const garageStart = 12.19
export const garageEnd = 15.63
export const garageDoor = -1.08
export const garageRear = -8.47
export default {
  bounds: [1344, 2739, 1390, 2765],
  homes: ['w172266368', 'w172266376'],
  walls: [
    ['west-border', frontHedges[0], 0.94, 1.48],
    ['drive', frontHedges[1], 0.94, 1.48],
  ],
  solids: [
    [
      'west-garage',
      [
        western(garageStart, garageRear),
        western(garageStart, garageDoor),
        western(garageEnd, garageDoor),
        western(garageEnd, garageRear),
      ],
      2.657,
    ],
  ],
  trees: [
    [...eastern(2.73, 8.67), 7.12, 5.675],
    [...eastern(16.99, 8.24), 9.37, 6.186],
  ],
} satisfies PlacePlan
