import type { StreetLife } from '../districtRoster'

// Fitzroy Street. Shoppers walk between the Grafton and the Kite on the pedestrian paving. Two of
// them have stopped to talk. Numbers and pace are estimates.
export default {
  walks: [
    [1, -0.4, 1.3, 54.4, 1.02, 1, 2],
    [3, -1.9, 25.8, 1, 1.44, 1.16, 2],
    [2, 0.7, 1, 45.8, 0.66, 1.19, 2],
    [0, 2, 3, 11.8, 0.72, 1.27, 1],
    [4, 2, 1, 11.5, 1.89, 1.1, 1],
    [1, -1.9, 24.6, 3.8, 1.17, 1.21, 1],
    [2, -1.1, 28.6, 44.8, 1.16, 1.37, 1],
  ],
  stops: [
    [3, 2, 8.5, 'chat', 13],
    [3, 1.9, 9.85, 'chat', 191],
  ],
} satisfies StreetLife
