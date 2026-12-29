import { rng } from '../../../art/pixel'
import { rigid, type Kit } from '../../kit'
import { foliage, leafyShrub } from '../../plants'
import { signal } from '../coleridgeRoadParts'
import { clump, strapGrass } from '../hauserParts'
import type { Place } from '../placePainters'
import { lampColumn } from '../placeParts'
import { lamps, signals } from './plans/brooklandsCanopy'
import { rail } from './plans/brooklandsJunction'

// Loose grass immediately behind the black rail, keeping the shared path
// unobstructed. Fade into the lawn with a few smaller tufts further back.
function* verge(k: Kit) {
  const r = rng(7179848)
  const leaves = { ...strapGrass, width: 0.28, count: 4, blade: 0.014 }
  for (let i = 1; i < rail.length; i++) {
    const [x, z] = rail[i - 1]
    const dx = rail[i][0] - x,
      dz = rail[i][1] - z
    const d = Math.hypot(dx, dz)
    for (let t = r(0.34); t < d; t += 0.15 + r(0.46)) {
      const back = 0.24 + r(1) ** 2 * 1.25
      const h = (0.17 + r(0.29)) / (1 + 0.67 * back)
      clump(k, [x + (dx * t + dz * back) / d, z + (dz * t - dx * back) / d], { ...leaves, height: h }, r)
    }
    yield
  }
}

export default {
  *paint(k) {
    for (const [point, height, yaw] of lamps) lampColumn(k, ...point, yaw, height)
    for (const [point, yaw, through] of signals) signal(k, point, [yaw], through)
    // The far signal stands outside the playable boundary on the west
    // side of the junction, beyond the end of the public cycleway.
    signal(k, [436.35, 1375.8], [1.24], false)
    yield
    // Shorter cover under the two 4 m crowns. The EA returns drop to
    // 0.7–1.4 m in the gap between them, behind the south cycleway.
    // Bring the irregular, brighter outer leaves down to the bank on
    // the shoulders of each clump, leaving the gap low by the lamp.
    const greens = ['#64833b', '#547737', '#769349'].map(foliage)
    for (const [i, [x, z, h, width = 1.55]] of [
      [456.97, 1389.62, 1.17],
      [458.68, 1390.61, 1.32],
      [460.26, 1391.06, 1.08],
      [461.35, 1392.55, 1.17],
      [462.48, 1393.57, 1.35],
      [464.36, 1392.6, 1.06],
      [457.27, 1389.27, 2.25, 1.5],
      [459.38, 1389.39, 3.27, 2.01],
      [460.11, 1389.2, 1.88, 1.25],
      [462.22, 1392.16, 2.33, 1.52],
      [463.49, 1392.12, 3.05, 1.99],
    ].entries()) {
      rigid(k, k.ground(x, z), () =>
        leafyShrub(k, [x, -0.04, z], width, h, greens[i % greens.length], { seed: i, cards: h > 2 ? 96 : 58 })
      )
    }
    yield
    yield* verge(k)
  },
} satisfies Place
