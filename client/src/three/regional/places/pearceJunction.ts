import type { Feature } from '../../../geo'
import { foundationLevel } from '../../foundations'
import type { Kit } from '../../kit'
import { roofPanels } from '../goughRoofPanels'
import { homePlans, roofHeight } from '../homePlan'
import { lamp } from '../kerbPosts'
import { stand } from '../parkerFurniture'
import { hedge, sheet, shrub, type P3 } from '../placeParts'
import type { Place } from '../placePainters'
import { paintHome } from '../suburbanHome'
import plan, { lamps } from './plans/pearceJunction'

// Look west from 5 Pearce Close. The solar bank sits on the shallow
// south slope. The count and spacing of the modules are estimates.
function gable(k: Kit, site: Feature) {
  const [p] = homePlans.get(site.id)!
  paintHome(k, p)
  const { x, z, dx, dz } = p.frame
  k.at(x, p.datum - foundationLevel(site), z, Math.atan2(-dz, dx), () => {
    const left = 0.506 * p.wide - 2.443,
      right = left + 4.886
    const peak = (u: number): P3 => [u, roofHeight(p.main.planes, [u, 0]) - 0.067, 0.022]
    sheet(k, [[left, 5.407, 0.022], [right, 5.407, 0.022], peak(right), peak(4.56), peak(left)], '#e8e6de')
    for (const x of [left, right]) k.box(x, 4.29, 0.035, 0.073, 3.094, 0.074, '#f3f1e8')
    for (const h of [3.268, 4.772]) k.box(0.506 * p.wide, h, 0.044, 4.894, 0.063, 0.056, '#dddcd5')
    roofPanels(k, p, [1.079, 2.129, 3.179], [0.798, 2.446, 4.094, 5.742], 1.009, 1.589)
  })
}

export default {
  homes: { w176178441: gable },
  *paint(k) {
    for (const [at, yaw, height] of lamps) stand(k, at, yaw, () => lamp(k, { side: 1, kind: 'lamp', height }))
    for (const [name, line, depth, height] of plan.walls) {
      hedge(k, line, height, depth, name === 'pearce' ? '#536533' : '#466039')
      yield
    }
    for (const [x, z, h] of [
      [-1301.38, 568.297, 1.517],
      [-1295.426, 569.537, 2.018],
      [-1293.847, 569.597, 2.267],
      [-1292.571, 570.14, 2.867],
      [-1291.826, 571.579, 2.522],
      [-1292.295, 574.253, 2.678],
      [-1322.532, 548.376, 1.776],
      [-1323.725, 548.296, 1.734],
      [-1325.473, 548.279, 2.712],
      [-1332.683, 546.46, 1.926],
      [-1334.751, 545.787, 2.001],
    ])
      shrub(k, x, z, h, h > 2.3 ? '#526834' : '#758543')
    yield
  },
} satisfies Place
