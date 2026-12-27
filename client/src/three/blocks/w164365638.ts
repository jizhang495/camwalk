import type { BuildingDetail } from './types'
import { cycleStore } from './clerkMaxwellLockers'

// The steps descend between W052.3 and W052.5. Set the narrower bank to
// open east towards the path and follow the fall with two short plinths.
// https://www.openstreetmap.org/node/1760048672
export default {
  id: 'w164365638',
  name: 'West Cambridge Park and Cycle, west shelter by the steps',
  partOf: 'w521551274',
  view: [-1593.2, -930, -1597.76, -923.55, 0.64],
  ...cycleStore({
    front: 0,
    bays: [5, 5],
    eaves: 2.65,
    rise: 0.56,
    overhang: 0.17,
    paint: 'enamel:#818e8b',
    reverse: true,
  }),
} satisfies BuildingDetail
