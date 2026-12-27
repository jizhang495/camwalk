import type { BuildingDetail } from './types'
import { cycleStore } from './clerkMaxwellLockers'

// W052.2, west of path w1575403650. The locker fronts face the cross path.
// https://www.openstreetmap.org/way/164365637
export default {
  id: 'w164365637',
  name: 'West Cambridge Park and Cycle, south row west of the path',
  partOf: 'w521551274',
  view: [-1597, -816, -1581.89, -845.058, 0.81],
  ...cycleStore({
    front: 3,
    bays: [5, 5, 5, 5],
    eaves: 2.51,
    rise: 0.56,
    overhang: 0.83,
    paint: 'enamel:#798e8e',
  }),
} satisfies BuildingDetail
