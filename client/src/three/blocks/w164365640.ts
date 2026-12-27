import type { BuildingDetail } from './types'
import { cycleStore } from './clerkMaxwellLockers'

// W052.5, on the opposite side of the footway from w164365638.
// https://www.openstreetmap.org/node/1760048656
export default {
  id: 'w164365640',
  name: 'West Cambridge Park and Cycle, east shelter by the steps',
  partOf: 'w521551274',
  view: [-1594, -926, -1589, -917.5, 0.62],
  ...cycleStore({
    front: 2,
    bays: [5, 5],
    eaves: 2.67,
    rise: 0.61,
    overhang: 0.19,
    paint: 'enamel:#758b8a',
  }),
} satisfies BuildingDetail
