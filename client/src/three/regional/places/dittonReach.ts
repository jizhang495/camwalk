import { rng } from '../../../art/pixel'
import type { Vec2 } from '../../../geo'
import { absolute, type Kit } from '../../kit'
import { clump, foliage, leafyShrub } from '../../plants'
import { length } from '../../roadPlan'
import { fringe } from '../grantchesterFringe'
import type { Place } from '../placePainters'

// The Reach (w148820820), downstream of the Chisholm Trail. John Sutton
// on 18 June 2026 and 18 July 2024. Triangulate the scrub at the bend
// from the two approach angles. Species and height are estimates.
// https://www.geograph.org.uk/photo/8344613
// https://www.geograph.org.uk/photo/7824587
const edge: Vec2[] = [
  [2696, -1784.4],
  [2700.1, -1790.3],
  [2704.5, -1789.3],
  [2725.1, -1791.6],
  [2730.9, -1793.4],
  [2740.3, -1793.4],
  [2761.5, -1797.5],
]
function* paint(k: Kit) {
  yield* fringe(k, edge.slice(0, 4), false)
  yield* fringe(k, edge.slice(3), true)
  const rand = rng(8344613)
  for (const [x, z, w, h] of [
    [2719.8, -1790.15, 2.75, 0.93],
    [2721.85, -1789.95, 3.35, 1.68],
    [2724.3, -1790.05, 4.14, 2.5],
    [2726.2, -1791.1, 3.36, 2.26],
    [2728.05, -1791.16, 3.8, 2.32],
    [2729.3, -1792.25, 2.6, 1.75],
  ]) {
    absolute(k, () => {
      const leaves = foliage(h > 2 ? '#586e34' : '#6e7f39')
      leafyShrub(k, [x, k.ground(x, z) - 0.09, z], w, h, leaves, {
        seed: rand(6.28),
        cards: Math.round(20 * w * h),
      })
    })
    yield
  }
  // The remaining grass is cropped short. On the outer bend, Sutton's
  // June view shows tall rushes breaking above the one-metre bank.
  for (let i = 1; i < edge.length; i++) {
    const a = edge[i - 1],
      b = edge[i],
      dx = b[0] - a[0],
      dz = b[1] - a[1],
      d = length(a, b),
      steps = Math.ceil(d * 4)
    absolute(k, () => {
      for (let j = 0; j < steps; j++) {
        const t = (j + rand()) / steps
        const u = (0.34 + rand(0.66)) / d
        const x = a[0] + t * dx,
          z = a[1] + t * dz
        const dryX = x - u * dz,
          dryZ = z + u * dx
        const spikes = rand() < 0.14
        clump(
          k,
          [dryX, k.ground(dryX, dryZ) - 0.056, dryZ],
          0.15 + rand(spikes ? 0.41 : 0.19),
          0.13,
          spikes ? '#b9ad73' : '#849649',
          { seed: rand(6.28), cards: 2, spikes }
        )
        if (i < 4) continue
        const y = k.ground(x, z)
        const wet = (0.27 + rand(0.36)) / d
        const height = 0.36 + Math.sin(x * 1.3) * 0.12 + rand(0.34)
        clump(k, [x + wet * dz, -0.08, z - wet * dx], y + height, 0.38, '#789737', {
          seed: rand(6.28),
          cards: 5,
        })
        clump(k, [x, y - 0.13, z], height, 0.51, '#839845', { seed: rand(6.28), cards: 4 })
      }
    })
    yield
  }
  // A tussock overhanging the downstream end of the turf.
  absolute(k, () => {
    const [x, z] = edge[edge.length - 1]
    clump(k, [x, k.ground(x, z) - 0.17, z], 0.71, 0.94, '#899647', { cards: 23 })
  })
}
export default { paint } satisfies Place
