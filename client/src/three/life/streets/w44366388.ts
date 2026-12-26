import type { StreetLife } from '../districtRoster'

// Regent Street. People walk between the centre and Hills Road past the shops and restaurants. The
// pavements are too narrow for two abreast. Numbers and pace are estimates.
export default {
  walks: [
    [1, -4.06, 82.8, 88.8, 0.15, 0.83, 1, 'browseLeft'],
    [2, -4.06, 3.5, 14.5, 1.96, 0.87, 1, 'browseLeft'],
    [1, 3.86, 71, 6.3, 1.36, 1.17, 1],
    [3, 3.76, 114.3, 147.9, 1.4, 1.25, 1],
    [3, 4.06, 42.1, 3.8, 0.88, 1.09, 1],
    [0, -3.76, 7.3, 28.3, 0.95, 1.35, 1],
    [1, -3.86, 64.7, 80.8, 0.53, 1.17, 1],
    [2, 3.76, 1, 32.5, 0.67, 1.15, 1],
  ],
  stops: [[0, 4.06, 18, 'shop', 102]],
} satisfies StreetLife
