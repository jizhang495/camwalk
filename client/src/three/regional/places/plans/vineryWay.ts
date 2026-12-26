import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import type { Edge } from '../../sturtonEdges'

// Vinery Way. The road lies beside its mapped line, with cars on both sides and a lane between them.
// Its south-east kerb is 7.4 m from the line and the back of that pavement about 9.5 m, in the ground
// heights and the parked cars of the Environment Agency survey of 11 December 2019, and in a view
// from the air of January 2026, https://www.rightmove.co.uk/properties/171409856. The kerb runs out to
// its mapped place at both ends, where planted beds and the next streets begin. Those bends are
// estimates. Cars and lamps are in streets/w47185233.ts with the homes.

/** Metres along the way, to the kerb and to the back of the pavement, on the left (-1) and right. */
export const kerbs: Record<string, Record<-1 | 1, Edge>> = {
  w47185233: {
    // South-east
    [-1]: [
      [0, 2.95, 4.43],
      [5, 2.95, 4.43],
      [7.5, 2.95, 9.5],
      // Behind the large tree at the corner
      [11.8, 2.95, 9.5],
      [14.4, 7.4, 9.5],
      [74, 7.4, 9.5],
      [76, 7.4, 9.1],
      [96.6, 7.4, 9.1],
      [99.6, 2.95, 9.1],
      [102.4, 2.95, 4.43],
      [107.7, 2.95, 4.43],
    ],
    1: [
      [0, 2.95, 4.43],
      [107.7, 2.95, 4.43],
    ],
  },
}

/** Where the next street leaves no kerb. */
export const mouths: Record<-1 | 1, Vec2[]> = {
  [-1]: [
    [0, 4.6],
    [103.1, 107.7],
  ],
  1: [
    [0, 4.6],
    [103.1, 107.7],
  ],
}

/** Double yellow lines round the corner of number 1, https://www.geograph.org.uk/photo/7818869. */
export const lines: [side: -1 | 1, from: number, to: number][] = [[1, 91, 103]]

export default {
  ways: Object.keys(kerbs),
  kerbs,
} satisfies PlacePlan
