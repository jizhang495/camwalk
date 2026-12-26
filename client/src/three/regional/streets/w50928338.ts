import type { StreetStudy } from '../streetStudies'

// Milford Street. Its homes are in w54624704.ts, and the kerbs, lines and cars in
// ../places/plans/milfordStreet.ts. Tarmac on both pavements, and a telegraph pole and a lamp close
// together before 15a, on 24 March 2019: https://www.geograph.org.uk/photo/6096438. The second lamp
// is an estimate.
export default {
  tarmac: true,
  posts: [
    [0, 1, 40.3, 'pole'],
    [0, 1, 36, 'lamp'],
    [0, 1, 65, 'lamp'],
  ],
} satisfies StreetStudy
