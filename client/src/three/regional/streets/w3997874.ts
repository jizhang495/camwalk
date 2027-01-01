import type { StreetStudy } from '../streetStudies'

// Merton Street. John Sutton, views both ways along the street.
// https://www.geograph.org.uk/photo/6504484
// https://www.geograph.org.uk/photo/6013654
// The stone lip sits between the tar pavement and the double yellows.
// Distances are from Grantchester Street, in the mapped direction.
export default {
  footway: 2.12,
  tarmac: true,
  posts: [
    [0, -1, 18.22, 'lamp', 0.24, 5.55],
    [0, 1, 77.24, 'pole', 0.245, 6.36],
    [0, -1, 84.91, 'lamp', 0.23, 5.47],
  ],
} satisfies StreetStudy
