import type { StreetLife } from '../districtRoster'

// Station Road. Office workers and travellers walk between the station and Hills Road, in ones and
// twos. Numbers and pace are estimates.
export default {
  walks: [
    [1, -3.86, 10.2, 77.8, 1.42, 1.01, 2],
    [0, -3.86, 73.4, 149.2, 0.43, 1.2, 2],
    [0, -3.96, 1, 43.8, 1.69, 1.07, 2],
    [2, -3.96, 47.5, 1, 1.24, 1.41, 1],
    [1, 4.06, 57.5, 74.8, 1.43, 1.33, 1],
    [0, -4.06, 155.4, 172.1, 0.81, 1.2, 1],
    [0, -4.36, 50.5, 71.9, 1.73, 1.33, 1],
    [2, 3.96, 27.1, 2, 0.09, 1.18, 1],
  ],
  stops: [
    [0, -4.46, 151.5, 'chat', 21],
    [0, -4.36, 152.83, 'chat', 189],
  ],
} satisfies StreetLife
