import type { StreetLife } from '../districtRoster'

// East Road beside Anglia Ruskin University. Students walk to and from lectures. Numbers and pace
// are estimates.
export default {
  walks: [
    [3, -5.01, 6.3, 35.5, 1.82, 1.08, 2],
    [0, -5.01, 51.2, 68.6, 0.49, 1.16, 2],
    [1, -5.21, 74.9, 57.2, 0.85, 1.29, 1],
    [0, 5.31, 20.6, 4.6, 0.81, 1.18, 1],
    [1, 4.41, 14.5, 50.5, 1.45, 1.24, 1],
    [3, 5.11, 6.3, 35.5, 1.84, 1.42, 1],
    [0, 4.51, 52.7, 35.3, 1.21, 1.28, 1],
    [0, -4.71, 22.7, 3.6, 1.35, 1.12, 1],
  ],
  stops: [
    [2, 5.51, 20, 'chat', 20],
    [2, 5.41, 21.39, 'chat', 200],
  ],
} satisfies StreetLife
