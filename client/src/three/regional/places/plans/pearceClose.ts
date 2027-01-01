import type { Vec2 } from '../../../../geo'
import { solids } from '../../laidStreet'
import type { PlacePlan } from '../../places'

export const sapling: Vec2 = [-1263.36, 575.88]

export default {
  bounds: [-1275, 542, -1258, 582],
  homes: ['w1343551593'],
  solids: solids.posts('sapling', [sapling], 0.08, 1.311),
} satisfies PlacePlan
