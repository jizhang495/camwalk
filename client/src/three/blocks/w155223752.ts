import { clay, ranges } from '../regional/girtonWaterhouse'
import type { BuildingDetail } from './types'

// The square chancel is narrower and shorter than the nave. The smaller
// ridge runs back into the nave's gable. Both are closed on the garden side.
// https://www.girton.cam.ac.uk/events/inauguration-new-chaplain-and-celebration-chapel
export default {
  id: 'w155223752',
  name: 'Girton College Chapel',
  partOf: 'w155223719',
  view: [-2289.4, -2652.6, -2277.25, -2667.35, 5.55],
  eaves: 8.9,
  roofRise: 3.5,
  mass(k, site) {
    return ranges(k, site, {
      eaves: 8.9,
      ridge: 12.4,
      hall: true,
      bays: { 0: 1, 2: 4, 4: 5, 6: 1, 7: 3 },
      roofs: [
        [4, 9.34, 0, 0],
        [6, 7.84, 0, 0, 0, 2.47],
      ],
      side(k, { w }, base, i) {
        if (i !== 7) return false
        for (const s of [-1, 1]) {
          k.box(s * (w / 2 - 0.24), (8.5 + base) / 2, 0.14, 0.47, 8.5 - base, 0.35, clay)
          k.box(s * (w / 2 - 0.24), 8.54, 0.155, 0.58, 0.18, 0.45, 'stone:#debe9a')
        }
        k.box(0, 11.86, 0.06, 0.11, 1.26, 0.12, 'stone:#d9bda3')
        k.box(0, 12.11, 0.06, 0.69, 0.12, 0.12, 'stone:#d9bda3')
        return false
      },
    })
  },
} satisfies BuildingDetail
