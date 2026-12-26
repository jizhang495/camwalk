import type { StreetStudy } from '../streetStudies'

// Brookfields from Montreal Road to the bend. Its homes are rows of w132851734.ts.
// https://www.geograph.org.uk/photo/1866635 (1 May 2010) and 6923008 (2020) show narrow
// tarmac footways, a lamp on the north side and cars against the south kerb. Places
// along the kerbs are estimates.
export default {
  tarmac: true,
  footway: 1.5,
  posts: [[0, -1, 16, 'lamp']],
  parking: [
    [0, 23.5, 2.5, 4],
    [0, 29.8, 2.5, 1],
    [0, 41.5, 2.5, 3],
  ],
} satisfies StreetStudy
