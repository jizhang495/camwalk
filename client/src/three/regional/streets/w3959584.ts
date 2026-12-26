import type { StreetStudy } from '../streetStudies'

// Wetenhall Road. Both pavements are dark tarmac in the photographs of 2025 offered with 3
// Wetenhall Road, and a timber pole stands in front of 1A. The other pole and the cars are
// estimates. The homes on the north side are in w43666135.ts.
export default {
  tarmac: true,
  posts: [
    [0, 1, 83.5, 'pole'],
    [0, 1, 46, 'pole'],
  ],
  parking: [
    [0, 91, 1.95, 3],
    [0, 43, 1.95, 5],
    [0, 60, -1.95, 1],
    [0, 72.5, -1.95, 6],
  ],
} satisfies StreetStudy
