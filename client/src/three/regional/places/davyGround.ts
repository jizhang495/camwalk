import { terrain, type Kit } from '../../kit'
import { paintAvenueTree } from '../avenueTrees'
import { pave, shrub } from '../placeParts'
import type { Place } from '../placePainters'
import { paintYard, stand, stripe } from '../yardParts'
import { garden, green, planters, red, road, roadside, slabs, yard } from './plans/davyGround'

// The centre line of Davy Road and the parking bay along the green:
//   https://www.geograph.org.uk/photo/7055549 (29 December 2021)
//   https://www.geograph.org.uk/photo/7661017 (29 November 2023)
// The plan names the sources of all else.
const worn = 'marking:#c9c6ba'

function planter(k: Kit, { at, w, d, high, bed }: (typeof planters)[number], i: number) {
  const timber = ['#8b7355', '#7f6a4f', '#94795a'][i % 3]
  stand(k, at, garden.yaw, () => {
    if (!bed) {
      k.box(0, high / 2 - 0.05, 0, w, high + 0.1, d, 'stone:#c3b292')
      k.box(0, high, 0, w + 0.06, 0.06, d + 0.06, timber)
      return
    }
    for (const s of [-1, 1]) {
      k.box((s * (w - 0.1)) / 2, high / 2 - 0.05, 0, 0.1, high + 0.1, d, timber)
      k.box(0, high / 2 - 0.05, (s * (d - 0.1)) / 2, w, high + 0.1, 0.1, timber)
    }
    k.box(0, high - 0.12, 0, w - 0.15, 0.1, d - 0.15, '#5b4c3b')
  })
  if (bed)
    terrain(k, () => {
      const c = Math.cos(garden.yaw),
        s = Math.sin(garden.yaw)
      for (const [j, v] of [-0.85, -0.05, 0.8].entries())
        shrub(
          k,
          at[0] + v * s,
          at[1] + v * c,
          0.62 + ((i + j) % 3) * 0.08,
          ['#6d8a4c', '#8d6f8a', '#5f7f45'][(i + j) % 3]
        )
    })
}

export default {
  *paint(k) {
    stripe(k, road, [58, 263], 0, { wide: 0.09, dash: 1, gap: 0.95, finish: worn })
    yield
    stripe(k, road, [204, 258], -1.2, { wide: 0.09, dash: 1, gap: 0.9, finish: worn })
    yield
    pave(k, green, -0.05, 'grass:#78a556')
    pave(k, slabs, 0.01, 'flags:#b9b4aa')
    pave(k, red, 0.018, 'pavement:#b0584c')
    yield
    for (const [i, item] of planters.entries()) planter(k, item, i)
    yield
    yield* paintYard(k, yard)
    for (const tree of roadside) {
      paintAvenueTree(k, tree)
      yield
    }
  },
} satisfies Place
