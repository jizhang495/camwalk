import type { StreetLife } from '../districtRoster'

// Park Street. One walker on each pavement and two people talking near the
// theatre. The forecourts, the cycle stands and both doors stay clear.
export default {
  walks: [
    [3, 3.62, 21.5, 38, 0.35, 1.18, 1],
    [3, -3.62, 5, 37, 1.2, 1.3, 1],
  ],
  stops: [
    [3, 4.02, 16.6, 'chat', 20],
    [3, 4, 17.84, 'chat', 197],
  ],
} satisfies StreetLife
