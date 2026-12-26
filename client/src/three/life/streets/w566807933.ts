import type { StreetLife } from '../districtRoster'

// Hills Road past Homerton College and the sixth form colleges. Students walk to and from their
// classes. Numbers and pace are estimates.
export default {
  walks: [
    [2, -4.91, 71.3, 136.9, 0.84, 1.06, 2],
    [5, 5.21, 48.5, 101.5, 1.46, 1.33, 1],
    [4, 5.11, 53.8, 5.5, 0.62, 1.11, 1],
    [2, 5.21, 61.3, 6.3, 0.87, 1.23, 1],
    [4, -5.11, 65.5, 102.8, 1.38, 1.38, 1],
    [1, -5.21, 34.8, 6.3, 0.4, 1.35, 1],
  ],
  stops: [
    [4, -5.51, 53, 'chat', 27],
    [4, -5.41, 54.23, 'chat', 201],
  ],
} satisfies StreetLife
