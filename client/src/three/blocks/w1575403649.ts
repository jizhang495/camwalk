import type { BuildingDetail } from './types'
import { cycleStore } from './clerkMaxwellLockers'

// Distinct eastern half of the southern run. Preserve the opening to the west.
// https://www.openstreetmap.org/way/1575403649
export default {
  id: 'w1575403649',
  name: 'West Cambridge Park and Cycle, south row east of the path',
  partOf: 'w521551274',
  view: [-1586.7, -813, -1559.786, -839.658, 0.83],
  ...cycleStore({
    front: 3,
    bays: [5, 5, 5, 5],
    eaves: 2.55,
    rise: 0.56,
    overhang: 0.83,
    paint: 'enamel:#839896',
    reverse: true,
  }),
} satisfies BuildingDetail
