import type { Vec2 } from '../../../geo'
import { rigid, type Kit } from '../../kit'
import { yawOf } from '../../streetPlan'
import type { Place } from '../placePainters'
import { climber } from '../wychfieldParts'
import { paintYard } from '../yardParts'
import { yard } from './plans/cavendishBacks'

/** In the plane of a front wall, with U from its left end. */
function onWall(k: Kit, a: Vec2, b: Vec2, paint: (k: Kit) => void) {
  const [x, z] = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2],
    half = Math.hypot(b[0] - a[0], b[1] - a[1]) / 2
  rigid(k, k.ground(x, z), () => k.at(x, 0, z, yawOf(a, b), () => k.at(-half, 0, 0, 0, () => paint(k))))
}
const wisteria = ['#a9bd8b', '#93ab76', '#bccb98', '#a4b06c'],
  roses = ['#86a070', '#93ab76', '#f1eee2', '#7b9660', '#ece6d4']

// Fences, sheds, beds and paving around the houses of Cavendish Road and Wetenhall Road.
// The plan names what is measured and what is an estimate. The climber on 5 Wetenhall Road
// with its pierced front wall
// and the white roses of no. 3 stand in the photographs of 2025.
export default {
  *paint(k) {
    yield* paintYard(k, yard)
    onWall(k, [1868.3, 405], [1873.1, 406.2], (k) => {
      climber(k, [0.02, 0.95], [0, 5.1], { seed: 5, leaves: 16, tints: wisteria, size: 0.46, rooted: true })
      climber(k, [0.85, 2.75], [2.85, 3.85], { seed: 8, thick: 0.2, leaves: 18, tints: wisteria, size: 0.46 })
      // White pierced blocks in the front wall.
      for (const x of [0.95, 2.6]) {
        k.box(x, 0.54, 2.42, 1.2, 0.36, 0.255, 'render:#e6e3da')
        for (let i = 0; i < 4; i++)
          for (const y of [0.45, 0.63]) k.box(x + (i - 1.5) * 0.29, y, 2.42, 0.2, 0.1, 0.265, '#6b665c')
      }
    })
    yield
    onWall(k, [1859.7, 402.9], [1866.2, 404.6], (k) => {
      climber(k, [2.25, 3.2], [0, 2.7], { seed: 3, leaves: 17, tints: roses, size: 0.4, rooted: true })
      climber(k, [5.95, 6.65], [0, 2.5], { seed: 4, leaves: 17, tints: roses, size: 0.4, rooted: true })
    })
  },
} satisfies Place
