import type { StreetLife } from '../districtRoster'

// The square between the offices off Station Road. People pass on their way to work or lunch.
// Numbers and pace are estimates.
export default {
  walks: [
    [8, -1.3, 78, 3.8, 0.5, 1.15, 2],
    [6, 2, 1, 15.3, 0.28, 1.12, 1],
    [10, 2, 12.8, 1, 0.45, 1.35, 1],
  ],
  stops: [
    [5, -2, 18.5, 'chat', 11],
    [5, -1.9, 19.76, 'chat', 193],
  ],
} satisfies StreetLife
