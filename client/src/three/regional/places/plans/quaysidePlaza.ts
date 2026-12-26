import type { PlacePlan } from '../../places'
import {
  along,
  bins,
  hoops,
  kiosk,
  post,
  posts,
  rail,
  seats,
  stepRail,
  tables,
  totem,
  trees,
  wall,
} from '../../quaysidePlazaPlan'
import { boxAt } from '../../laidStreet'

// The quay and the square at Quayside. Its figures and their photographs stand
// in quaysidePlazaPlan.ts.
type Solid = [string, ReturnType<typeof post>, number]
export default {
  bounds: [-60, -688, -3, -629],
  // The map draws this outline round the whole square. Its side along the river is the wall.
  closed: ['w128363757'],
  trees,
  walls: [
    ['river', wall, 0.5, 0.45],
    ['rail', rail, 0.3, 1.25],
    ['steps', stepRail, 0.3, 1.25],
  ],
  solids: [
    ...hoops.map(({ at, yaw, bikes }, i): Solid => ['hoop-' + i, boxAt(at, yaw, 1.75, bikes > 1 ? 0.8 : 0.6), 0.95]),
    ...seats.map((p, i): Solid => ['seat-' + i, boxAt(p, along, 1.9, 0.5), 0.46]),
    ...bins.map((p, i): Solid => ['bin-' + i, post(p, 0.55), 1.1]),
    ...posts.map((p, i): Solid => ['post-' + i, post(p, 0.2), 1.05]),
    ...tables.map(({ at, yaw }, i): Solid => ['table-' + i, boxAt(at, yaw, 1.5, 1.5), 0.85]),
    ['totem', boxAt(totem.at, totem.yaw, 0.62, 0.3), 2.2],
    ['kiosk', boxAt(kiosk.at, kiosk.yaw, 0.95, 0.95), 2.5],
  ],
} satisfies PlacePlan
