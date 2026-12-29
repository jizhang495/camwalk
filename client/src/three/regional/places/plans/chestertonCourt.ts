import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { bushes, post, type Yard } from '../../yardPlan'

// New Court, Church Street. John Sutton, 13 October 2024, Geograph 7898922.
// Segments 3–5 of w4008080. The wall turns with the pavement, 4.56 m
// from the centre line. Leave a break for the existing oblique path from
// edge 5 of w131311042. The photograph cannot resolve the exact opening.
export const walls: Vec2[][] = [
  [
    [1470.8, -1359.47],
    [1480.15, -1351.93],
    [1489.05, -1344.75],
  ],
  [
    [1491.16, -1343.07],
    [1500.17, -1336.85],
    [1508.845, -1330.853],
    [1511.98, -1329.03],
  ],
]
// Cut back the near hedge where the lantern and the lawn come into view.
// The lower planting runs under the gable and trails over the coping.
export const hedges: Vec2[][] = [
  [
    [1472.01, -1359.37],
    [1489.18, -1345.52],
  ],
  [
    [1492.42, -1343.02],
    [1501.3, -1336.89],
  ],
]
export const ivy: Vec2[] = [
  [1506.32, -1333.04],
  [1509.04, -1331.17],
  [1511.13, -1329.95],
]
export const lamp: Vec2 = [1495.9, -1348.68]
export const shrubs: NonNullable<Yard['shrubs']> = [[1501.25, -1342.41, 2.21, '#465c32']]
export const maple: Vec2 = [1483.51, -1362.25]

export default {
  bounds: [1470, -1377, 1513, -1328],
  // The EA first return reaches 11.6 m over the lawn with ground beneath.
  // By October 2024 the crown spans most of the three bays left of the
  // lantern. Height, spread and both species are estimates from the photo.
  trees: [
    [...maple, 14.2, 14.4, 'Acer'],
    [1478.77, -1355.03, 6.12, 3.4, 'Cupressus'],
  ],
  walls: [
    ['west', walls[0], 0.24, 0.89],
    ['east', walls[1], 0.24, 0.89],
    ['west-hedge', hedges[0], 0.99, 1.93],
    ['east-hedge', hedges[1], 0.99, 1.93],
    ['ivy', ivy, 0.46, 1],
  ],
  solids: [['lamp', post(lamp, 0.17), 2.93], ...bushes({ shrubs })],
} satisfies PlacePlan
