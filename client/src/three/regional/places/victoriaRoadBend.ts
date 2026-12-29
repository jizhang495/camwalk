import { region } from '../../../geo/region'
import { rigid, terrain, type Kit } from '../../kit'
import { roadWidth } from '../../roadPlan'
import { bend, part, stripe } from '../madingleyRoad'
import type { Place } from '../placePainters'
import { lamps } from './plans/victoriaRoadBend'

// John Sutton, 19 April 2021, Commons 104043764. Both yellow lines
// follow the north kerb without a break opposite Clare Street. Estimate
// their reach between the service entrance and the track by French's Road.
const road = region.roads.find((f) => f.id === 'w386808585')!
const half = roadWidth(road) / 2
// Ease the small changes of direction, leaving the mapped road, dropped
// kerbs, white centre dashes and walking surfaces on their usual profile.
const axis = part(bend(road.points.slice(3, 9).flatMap(([x, z]) => [x, z, 76])), 4.6)

// Short oval heads, with a small photocell just forward of the shaft.
// Estimate a 660 mm reach from the nearest lamp in Sutton's photograph.
function column(k: Kit, top: number) {
  const steel = 'metal:#a3acb0'
  k.cyl(0, 0.6, 0, 0.076, 0.085, 1.4, steel, 10)
  k.cyl(0, top / 2 + 0.6, 0, 0.048, 0.062, top - 1.2, steel, 10)
  k.box(0, top, 0.1, 0.13, 0.112, 0.32, steel)
  k.ball(0, top + 0.016, 0.35, 0.136, 0.085, 0.32, 'metal:#cbd1d1')
  k.box(0, top - 0.057, 0.385, 0.175, 0.036, 0.43, '#dde2da')
  k.cyl(0, top + 0.102, 0.145, 0.021, 0.036, 0.071, '#495257', 6)
}

export default {
  *paint(k) {
    terrain(k, () => {
      // The worn paint is about a third of the line-to-line pitch.
      for (const inset of [0.36, 0.475]) stripe(k, axis, inset - half, 0.035, 'marking:#b69b55')
    })
    yield
    for (const [[x, z], yaw, height] of lamps)
      rigid(k, k.ground(x, z), () => k.at(x, 0, z, yaw, () => column(k, height)))
  },
} satisfies Place
