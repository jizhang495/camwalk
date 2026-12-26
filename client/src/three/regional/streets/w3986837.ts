import type { StreetStudy } from '../streetStudies'

// Grafton Street. All homes have models of their own in blocks/. A row of cars stands on the south side:
// https://www.geograph.org.uk/photo/6455909 (27 April 2020). Which bays are taken is an estimate.
// Kerbs and poles are in places/plans/graftonStreet.ts.
export default {
  tarmac: true,
  footway: 1.1,
  parking: [
    [0, 15.8, 2.59, 3],
    [0, 21.4, 2.52, 0],
    [0, 33.6, 2.36, 1],
    [0, 39.4, 2.29, 4],
    [0, 50, 2.15, 2],
    [0, 71.8, 1.89, 5],
    [0, 83, 1.78, 0],
    [0, 88.6, 1.72, 3],
    [0, 97.4, 1.64, 1],
  ],
} satisfies StreetStudy
