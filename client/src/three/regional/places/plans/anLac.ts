import { bench, evergreens, gardenWall, gateSolids, gateWalls, grounds, grove, houseCorners, pond } from '../../anLacPlan'
import type { PlacePlan } from '../../places'
import { guards, plot, post } from '../../yardPlan'

// Drive, gate and gardens of An Lac House. See anLacPlan.ts and anLacParts.ts for the sources.
const { walls, solids } = guards(grounds)
const [[ax, az], [bx, bz]] = houseCorners
export default {
  bounds: [2487, 233, 2540, 308],
  trees: grove,
  walls: [...walls, ...gateWalls, ['laths', gardenWall, 0.24, 1.9]],
  solids: [
    ...solids,
    ...gateSolids,
    ['pond', post(pond, 1.9), 0.5],
    ['bench', plot(bench, Math.atan2(az - bz, bx - ax), 1.6, 0.6), 0.9],
    ...evergreens.map(([at], i): NonNullable<PlacePlan['solids']>[number] => ['evergreen-' + i, post(at, 2), 3]),
  ],
} satisfies PlacePlan
