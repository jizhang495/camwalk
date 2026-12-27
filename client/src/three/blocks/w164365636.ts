import type { BuildingDetail } from './types'
import { cycleStore } from './clerkMaxwellLockers'

// W052.1 has one continuous 40.55 m outline. Look down from the pavement
// toward the front eave, allowing for the fall from Madingley Road.
// https://www.openstreetmap.org/way/164365636
export default {
  id: 'w164365636',
  name: 'West Cambridge Park and Cycle, Madingley Road row',
  partOf: 'w521551274',
  view: [-1548, -931, -1560.8, -892.9, 0.66],
  ...cycleStore({
    front: 3,
    bays: [5, 5, 5, 5, 5, 5, 5, 5],
    eaves: 2.52,
    rise: 0.62,
    overhang: 0.96,
    paint: 'enamel:#6f8482',
  }),
} satisfies BuildingDetail
