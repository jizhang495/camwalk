import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { guards, parked, type Yard } from '../../yardPlan'

// D10 B262. The bare gravel between 190 and 192 continues to 190A.
// Keep it separate from the public approach on w135931078 at the right.
// https://www.geograph.org.uk/photo/4270377
// https://www.geograph.org.uk/photo/6754217
export const yaw = Math.atan2(-10.9, -10.5)
export const face = frameAt([1983.2, -1850], yaw)
export const rails: [number, number, number, number][] = [
  [0.694, 0.677, 0.694, 8.257],
  [3.112, 0.763, 6.777, 0.763],
  [8.95, 0.745, 12.584, 0.745],
]
export const forecourt: Yard = {
  paving: [
    {
      ring: [face(-0.269, -0.099), face(-0.225, 10.44), face(15.701, 10.754), face(15.501, -0.117)],
      finish: 'asphalt:#766d66',
      y: -0.022,
    },
    {
      ring: [
        face(-11.092, 4.891),
        face(-11.129, 10.545),
        face(-0.223, 10.446),
        face(-0.268, -9.469),
        face(-4.007, -9.493),
        face(-3.746, 4.782),
      ],
      finish: 'looseGravel:#a78971',
      y: -0.023,
    },
    {
      ring: [face(-0.443, 0.044), face(-0.32, 8.48), face(0.384, 8.488), face(0.366, 0.084)],
      finish: 'grass:#616738',
      y: -0.016,
    },
  ],
  cars: [parked(face(12.78, 3.759), face(12.972, 1.756), 0, 0.951)],
  bins: [
    [...face(14.162, 6.698), yaw - 0.12, '#234f91'],
    [...face(13.506, 6.713), yaw + 0.043, '#204178'],
  ],
}
const guard = guards(forecourt)
export default {
  bounds: [1964, -1866, 1994, -1838],
  solids: guard.solids,
  walls: rails.map(([x, z, u, v], i) => ['rail-' + i, [face(x, z), face(u, v)], 0.068, 0.707]),
} satisfies PlacePlan
