import type { StreetLife } from '../districtRoster'

// Union Road beside the chemistry department. Students and staff walk between classes. Numbers and
// pace are estimates.
export default {
  walks: [
    [5, -3.46, 33.1, 12.7, 0.52, 1.11, 1],
    [2, 3.46, 18.6, 1, 0.2, 1.22, 1],
    [0, -3.56, 23.5, 32.5, 1.31, 1.33, 1],
  ],
  stops: [
    [2, -3.56, 26.5, 'chat', 13],
    [2, -3.46, 27.85, 'chat', 198],
  ],
} satisfies StreetLife
