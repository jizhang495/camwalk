import type { StreetLife } from '../districtRoster'

// Histon Road. Neighbours walk to the shops and the recreation ground. Numbers and pace are
// estimates.
export default {
  walks: [
    [4, 5.01, 13.8, 5.8, 1.91, 0.92, 1, 'browseLeft'],
    [1, -4.41, 158.1, 85.7, 0.8, 1.04, 2],
    [1, 4.71, 231.9, 164.8, 1.43, 1.25, 1],
    [1, -4.71, 1, 53, 0.14, 1.42, 1],
    [3, 4.71, 50.7, 6.5, 0.32, 1.31, 1],
    [7, 4.71, 6.3, 37.3, 0.53, 1.22, 1],
    [1, -4.21, 291.8, 251.9, 1.53, 1.22, 1],
    [4, -4.51, 18.5, 6.3, 1.38, 1.22, 1],
  ],
  stops: [],
} satisfies StreetLife
