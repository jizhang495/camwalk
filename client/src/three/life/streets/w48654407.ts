import type { StreetLife } from '../districtRoster'

// Grantchester High Street. Keep off the island at the Green Man and
// out of the path entrance at the church. The last visitor looks across
// at Wrights Row. Numbers and pace are estimates.
// https://www.geograph.org.uk/photo/7639892
// https://www.geograph.org.uk/photo/7029488
export default {
  walks: [
    [1, 3.87, 4.2, 39.1, 0.21, 1.16, 1],
    [6, -3.87, 8, 41, 0.43, 1.13, 2],
    [11, -3.79, 5.4, 30.2, 1.5, 1.37, 1],
  ],
  stops: [[15, 3.92, 10.9, 'photo', -100]],
} satisfies StreetLife
