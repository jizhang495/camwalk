import type { StreetLife } from '../districtRoster'

// Stretten Avenue. Neighbours are out on both pavements. Numbers and pace are estimates.
export default {
  walks: [
    [13, -4.71, 79.5, 7.5, 0.09, 1.19, 1],
    // Walk midway between the east pole and lamp guards (4 m) and the back of the pavement (5.08 m).
    [9, 4.54, 65.6, 3.1, 0.68, 1.2, 1],
    [15, -4.41, 45, 1, 0.04, 1.39, 1],
  ],
  stops: [],
} satisfies StreetLife
