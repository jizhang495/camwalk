import type { StreetLife } from '../districtRoster'

// Coleridge Road beside the recreation ground. One person waits at the bus shelter. Numbers and
// pace are estimates.
export default {
  walks: [
    [0, 4.36, 87.4, 12.9, 0.52, 1.19, 2],
    [2, 4.96, 102.1, 34, 1.77, 1.08, 1],
    [1, -4.66, 1, 63.2, 0.63, 1.17, 1],
    [0, 4.66, 95.7, 159, 0.16, 1.07, 1],
  ],
  stops: [[1, -3.36, 11.5, 'wait', 141]],
} satisfies StreetLife
