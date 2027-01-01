import type { Vec2 } from '../../../geo'
import { rigid, type Kit } from '../../kit'
import { clippedHedge } from '../clippedHedge'
import { accessiblePairs } from '../orchardHotelBays'
import type { Place } from '../placePainters'
import { pave, shrub } from '../placeParts'
import { paintYard } from '../yardParts'
import { innovation, posts, shrubBeds, yard } from './plans/innovationCourt'

function court(k: Kit) {
  pave(
    k,
    [
      [-0.058, -0.142],
      [33.898, -0.084],
      [34.241, 8.166],
      [21.176, 9.149],
      [14.837, 7.96],
      [6.489, 8.613],
      [0.656, 13.969],
      [-6.146, 13.987],
    ],
    0.037,
    'flags:#a9957e'
  )
  k.at(0, 0.043, 0, 0, () => accessiblePairs(k, 1, 6.443, (x, z) => [6.057 + x, 2.039 + z * 0.813]))
  for (let i = 0; i < 6; i++) {
    const x = 12.898 + 2.737 * i
    pave(
      k,
      [
        [x, 2.264],
        [x + 0.081, 2.264],
        [x + 0.081, 7.616],
        [x, 7.616],
      ],
      0.044,
      'matte:#e2e0cc'
    )
  }
  for (const [i, [x, z]] of posts.entries())
    rigid(k, k.ground(x, z), () => {
      const h = i < 3 ? 0.961 : 1.336
      k.cyl(x, h / 2 - 0.048, z, 0.045, 0.048, h + 0.092, 'metal:#777b7d', 7)
      if (i >= 3) k.box(x, 1.061, z, 0.386, 0.514, 0.057, 'enamel:#913d39')
    })
  for (const line of shrubBeds) clippedHedge(k, line, 0.913, 1.024, '#496937')
  // Low planting on the island inside the half loop, clear of both arms.
  const island = Array.from(
    { length: 16 },
    (_, i): Vec2 => [11.518 + 2.841 * Math.cos((i * Math.PI) / 8), 17.425 + 1.807 * Math.sin((i * Math.PI) / 8)]
  )
  pave(k, island, 0.044, 'aggregate:#6a5342')
  for (let j = 0; j < 9; j++)
    shrub(
      k,
      11.367 + 1.689 * Math.cos(j * 0.699),
      17.431 + 0.967 * Math.sin(j * 0.699),
      0.56 + 0.031 * (j % 3),
      '#778957'
    )
}

export default {
  *paint(k) {
    k.at(...innovation, () => court(k))
    yield* paintYard(k, yard)
  },
} satisfies Place
