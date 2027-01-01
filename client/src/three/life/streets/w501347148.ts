import type { StreetLife } from '../districtRoster'

// The Market Square at Eddington. Residents shop at the supermarket and meet outside. Numbers and
// pace are estimates.
export default {
  walks: [
    // Pass on the square side of the produce stand and café planters.
    [16, -6.2, 44, 1, 1.37, 1.17, 2],
    [11, 2, 11.3, 1, 0.93, 1.1, 1],
    [8, -1, 1, 37.8, 1.41, 1.28, 1],
    [1, -0.6, 1, 34.3, 1.08, 1.31, 1],
  ],
  stops: [
    [8, -2, 27, 'chat', 22],
    [8, -1.9, 28.32, 'chat', 200],
  ],
} satisfies StreetLife
