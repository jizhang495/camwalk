import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import type { Edge } from '../../sturtonEdges'

// Kerbs of Brunswick Terrace, whose fronts stand 4 to 5.7 m from the mapped line. At its south
// end the gable of 55 Maids' Causeway stands 1 m east of that line, so only a kerb runs there.

/** Metres along the way, to the kerb and to the back of the pavement, on the left (-1) and right. */
export const kerbs = {
  w143760221: {
    [-1]: [
      [0, 2.95, 4.43],
      [6.5, 2.95, 4.43],
      [10, 2.3, 3.42],
      [23, 2.3, 3.42],
      [26, 2.2, 3.2],
      [47, 2.1, 2.98],
      [114.8, 2.1, 2.98],
    ],
    1: [
      [0, 2.95, 4.43],
      [4, 2.95, 4.43],
      [4.4, 1.6, 1.85],
      [9.6, 0.7, 0.95],
      [22.4, 0.7, 0.95],
      [26, 2.1, 2.98],
      [114.8, 2.1, 2.98],
    ],
  },
} satisfies Record<string, Record<-1 | 1, Edge>>

/** Where a side street leaves no kerb, from one distance to another. */
export const mouths: Record<keyof typeof kerbs, Record<-1 | 1, Vec2[]>> = {
  w143760221: {
    [-1]: [
      [0, 4.6],
      [110.2, 114.8],
    ],
    1: [
      [0, 4.6],
      [110.2, 114.8],
    ],
  },
}

export default {
  ways: Object.keys(kerbs),
  kerbs,
} satisfies PlacePlan
