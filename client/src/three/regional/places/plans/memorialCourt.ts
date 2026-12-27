import type { PlacePlan } from '../../places'
import { memorialSolids } from '../../memorialPlan'

// Ground of Clare Memorial Court and Thirkill Court. The levels of the front steps, the
// sculptures and the planters stand in memorialPlan.ts, which the models read too.
export default {
  bounds: [-577, -173, -431, -61],
  homes: ['w98523435', 'w98523436'],
  // The front steps with the terrace above and the drive below, the paving behind the
  // arch, the curved path across the great court and the gravel round the lawn of
  // Thirkill Court.
  ways: [
    'w99120414',
    'w139285997',
    'w139286000',
    'w139286001',
    'w139286002',
    'w139285990',
    'w139285985',
    'w139285987',
    'w139286026',
    'w139286030',
    'w139286010',
    'w139286011',
    'w99120409',
  ],
  // The birch of Thirkill Court. Both pines of the great court are in memorialPlan.ts.
  trees: [[-549, -71, 10.6, 4.6, 'Betula']],
  solids: memorialSolids,
} satisfies PlacePlan
