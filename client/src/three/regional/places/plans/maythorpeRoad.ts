import type { PlacePlan } from '../../places'
import { guards, merge, plot } from '../../yardPlan'
import { homes, stairRing } from '../../maythorpePlots'
import { parkedYard, picnic, rails, storeRing, yaw } from '../../maythorpeCourt'
import { trees, yards as privateYards } from '../../maythorpeGardens'

export const yards = merge(privateYards, parkedYard)
const { walls, solids } = guards({ ...yards, edges: [...(yards.edges ?? []), ...rails] })
solids.push(['terrace-stair', stairRing, 3.939])
solids.push(['court-store', storeRing, 3.111])
solids.push(['picnic', plot(picnic, yaw, 1.877, 1.72), 0.776])

export default {
  bounds: [-936, 4189, -798, 4318],
  homes: [...homes.map((r) => r[0]), 'w995663244', 'w995663243', 'w995663242', 'w995663241', 'w1255736805'],
  walls,
  solids,
  trees,
} satisfies PlacePlan
