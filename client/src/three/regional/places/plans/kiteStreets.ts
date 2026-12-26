import { bicycles, columns, fairLantern, planes, poles } from '../../kiteStreetPlan'
import { solids } from '../../laidStreet'
import type { PlacePlan } from '../../places'

// Lamps, poles, bicycles and young planes north of the Kite. The sources stand in kiteStreetPlan.ts.
export default {
  bounds: [597, -502, 904, -397],
  trees: planes,
  solids: [
    ...solids.posts(
      'pole',
      poles.map(({ at }) => at),
      0.3,
      5
    ),
    ...solids.posts(
      'column',
      columns.map(({ at }) => at),
      0.22,
      5
    ),
    ...solids.posts('lantern', [fairLantern], 0.3, 4),
    ...solids.bikes(bicycles),
  ],
} satisfies PlacePlan
