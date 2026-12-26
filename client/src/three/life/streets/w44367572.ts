import type { StreetLife } from '../districtRoster'

// The shops of Cherry Hinton Road. Neighbours are out for small errands. Numbers and pace are
// estimates.
export default {
  walks: [
    [4, -4.36, 73, 79, 1.21, 0.88, 1, 'browseLeft'],
    [4, -4.46, 62, 72, 1.05, 0.88, 1, 'browseLeft'],
    [4, 3.96, 1.1, 73.2, 1.35, 1.06, 2],
    [0, 3.96, 81.5, 6.3, 0.08, 1.13, 2],
    [1, -3.96, 6.3, 61, 1.82, 1.3, 1],
    [6, -3.56, 6.5, 53.3, 1.16, 1.13, 1],
    [5, 4.06, 43.3, 9.8, 0.25, 1.11, 1],
    [3, -4.06, 6.3, 28.3, 0.57, 1.26, 1],
    [6, 4.06, 79.5, 52.8, 1.57, 1.24, 1],
  ],
  stops: [[6, -4.46, 51, 'shop', -79]],
} satisfies StreetLife
