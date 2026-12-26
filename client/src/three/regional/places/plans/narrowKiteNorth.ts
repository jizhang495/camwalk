import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import type { Edge } from '../../sturtonEdges'

// Kerbs of three streets north of the Kite whose fronts and walls stand near to the mapped line, as
// in narrowKite.ts: Fair Street, Belmont Place and the south end of Brunswick Gardens.
// Seen: Fair Street with a pavement on both sides and a narrow road between them on 23 April 2021,
// https://www.geograph.org.uk/photo/6815448; Belmont Place, one lane between two walls with a
// narrow pavement on its east side, https://britishlistedbuildings.co.uk/101068782.
// Estimates: every width, from what the mapped walls leave free.

type Sides = Record<-1 | 1, Edge>
/** Metres along each way, to the kerb and to the back of the pavement, on the left (-1) and right. */
export const kerbs = {
  // Fair Street from New Square to Maids' Causeway, west side on the left
  w147495418: {
    [-1]: [
      [0, 2.95, 4.43],
      [12, 2.95, 4.43],
      [15.4, 2.2, 3.38],
      [24, 2.15, 3.24],
      [37.5, 2.05, 3.02],
      [39.8, 2.05, 3.14],
      [58, 1.8, 2.72],
      [60, 1.8, 2.72],
      [66.5, 2.95, 4.43],
      [82, 2.95, 4.43],
      [86, 2.6, 4.05],
      [114, 2.35, 3.76],
      [117.1, 2.95, 4.43],
    ],
    1: [
      [0, 2.95, 4.43],
      [52, 2.95, 4.43],
      // It narrows past the end of Willow Place, in a long line.
      [63.2, 2.2, 4.43],
      [67.5, 1.85, 3],
      [81.5, 1.85, 2.98],
      [88.5, 2.55, 4.1],
      [96, 2.4, 3.82],
      [104, 1.6, 2.72],
      [107, 1.2, 2.22],
      [115.6, 1.25, 2.3],
      [117.1, 2.95, 4.43],
    ],
  },
  // Belmont Place from King Street to Jesus Lane, east side on the right
  w3993115: {
    [-1]: [
      [0, 2.95, 4.43],
      [5, 2.95, 4.43],
      [9.5, 1.55, 1.8],
      [12, 1.4, 1.65],
      [18, 1.4, 1.65],
      [28, 1.6, 1.9],
      [32, 1.75, 2.3],
      [48, 1.75, 2.9],
      [63, 1.75, 2.95],
      [66, 2.95, 4.43],
      [69.4, 2.95, 4.43],
    ],
    1: [
      [0, 2.95, 4.43],
      [5, 2.95, 4.43],
      [9.5, 1.55, 1.8],
      [18, 1.45, 1.7],
      [34, 1.25, 1.5],
      [51, 1.2, 1.45],
      [63, 1.15, 1.4],
      [66, 2.95, 4.43],
      [69.4, 2.95, 4.43],
    ],
  },
  // Brunswick Gardens from Maids' Causeway, east side on the right
  w143760220: {
    [-1]: [
      [0, 2.95, 4.43],
      [6, 2.95, 4.43],
      [6.05, 2.95, 4.9],
      [26.4, 2.95, 4.79],
      [26.5, 2.95, 4.7],
      [44, 2.95, 4.5],
      [168.9, 2.95, 4.43],
    ],
    1: [
      [0, 2.95, 4.43],
      [4.8, 2.95, 4.43],
      [8, 1.25, 2.5],
      [21, 1.25, 2.5],
      [26, 2.95, 4.36],
      [42, 2.6, 3.8],
      [66, 2.1, 3.05],
      [71.3, 2.1, 3.05],
      // to the garden wall and the drive behind it
      [71.7, 2.1, 3.36],
      [75.6, 2.32, 3.74],
      [80, 2.95, 4.43],
      [146, 2.95, 4.43],
      [151, 1.75, 2.7],
      [158, 1.75, 2.7],
      [163, 2.95, 4.43],
      [168.9, 2.95, 4.43],
    ],
  },
} satisfies Record<string, Sides>

/** Where a side street leaves no kerb, from one distance to another. */
export const mouths: Record<keyof typeof kerbs, Record<-1 | 1, Vec2[]>> = {
  w147495418: {
    [-1]: [
      [0, 4.6],
      [60.2, 65.8],
      [82.2, 85],
      [113.6, 117.1],
    ],
    1: [
      [0, 4.6],
      [39.4, 42.6],
      [82.4, 86.8],
      [115.8, 117.1],
    ],
  },
  w3993115: {
    [-1]: [
      [0, 4.6],
      [64.8, 69.4],
    ],
    1: [
      [0, 4.6],
      [64.8, 69.4],
    ],
  },
  w143760220: {
    [-1]: [
      [0, 4.6],
      [107, 111.6],
      [164.3, 168.9],
    ],
    1: [
      [0, 4.6],
      [44.5, 51],
      [75.8, 83.4],
      [135.4, 139],
      [164.3, 168.9],
    ],
  },
}

export default {
  ways: Object.keys(kerbs),
  kerbs,
} satisfies PlacePlan
