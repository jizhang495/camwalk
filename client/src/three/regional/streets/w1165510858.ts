import type { StreetStudy } from '../streetStudies'

// Grey interlocking blocks, with a pale strip beside the planting.
// https://www.geograph.org.uk/photo/7675790
// https://www.geograph.org.uk/photo/8385441
export default {
  surface: 'herringbone:#b3afa7',
  walks: [
    [0, -1, 'herringbone:#d7caaa'],
    [1, -1, 'herringbone:#d7caaa'],
    [0, 1, 'grass:#93914c'],
    [1, 1, 'grass:#93914c'],
  ],
  posts: [[1, -1, 15.59, 'lamp', 0.395, 5.434]],
} satisfies StreetStudy
