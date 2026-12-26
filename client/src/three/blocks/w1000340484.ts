import type { BuildingDetail } from './types'
import { williamSmithCourt } from './williamSmithCourt'

// The east wall abuts w1000340483 for its first 8.16 metres. The path
// w1000340467 ends at the centre of the opposite wall, on the lawn.
// https://www.openstreetmap.org/way/1000340484
// Bush & Co, October 2024 availability, cover. Gable and service windows
// from the same development, adapted to this narrower return.
// https://alto5-alto-media.s3.amazonaws.com/KBV2N6rHQVDkqhXUdi7B8Dj6uVQ/F2dVl9paEy7EcrTtVgqdmpIIKVk/Brochure/%5B0%5D/d9UZUDcJJkCOvHC6dpTocw.pdf#page=1
export default {
  id: 'w1000340484',
  name: 'William Smith Close, west return of the north court',
  partOf: 'w1000340483',
  view: [1580.539, 789.268, 1593.809, 791.962, 3.465],
  ...williamSmithCourt({
    front: 2,
    // This foundation is 9 cm higher than that of the north wing.
    ground: 2.53,
    eaves: 7.86,
    ridge: 9.9,
    walls: { 0: ['.ws'], 1: ['.W'], 2: ['WngnW', 'WnDnW'], 3: ['nw'] },
    widths: {
      0: [8.16, 3.03, 2.38],
      1: [2.17, 4.46],
      2: [2.44, 2.92, 2.85, 2.92, 2.44],
      3: [3.96, 2.67],
    },
    clad: { 2: ['r...r', '.....'] },
  }),
} satisfies BuildingDetail
