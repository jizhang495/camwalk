import type { StreetLife } from '../districtRoster'

// Victoria Road from Mitcham’s Corner. Neighbours walk to the shops and the school. Numbers and
// pace are estimates.
export default {
  walks: [
    [4, 5.01, 64.8, 6.3, 1.67, 1.06, 2],
    [5, -5.11, 6.3, 43.3, 1.2, 1.12, 1],
    [0, -5.11, 41.5, 6.3, 1.82, 1.23, 1],
    [3, -4.91, 24.1, 7, 0.79, 1.25, 1],
    [1, 5.21, 13.3, 30.8, 0.66, 1.25, 1],
  ],
  stops: [],
} satisfies StreetLife
