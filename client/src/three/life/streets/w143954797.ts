import type { StreetLife } from '../districtRoster'

// Tenison Road. People walk between Mill Road and the station all day. Numbers and pace are
// estimates.
export default {
  walks: [
    [1, 3.86, 109.7, 168, 1.74, 1.24, 1],
    [2, 3.86, 10.1, 62.5, 0.68, 1.18, 1],
    [1, -3.96, 57.3, 6.3, 0.5, 1.31, 1],
    [4, -3.76, 1, 46, 0.07, 1.12, 1],
  ],
  stops: [],
} satisfies StreetLife
