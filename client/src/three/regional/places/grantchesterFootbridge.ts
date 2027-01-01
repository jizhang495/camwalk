import { rng } from '../../../art/pixel'
import type { Vec2 } from '../../../geo'
import { region } from '../../../geo/region'
import { absolute, type Kit } from '../../kit'
import { clump, foliage, leafyShrub } from '../../plants'
import { length, nearest } from '../../roadPlan'
import { inCam } from '../../terrainMesh'
import { fringe } from '../grantchesterFringe'
import { weepingWillow } from '../lutyensGarden'
import type { Place } from '../placePainters'
import { willow } from './plans/grantchesterFootbridge'

// John Sutton, 14 July 2026. The path runs under the bank willow.
// https://www.geograph.org.uk/photo/8362257
// https://www.geograph.org.uk/photo/6645550 (same tree, October 2020)
const approach = (id: string) => region.roads.find((f) => f.id === id)!.points
const path = [...approach('w103994027').slice(-3), ...approach('w103994031').slice(0, 2)]
function beside(x: number, z: number, gap: number) {
  for (let i = 1; i < path.length; i++) if (nearest(x, z, path[i - 1], path[i]) < gap * gap) return true
  return false
}

function* paint(k: Kit) {
  weepingWillow(k, willow, (x, z) => (beside(x, z, 1.85) ? 2.88 : 0))
  yield
  // Stop the planted lips before they reach the handrails. Both bank
  // corners extend under the deck at the flared mouth of the ditch.
  yield* fringe(
    k,
    [
      [-980.9, 1712.8],
      [-990.3, 1729],
      [-992.8, 1728.28],
    ],
    false
  )
  yield* fringe(
    k,
    [
      [-995.6, 1732.8],
      [-1007.8, 1748.5],
    ],
    false
  )
  const rand = rng(8362257)
  const green = ['#7b9342', '#96a458', '#7a883d', '#636f35']
  const straw = ['#cdc08b', '#bbaf79', '#c8b38a', '#ae9856']
  // Keep the trodden edge clear. Taller docks and pale seed heads
  // concentrate on the ditch and beside the exposed timber posts.
  function verge(a: Vec2, b: Vec2, spread: number, height: number, hay = false) {
    const steps = Math.ceil(length(a, b) * 8)
    for (let i = 0; i < steps; i++) {
      const t = (i + rand()) / steps
      const x = a[0] + t * (b[0] - a[0]) + (rand() - 0.5) * spread
      const z = a[1] + t * (b[1] - a[1]) + (rand() - 0.5) * spread
      if (beside(x, z, 1.01) || inCam(x, z)) continue
      const y = k.ground(x, z) - 0.087
      const h = height * (0.3 + rand(0.5))
      const seed = rand(6.28)
      clump(k, [x, y, z], h, 0.19 + rand(0.1), green[i % green.length], { seed, cards: 2 })
      if (hay || rand() < 0.3)
        clump(k, [x + 0.04, y, z], h * 1.23, 0.13, straw[i % straw.length], { seed, cards: 1, spikes: true })
    }
  }
  absolute(k, () => {
    verge([-1008, 1726.3], [-997, 1730], 1.4, 0.95)
    verge([-1006, 1723.9], [-993.5, 1727.2], 1.6, 0.89, true)
    verge([-995.2, 1727.2], [-986.1, 1713.9], 2.7, 0.52, true)
    verge([-1003, 1737.6], [-1013.1, 1749.3], 1.9, 0.58, true)
  })
  yield
  absolute(k, () => {
    verge([-1008.1, 1748.2], [-1017.7, 1764], 1.18, 0.68)
    const dock = foliage('#74853c')
    for (const [x, z, spread] of [
      [-996, 1733, 1.12],
      [-996.94, 1734.5, 0.82],
      [-991.1, 1728.36, 1.48],
      [-990.6, 1727.65, 1.18],
      [-988, 1723.3, 1.05],
      [-994.84, 1726.8, 1.27],
      [-995.42, 1726.5, 1.44],
      [-995.9, 1726.3, 1.66],
    ]) {
      leafyShrub(k, [x, k.ground(x, z) - 0.13, z], spread, 0.52 * spread, dock, { cards: 38, seed: rand(6.28) })
    }
  })
  yield
  // The opposite bank has a continuous low fringe beneath the trees.
  absolute(k, () => {
    const leaves = foliage('#61793c')
    for (let i = 0; i < 18; i++) {
      const x = -976.6 - i * 1.32,
        z = 1732 + i * 1.93
      leafyShrub(k, [x, k.ground(x, z) - 0.33, z], 2.77 + rand(), 1.4 + rand(2.1), leaves, {
        cards: 43,
        size: 0.82,
        seed: rand(6.28),
      })
    }
  })
}

export default { paint } satisfies Place
