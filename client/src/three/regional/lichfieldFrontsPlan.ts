import type { PlacePlan } from './places'
import { guards, post, type Yard } from './yardPlan'

type Solids = NonNullable<PlacePlan['solids']>

/** Walls, cars and bins of the front gardens, with the middle of each shrub. Its outer leaves give way. */
export function frontGuards(yard: Yard) {
  const { walls, solids } = guards(yard)
  const shrubs = (yard.shrubs ?? []).map(([x, z, size], i): Solids[number] => [
    'shrub-' + i,
    post([x, z], size * 0.72),
    size,
  ])
  return { walls, solids: [...solids, ...shrubs] }
}
