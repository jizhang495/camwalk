import type { StreetLife } from '../districtRoster'

// Hills Road from the Catholic church towards Station Road. People shop and walk to the station.
// Numbers and pace are estimates.
export default {
  walks: [
    [0, 5.01, 102.6, 30.1, 0.41, 1.13, 2],
    [1, 5.01, 1, 44, 1.69, 1.14, 2],
    [0, -5.01, 3.8, 20.1, 1.68, 1.36, 1],
    [0, -4.91, 102.8, 128.3, 1.62, 1.28, 1],
    [3, 5.01, 10.8, 1, 0.43, 1.34, 1],
    [0, 5.11, 132.8, 116, 0.89, 1.27, 1],
  ],
  stops: [],
} satisfies StreetLife
