import type { StreetLife } from '../districtRoster'

// Bateman Street. Pupils and staff of the colleges and schools here walk to and fro. Numbers and
// pace are estimates.
export default {
  walks: [
    [0, -4.16, 74.5, 6.3, 0.47, 1.22, 1],
    [4, 3.86, 8.5, 77, 1.77, 1.26, 1],
    [2, 3.96, 65, 6.3, 1.53, 1.15, 1],
  ],
  stops: [
    [2, -4.26, 64, 'chat', 24],
    [2, -4.16, 65.4, 'chat', 190],
  ],
} satisfies StreetLife
