import { evergreen } from '../emmanuelNewCourt'
import { bench, evergreens, gardenWall, grounds, house, houseCorners, pond, pots } from '../anLacPlan'
import { pave } from '../placeParts'
import type { Place } from '../placePainters'
import { edge, paintYard, stand } from '../yardParts'

// Drive and gardens of An Lac House. The gate is painted with the house, in anLacParts.ts.
const [[ax, az], [bx, bz]] = houseCorners,
  yaw = Math.atan2(-(bz - az), bx - ax)

export default {
  *paint(k) {
    // Lawns under the paths.
    pave(k, [house([-5, -7.6]), house([25, -7.6]), house([25, 0.6]), house([-5, 0.6])], -0.004, 'grass:#8fae5e')
    pave(k, [house([10.9, 9]), house([21.7, 9]), house([21.7, 31]), house([10.9, 31])], -0.004, 'grass:#93b45f')
    yield
    yield* paintYard(k, grounds)
    // Brick wall with brown laths and a pale coping, at right angles to the front.
    edge(k, { kind: 'wall', line: gardenWall, height: 1.9, tint: 'brick:#9a7848', coping: 'stone:#cdbf9b', depth: 0.24 })
    stand(k, [(gardenWall[0][0] + gardenWall[1][0]) / 2, (gardenWall[0][1] + gardenWall[1][1]) / 2], yaw + Math.PI / 2, () => {
      for (const s of [-1, 1]) {
        for (let i = 0; i <= 9; i++) k.box((i / 9 - 0.5) * 1.8, 0.98, s * 0.15, 0.028, 1.5, 0.02, '#75492f')
        for (let i = 0; i <= 8; i++) k.box(0, 0.98 + (i / 8 - 0.5) * 1.5, s * 0.168, 1.8, 0.028, 0.02, '#75492f')
      }
    })
    yield
    stand(k, pond, 0, () => {
      k.cyl(0, 0.2, 0, 1.05, 1.05, 0.46, '#33453b', 20)
      k.cyl(0, 0.44, 0, 0.98, 0.98, 0.02, 'glass:#5c6a3c', 20)
    })
    for (const [i, at] of pots.entries())
      stand(k, at, yaw, () => {
        k.cyl(0, 0.17, 0, 0.17, 0.12, 0.34, '#b4683f', 10)
        k.ball(0, 0.44, 0, 0.18, 0.16, 0.18, i % 2 ? '#6f8a45' : '#8a9a4c')
      })
    // Bench in the corner by the dining room, and a white garden chair.
    stand(k, bench, yaw + Math.PI, () => {
      for (const y of [0.44, 0.7, 0.86]) k.box(0, y, y > 0.5 ? -0.2 : 0, 1.5, 0.05, y > 0.5 ? 0.03 : 0.42, '#6d5438')
      for (const x of [-0.68, 0.68]) k.box(x, 0.32, -0.02, 0.06, 0.66, 0.42, '#6d5438')
    })
    yield
    for (const [i, [[x, z], h, half]] of evergreens.entries()) {
      evergreen(k, x, z, h, half, 31 + i, false)
      yield
    }
  },
} satisfies Place
