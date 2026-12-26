import type { StreetLife } from '../districtRoster'

// Victoria Road towards Histon Road. People walk to work and to the shops. Numbers and pace are
// estimates.
export default {
  walks: [
    [12, 4.91, 57.6, 123.9, 0.03, 1.05, 2],
    [9, 5.21, 6.3, 52, 0.56, 1.37, 1],
    [6, -5.11, 1, 18, 0.54, 1.36, 1],
    [0, -5.11, 6.3, 23.3, 0.65, 1.12, 1],
    [12, -5.11, 8.5, 24.6, 0.87, 1.21, 1],
    [3, 5.11, 10.8, 23, 1.29, 1.25, 1],
  ],
  stops: [],
} satisfies StreetLife
