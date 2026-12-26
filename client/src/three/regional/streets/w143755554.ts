import type { StreetStudy } from '../streetStudies'

// Catharine Street, the short two-way end at Mill Road. Its homes are in
// w582485527.ts and its lines and signs in ../places/catharineSouth.ts. Pavements,
// the pole and the cars in front of 1 to 7 as in the photographs at
// https://www.geograph.org.uk/photo/5999612 (13 December 2018),
// https://www.geograph.org.uk/photo/6927590 (3 October 2020) and
// https://www.geograph.org.uk/photo/8058106 (27 May 2025). The pole is within 3 m.
export default {
  footway: 1.55,
  tarmac: true,
  posts: [[0, 1, 35.4, 'pole']],
  parking: [
    [0, 39.4, -1.92, 4],
    [0, 48.2, -1.92, 1],
  ],
} satisfies StreetStudy
