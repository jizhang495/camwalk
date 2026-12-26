import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import type { Edge } from '../../sturtonEdges'

// Kerbs of Brandon Place from Prospect Row to Adam and Eve Street, as in narrowStreets.ts. The low
// stores of Brandon Court come out to 3.5 m from the mapped line, so the road gives way to the
// pavement there. No clear photograph of the kerbs was found: they are estimates to about 0.3 m.
export const way = 'w3986841'
/** Metres along the way, to the kerb and to the back of the pavement, on the left (-1) and right. */
export const kerbs: Record<string, Record<-1 | 1, Edge>> = {
  [way]: {
    [-1]: [
      [0, 2.95, 4.43],
      [32.8, 2.95, 4.43],
      [33, 2.95, 4.75],
      [37, 2.95, 4.95],
      [38.6, 2.95, 5.3],
      [39, 2.95, 4.43],
      [70, 2.95, 4.43],
      [76.6, 2.15, 4.43],
      [81.4, 2.15, 4.43],
      [88, 2.95, 4.43],
      [96, 2.95, 4.43],
      [96.4, 2.95, 4.93],
      [130.5, 2.95, 4.93],
    ],
    1: [
      [0, 2.95, 4.43],
      [97.3, 2.95, 4.43],
      [97.6, 2.95, 4.08],
      [106.8, 2.95, 3.95],
      [107.4, 2.95, 4.43],
      [130.5, 2.95, 4.43],
    ],
  },
}
/** Where a side street leaves no kerb, from one distance to another. */
export const mouths: Record<string, Record<-1 | 1, Vec2[]>> = {
  [way]: {
    [-1]: [
      [0, 5.2],
      [127.5, 130.5],
    ],
    1: [
      [0, 1.4],
      [127.5, 130.5],
    ],
  },
}

export default { ways: [way], kerbs } satisfies PlacePlan
