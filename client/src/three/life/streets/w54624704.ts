import type { StreetLife } from '../districtRoster'

// Norfolk Street. Neighbours walk to the shops and pubs of the street. Numbers and pace are
// estimates.
export default {
  walks: [
    [3, 3.76, 39.8, 76.8, 1.98, 1.14, 1],
    [1, -3.86, 40.6, 15.7, 0.53, 1.39, 1],
    [3, -3.76, 17, 6.3, 1.74, 1.22, 1],
  ],
  stops: [
    [1, -4.06, 48.5, 'chat', 20],
    [1, -3.96, 49.88, 'chat', 203],
  ],
} satisfies StreetLife
