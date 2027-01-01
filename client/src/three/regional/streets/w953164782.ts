import type { StreetStudy } from '../streetStudies'

// The block-paved west arm meets asphalt at the corner. A second
// black standard stands beyond the parked cars on the field side.
// https://www.geograph.org.uk/photo/7675790
// https://www.rightmove.co.uk/house-prices/details/dd965a72-d14e-4649-9643-ba67fc812fab
export default {
  walks: [
    [0, -1, 'flags:#ada99e'],
    [1, -1, 'flags:#beb6a1'],
  ],
  posts: [[1, 1, 25.284, 'lamp', 0.165, 5.728]],
  parking: [[1, 12.988, -1.908, 6, true]],
} satisfies StreetStudy
