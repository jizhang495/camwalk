import type { StreetStudy } from '../streetStudies'

// City Road south of the closed piece. All homes have models of their own in blocks/. Cars stand in marked
// bays on the west side, as on https://www.geograph.org.uk/photo/7910403 (28 October 2024). Which bays are
// taken is an estimate. Kerbs, poles and lamps are in places/plans/cityRoad.ts.
export default {
  tarmac: true,
  footway: 1.35,
  parking: [
    [0, 10, -2.02, 2],
    [0, 15.6, -2.17, 0],
    [0, 27, -2.48, 3],
    [0, 33, -2.65, 5],
    [1, 6.1, -3.04, 4],
    [1, 11.9, -3.06, 0],
  ],
} satisfies StreetStudy
