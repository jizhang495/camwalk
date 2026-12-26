import type { StreetStudy } from '../streetStudies'

// City Road north of the closed piece, where all homes have models of their own in blocks/. Cars as on
// https://www.geograph.org.uk/photo/7773542 (14 May 2024) and /4363314 (9 February 2015): beside the bollards,
// at 45 and 46 and before 48 to 54. Which bays are taken is an estimate.
// Kerbs, poles and lamps are in places/plans/cityRoad.ts.
export default {
  tarmac: true,
  footway: 1.35,
  parking: [
    [0, 3.2, 0.95, 1],
    [0, 4.6, -3.4, 3],
    [1, 9.2, -3.03, 5],
    [2, 7.4, -1.79, 0],
    [2, 19.9, -1.58, 1],
  ],
} satisfies StreetStudy
