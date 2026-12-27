import type { BuildingDetail } from './types'
import { cycleStore } from './clerkMaxwellLockers'

// W052.9, north of the drive. Keep the one public view outside the car park.
// https://www.openstreetmap.org/way/521551274
// https://www.cl.cam.ac.uk/~mrd45/wcam/c05_design_and_access.pdf#page=33
export default {
  id: 'w521551274',
  name: 'West Cambridge Park and Cycle',
  aliases: ['Cambridge West Car Park 3'],
  view: [-1519, -856.5, -1532, -865.7, 0.98],
  ...cycleStore({
    front: 2,
    bays: [5, 6, 6, 5, 6, 5],
    eaves: 2.56,
    rise: 0.71,
    overhang: 0.14,
    paint: 'enamel:#758c89',
  }),
} satisfies BuildingDetail
