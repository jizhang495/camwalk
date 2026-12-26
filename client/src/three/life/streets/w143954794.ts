import type { StreetLife } from '../districtRoster'

// Mawson Road. Neighbours walk to Mill Road and back. Numbers and pace are estimates.
export default {
  walks: [
    [3, 3.81, 101.6, 29.6, 1.42, 1.42, 1],
    [4, -3.61, 52, 21.3, 1.6, 1.18, 1],
    [0, -3.61, 6.3, 33, 0.42, 1.43, 1],
  ],
  stops: [],
} satisfies StreetLife
