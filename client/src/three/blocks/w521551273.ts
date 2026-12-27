import type { BuildingDetail } from './types'
import { cycleStore } from './clerkMaxwellLockers'

// The shorter W052.10 roof keeps the drive from Clerk Maxwell Road open.
// https://www.openstreetmap.org/way/521551273
export default {
  id: 'w521551273',
  name: 'West Cambridge Park and Cycle, south side of the entrance',
  partOf: 'w521551274',
  view: [-1520.491, -845.371, -1534.958, -848.764, 1],
  ...cycleStore({
    front: 2,
    bays: [4, 5, 4],
    eaves: 2.6,
    rise: 0.71,
    overhang: 0.15,
    paint: 'enamel:#829592',
  }),
} satisfies BuildingDetail
