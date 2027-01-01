import { rng } from '../../../art/pixel'
import type { Vec2 } from '../../../geo'
import { region } from '../../../geo/region'
import { absolute, type Kit } from '../../kit'
import { clump, foliage, leafyShrub } from '../../plants'
import { length, nearest } from '../../roadPlan'
import { clippedHedge } from '../clippedHedge'
import { millHouse } from '../grantchesterMillHouse'
import { weepingWillow } from '../lutyensGarden'
import type { Place } from '../placePainters'
import { hedge, willow } from './plans/grantchesterMillPond'

// From Mill Way in March and November, https://www.geograph.org.uk/photo/8270647
// and https://www.geograph.org.uk/photo/8188426. Rushes break the bank between
// the willows. Opposite them only the short blades survive by the crossing.
function* paint(k: Kit) {
  const path = region.roads.find((r) => r.id === 'w24992680')!.points
  weepingWillow(k, willow, (x, z) =>
    path.some((b, i) => i > 0 && nearest(x, z, path[i - 1], b) < 2.2 ** 2) ? 2.9 : 0
  )
  yield
  clippedHedge(k, hedge, 2.48, 0.64, '#4c6b38')
  yield
  const rand = rng(5235326)
  const greens = ['#718647', '#778838', '#657640', '#948e50']
  function fringe(a: Vec2, b: Vec2, height: number) {
    const count = Math.ceil(length(a, b) * 6)
    for (let i = 0; i < count; i++) {
      const t = (i + rand()) / count
      const x = a[0] + (b[0] - a[0]) * t + rand(0.36) - 0.18
      const z = a[1] + (b[1] - a[1]) * t + rand(0.36) - 0.18
      const y = k.ground(x, z) - 0.085
      const h = height * (0.42 + rand(0.62))
      const dry = rand() < 0.28
      clump(k, [x, y, z], h, 0.1 + rand(0.16), dry ? '#aba071' : greens[i % greens.length], {
        cards: 3,
        spikes: dry,
        seed: rand(6.28),
      })
    }
  }
  absolute(k, () => {
    // The thin coppice above the reed bed is bare in March.
    for (const [x, z, h] of [
      [-1351.1, 3134.92, 2.38],
      [-1349.8, 3134.85, 2.92],
      [-1348.1, 3133.62, 2.54],
    ]) {
      const y = k.ground(x, z)
      for (let i = 0; i < 11; i++) {
        const off = rand(1.68) - 0.84
        k.rod(
          x + off / 3,
          y - 0.1,
          z,
          x + off,
          y + h * (0.61 + rand(0.41)),
          z + rand(1.2) - 0.6,
          0.019,
          '#857052',
          4
        )
      }
      leafyShrub(k, [x, y, z], 2.26, h, foliage('#758546'), { cards: 128, seed: rand(6.28) })
    }
    fringe([-1352.8, 3136.24], [-1347.2, 3133.78], 1.35)
    fringe([-1333.6, 3159.84], [-1329.3, 3158.28], 0.43)
    fringe([-1329.3, 3158.28], [-1325.7, 3154.4], 0.47)
  })
}

export default { paint, homes: { w108883409: millHouse } } satisfies Place
