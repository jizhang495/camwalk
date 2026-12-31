import type { PlacePlan } from '../../places'
import { frameAt, type Frame } from '../../solidSpans'
import { bushes, plot, type Yard } from '../../yardPlan'

// Plots seen from Union Lane. Positive Z runs out to the footway.
const yaw = -Math.atan2(3.2, 2.7)
const north = frameAt([1263.7, -1746.5], yaw)
const cottages = frameAt([1277.3, -1730.1], -Math.atan2(3, 2.7))
const court = frameAt([1306.8, -1693.7], -Math.atan2(3.4, 2.6))
const drive = frameAt([1269.9, -1703.4], Math.atan2(4.9, -4.2))

// The sale photographs at Nos. 88 and 90 show two independent paths.
// Only the blue door has clipped foliage across the top. Both openings
// remain clear including the narrow path alongside the left leg.
// https://www.rightmove.co.uk/house-prices/details/bc82ca19-50a0-41d3-ad2c-a3104d45da8a
// https://www.rightmove.co.uk/house-prices/details/c3a4be6a-db55-46a9-b18f-3e0f9995bd71
const entry = (offset: number) => north(0.726 + offset, 1.875)
export const arch = {
  at: entry(0),
  yaw,
  half: 0.739,
}

const bush = (
  frame: Frame,
  u: number,
  z: number,
  size: number,
  tint: string
): [number, number, number, string] => [...frame(u, z), size, tint]

export const grounds: Yard = {
  shrubs: [
    bush(north, -2.564, 2.603, 1.269, '#66863d'),
    bush(north, -1.471, 2.953, 0.857, '#82974a'),
    bush(north, 6.432, 2.577, 1.156, '#809340'),
    // Paired yellow-green shrubs below the two narrow sashes of No. 80.
    // https://rah.co.uk/property/union-lane-cambridge/
    bush(cottages, -1.746, 1.133, 1.344, '#a0ad35'),
    bush(cottages, -0.859, 1.174, 1.547, '#9da331'),
    bush(cottages, 6.831, 1.176, 0.964, '#738437'),
    // Keep the centre of the block drive to No. 77 clear.
    // https://www.rightmove.co.uk/properties/168733397
    bush(drive, 0.637, 4.613, 2.095, '#4f6f31'),
    bush(drive, 0.654, 6.129, 1.596, '#59733a'),
    bush(drive, 1.631, 0.783, 1.379, '#617037'),
    bush(drive, 2.875, 0.728, 1.197, '#52622f'),
    bush(drive, 6.369, 2.384, 1.401, '#5b663e'),
    bush(drive, 6.411, 5.261, 1.539, '#48582b'),
  ],
}
const legs = [-1, 1].map((side): NonNullable<PlacePlan['solids']>[number] => [
  'topiary-' + side,
  plot(entry(side * arch.half), arch.yaw, 0.353, 0.432),
  2.548,
])

export default {
  bounds: [1259, -1748, 1282, -1704],
  solids: [...legs, ...bushes(grounds)],
  trees: [
    [...north(-3.397, 1.573), 3.624, 2.489],
    // Use a columnar crown for the tall evergreen at No. 58.
    // https://www.rightmove.co.uk/house-prices/details/0d6beaf3-718f-4114-834c-58d79bf29993
    [...court(3.841, 2.411), 8.543, 2.061, 'Cupressus'],
  ],
} satisfies PlacePlan
