import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import type { Edge } from '../../sturtonEdges'

// Kerbs of streets between Christ's Pieces and Newmarket Road whose fronts stand near to the mapped
// line, as in narrowStreets.ts: Napier Street, Willow Walk and James Street.

type Sides = Record<-1 | 1, Edge>
/** Metres along each way, to the kerb and to the back of the pavement, on the left (-1) and right. */
export const kerbs = {
  // Napier Street, east side on the left
  w51837729: {
    [-1]: [
      [0, 2.95, 4.43],
      [23, 2.95, 4.43],
      [29.2, 2.3, 3.5],
      [48.7, 2.3, 3.36],
      [49.2, 2.3, 3.31],
      [80.6, 2.4, 3.57],
      [81, 2.4, 4.43],
      [86, 2.95, 4.43],
      [98.1, 2.95, 4.43],
    ],
    1: [
      [0, 2.95, 4.43],
      [98.1, 2.95, 4.43],
    ],
  },
  // Willow Walk, the terrace on the left. On the right only a kerb runs along the garden walls
  // and villas of New Square.
  w3986869: {
    [-1]: [
      [0, 2.95, 4.43],
      [56, 2.95, 4.43],
      [62, 2.95, 4.05],
      [108.9, 2.45, 3.54],
      [110, 2.45, 3.54],
      [111, 2.95, 4.17],
      [131.9, 2.95, 4.15],
      [132.5, 2.95, 4.43],
      [136.1, 2.95, 4.43],
    ],
    1: [
      [0, 2.75, 3],
      [11.2, 2.75, 3],
      [12, 2.1, 2.35],
      [29.3, 2.1, 2.35],
      [30, 2.75, 3],
      [44.2, 2.75, 3],
      [45, 2.4, 2.65],
      [58.8, 2.4, 2.65],
      [59.6, 1.95, 2.2],
      [65, 1.95, 2.2],
      [65.8, 2.7, 2.95],
      [103.2, 2.7, 2.95],
      [104, 2.5, 2.75],
      [132.5, 2, 2.25],
      [136.1, 2, 2.25],
    ],
  },
  // James Street, whose east side on the left stands 3 m nearer to the mapped line than its west side.
  w3986825: {
    [-1]: [
      [0, 2.05, 3.2],
      [8, 2, 3.05],
      [21.4, 1.8, 2.82],
      [21.45, 1.8, 3.7],
      [31, 2.55, 3.72],
      [46, 2.35, 3.5],
      [67.5, 1.8, 2.82],
      [86.4, 1.95, 3],
      [91.2, 2.95, 4.43],
    ],
    1: [
      [0, 4.1, 6.2],
      [20, 4.1, 6],
      [21, 4.3, 6.4],
      [46, 4.45, 6.28],
      [68, 4.6, 6.35],
      [70, 4.4, 6.1],
      [91.2, 2.95, 4.43],
    ],
  },
} satisfies Record<string, Sides>

/** Where a side street leaves no kerb, from one distance to another. */
export const mouths: Record<keyof typeof kerbs, Record<-1 | 1, Vec2[]>> = {
  w51837729: {
    [-1]: [
      [0, 4.6],
      [49.4, 52.7],
      [94, 98.1],
    ],
    1: [
      [0, 4.6],
      [94, 98.1],
    ],
  },
  w3986869: {
    [-1]: [
      [0, 4.6],
      [131.5, 136.1],
    ],
    1: [
      [0, 4.6],
      [131.5, 136.1],
    ],
  },
  w3986825: {
    [-1]: [
      [0, 4.6],
      [86.6, 91.2],
    ],
    1: [
      [0, 4.6],
      [86.6, 91.2],
    ],
  },
}

export default {
  ways: Object.keys(kerbs),
  kerbs,
} satisfies PlacePlan
