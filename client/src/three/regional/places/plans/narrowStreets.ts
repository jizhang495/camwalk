import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import type { Edge } from '../../sturtonEdges'

// Kerbs of streets of Romsey whose fronts stand too near to the mapped line for a road and two
// pavements of the usual width: Hemingford Road south of St Philip's Road, Romsey Terrace, Cyprus
// Road, the end of St Philip's Road at Sedgwick Street and Malta Road at Mill Road. The pavements
// run up to the fronts, which are measured, and leave about 0.95 m at the narrowest. The kerbs are
// estimates. Cars, poles and lamps are in streets/ with the homes. Streets of Petersfield are in
// narrowPetersfield.ts and those of the Kite and Newmarket Road in narrowKite.ts, because the ground
// of one place has a limit of 90,000 triangles.

type Sides = Record<-1 | 1, Edge>
/** Metres along each way, to the kerb and to the back of the pavement, on the left (-1) and right. */
export const kerbs = {
  // Hemingford Road, west side on the right
  w40503708: {
    [-1]: [
      [0, 2.95, 4.43],
      [1.3, 2.25, 3.24],
      // Behind the planted bed before 48 and 46
      [6.7, 2.25, 3.27],
      [7.9, 1.72, 3.28],
      [13.5, 1.72, 3.32],
      [14.5, 2.25, 3.34],
      [17.7, 2.25, 3.37],
      [32.1, 2.25, 3.24],
      [32.7, 2.6, 3.62],
      [65.3, 2.7, 3.87],
      [66.5, 2.75, 4.43],
      [71.5, 2.95, 4.43],
      [73.7, 2.95, 3.95],
      [127, 2.95, 4],
      [128, 2.95, 4.43],
      [174.8, 2.95, 4.43],
    ],
    1: [
      [0, 2.95, 4.43],
      [0.9, 1.82, 2.82],
      [21.4, 1.4, 2.38],
      // Low walls before 41 to 47
      [21.7, 1.4, 2.88],
      [41, 1.65, 3.05],
      [41.2, 1.65, 2.72],
      [61.6, 1.62, 2.62],
      [62.9, 2.05, 3.17],
      [85.6, 2.05, 3.07],
      // and before 9 to 23
      [85.9, 2.05, 3.1],
      [110.8, 2.05, 3.04],
      [111, 2.05, 3.87],
      [115.7, 1.3, 3.87],
      [115.9, 1.3, 2.37],
      [119.1, 1.3, 2.37],
      [119.4, 1.6, 2.82],
      [131.6, 1.6, 2.62],
      [132.5, 1.8, 4.43],
      [137, 2.95, 4.43],
      [157, 2.95, 4.43],
      [161.9, 1.5, 4.43],
      [162.1, 1.48, 2.52],
      [169.4, 0.9, 1.92],
      [170.8, 0.9, 1.92],
      [171.3, 1.3, 4.43],
      [174.8, 2.95, 4.43],
    ],
  },
  // Romsey Terrace, west side on the right
  w4196794: {
    [-1]: [
      [0, 2.95, 4.43],
      [6.2, 2.95, 4.17],
      [26.2, 2.95, 4.22],
      [26.8, 2.95, 4.43],
      [43, 2.95, 4.43],
      [45, 2.65, 4.02],
      [48.4, 2.65, 3.82],
      [64.6, 2.65, 4.02],
      [83.1, 2.65, 4.42],
      [95.3, 2.65, 4.43],
      [95.6, 2.65, 4],
      [120, 2.65, 4],
      [121, 2.95, 4.43],
      [134.9, 2.95, 4.43],
    ],
    1: [
      [0, 2.95, 4.43],
      [6.5, 2.95, 4.12],
      [28.8, 2.95, 4.37],
      [34.7, 2.9, 3.97],
      [35, 2.9, 4.43],
      [51.5, 2.9, 4.43],
      [58.6, 2, 3.02],
      [60, 2, 3.02],
      [60.2, 1.95, 4.43],
      [60.9, 1.92, 4.43],
      [61.1, 1.92, 2.92],
      [70.4, 2.05, 3.07],
      [102.7, 2.05, 3.1],
      [103, 2.1, 4.17],
      [104.5, 2.4, 4.17],
      [107, 2.95, 4.43],
      [134.9, 2.95, 4.43],
    ],
  },
  // Cyprus Road, east side with 9 to 17 on the left
  w4196803: {
    [-1]: [
      [0, 2.95, 4.43],
      [57, 2.95, 4.43],
      [58.6, 2.88, 4.07],
      [85.6, 2.63, 3.82],
      [86.5, 2.7, 4.43],
      [89, 2.9, 4.12],
      [106.3, 2.88, 4.07],
      [107, 2.95, 4.43],
      [174.6, 2.95, 4.43],
    ],
    1: [
      [0, 2.95, 4.43],
      [174.6, 2.95, 4.43],
    ],
  },
  // Malta Road. The garden wall of 286 Mill Road on the right runs out over the usual pavement.
  w4196800: {
    [-1]: [
      [0, 2.95, 4.43],
      [171.5, 2.95, 4.43],
    ],
    1: [
      [0, 2.95, 4.43],
      [15, 2.95, 4.43],
      [17.4, 2.95, 4.24],
      [22.7, 2.6, 3.62],
      [25.4, 2.25, 3.3],
      [25.8, 2.25, 4.43],
      [28, 2.95, 4.43],
      [171.5, 2.95, 4.43],
    ],
  },
  // St Philip's Road beside 43. The railings there stand half a metre before the bay.
  w53195536: {
    [-1]: [
      [0, 2.95, 4.43],
      [3, 1.8, 3.2],
      [6.9, 1.35, 2.95],
      [11.9, 0.75, 2.62],
      [12.3, 0.7, 1.6],
      [17.4, 0.45, 1.5],
      [20.2, 0.45, 1.5],
    ],
    1: [
      [0, 2.95, 4.43],
      [20.2, 2.95, 4.43],
    ],
  },
} satisfies Record<string, Sides>

/** Where a side street leaves no kerb, from one distance to another. */
export const mouths: Record<keyof typeof kerbs, Record<-1 | 1, Vec2[]>> = {
  w40503708: {
    [-1]: [[170.2, 174.8]],
    1: [[171.3, 174.8]],
  },
  w4196794: {
    [-1]: [
      [0, 4.6],
      [120.6, 124.6],
    ],
    1: [[0, 4.6]],
  },
  w4196803: {
    [-1]: [
      [0, 5.6],
      [170, 174.6],
    ],
    1: [
      [0, 5.6],
      [170, 174.6],
    ],
  },
  w4196800: {
    [-1]: [
      [0, 5.6],
      [166.9, 171.5],
    ],
    1: [
      [0, 5.6],
      [166.9, 171.5],
    ],
  },
  w53195536: {
    [-1]: [[17.4, 20.2]],
    1: [[15, 20.2]],
  },
}

/** Dropped kerbs, from one distance to another: at the forecourts of the row of 2005 and beside 1a Malta Road. */
export const drives: Partial<typeof mouths> = {
  w4196800: { [-1]: [[22.6, 27]], 1: [[54, 129.6]] },
}

export default {
  ways: Object.keys(kerbs),
  kerbs,
} satisfies PlacePlan
