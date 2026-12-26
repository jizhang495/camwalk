import type { StreetLife } from '../districtRoster'

// De Freville Avenue. A quiet street of homes: neighbours on their way to the river
// or the shops, and two who have stopped to talk. All keep to the garden side of the
// footways, away from trees, posts and gates. Numbers and pace are estimates.
export default {
  walks: [
    [2, 5.6, 14, 66, 0.3, 1.28, 1],
    [2, -5.7, 98, 40, 1.1, 1.2, 1],
    [3, 5.6, 80, 24, 0.7, 1.24, 2],
    [4, -5.7, 12, 60, 1.5, 1.3, 1],
  ],
  stops: [
    [3, -5.6, 46.2, 'chat', 15],
    [3, -5.65, 47.4, 'chat', 195],
  ],
} satisfies StreetLife
