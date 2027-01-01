import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'

// The timber rail runs out from the front corner of w179316419.
// Stop before the private farm lane at the bend.
export const rail: Vec2[] = [
  [-1971.67, 2473.95],
  [-1951.12, 2480.18],
]

// The clipped ends mark two separate driveways west of the shed.
// John Sutton, 28 April 2026, https://www.geograph.org.uk/photo/8306521
export const hedges: Vec2[][] = [
  [
    [-2018.35, 2452.36],
    [-2015.3, 2449.5],
    [-2007.4, 2458],
    [-2009.59, 2460.12],
  ],
  [
    [-2006.4, 2464.03],
    [-2004.1, 2461.9],
    [-1996.3, 2470.24],
  ],
]

export default {
  bounds: [-2020, 2448, -1948, 2481],
  homes: ['w179316419', 'w179316480'],
  walls: [
    ['yard', rail, 0.13, 1.04],
    ['west', hedges[0], 1.05, 1.14],
    ['east', hedges[1], 1.05, 1.14],
  ],
  // Crown centres from the EA surface model, below the large established
  // trees already in the district survey.
  trees: [
    [-1999, 2445, 7.6, 5.4],
    [-2016, 2448, 7.92, 4.1],
  ],
} satisfies PlacePlan
