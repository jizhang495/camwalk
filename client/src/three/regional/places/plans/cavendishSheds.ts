import type { PlacePlan } from '../../places'
import type { Yard } from '../../yardPlan'

// Hard standing between the sheds, the cabins and the private road of the railway yard behind
// Cavendish Road. The sheds are in streets/w43666135.ts. Gravel and the edges are estimates.
export const yard: Yard = {
  paving: [
    {
      ring: [
        [1799.4, 295],
        [1806.2, 297.5],
        [1827.6, 276],
        [1830.3, 272],
        [1831.6, 267],
        [1830.6, 261.8],
        [1820.1, 262.6],
        [1817.4, 269.2],
        [1808.9, 272.6],
      ],
      finish: 'aggregate:#b9b09c',
    },
  ],
}

export default { bounds: [1799, 261, 1832, 298] } satisfies PlacePlan
