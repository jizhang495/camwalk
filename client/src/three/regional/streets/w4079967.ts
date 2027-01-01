import type { StreetStudy } from '../streetStudies'

// The 2025 draft appraisal, cover and page 26, and the December 2026
// photograph at No. 15 show tar paths. Keep the flint boundary opposite.
// The lamp carrying the pedestrian sign stands further back at the wall,
// so its own position and base are in the Old House grounds.
export default {
  walks: [
    [1, -1, 'asphalt:#918e89'],
    [1, 1, 'asphalt:#898783'],
    [2, -1, 'asphalt:#918e89'],
    [2, 1, 'asphalt:#898783'],
    [3, 1, 'asphalt:#928d87'],
  ],
  posts: [
    [2, 1, 4.108, 'lamp', 0.273, 6.018],
    [3, 1, 4.962, 'pole', 1.615, 7.624],
    [3, 1, 32.574, 'lamp', 0.256, 5.485],
  ],
} satisfies StreetStudy
