import type { PlacePlan } from '../../places'
import { ruler, boxAt } from '../../laidStreet'

// The seats on w148815860 in front of Nos. 17–20, measured relative to
// the shop windows. Keep the entire opening to Blackmoor Head Yard clear.
// https://www.geograph.org.uk/photo/7513190
// The June 2025 pub photographs add the low windbreak and the two boards.
const cafe = ruler([
  [32.2, -552.2],
  [36, -546.9],
])
const baron = ruler([
  [36, -546.9],
  [40.7, -540.8],
])
const mitre = ruler([
  [40.7, -540.8],
  [47.4, -531.4],
])

const point = (front: typeof cafe, x: number, d: number, angle = 0) => ({
  at: front.at(x, d),
  yaw: front.yaw(0) + angle,
})
export const tables = [
  point(cafe, 2.698, 0.528),
  point(baron, 1.581, 0.654),
  // Leave both the offset mapped spur w1019985996 and the fitted arch approach clear.
  point(baron, 5.413, 0.716),
  point(mitre, 5.044, 0.638),
  point(mitre, 7.915, 0.643),
]
export const boards = [point(baron, -0.184, 0.831, 0.631), point(baron, 2.706, 1.089, 0.497)]
export const screen = point(mitre, 6.412, 1.252)
export const bush = point(baron, 2.763, 0.273)
type Solid = NonNullable<PlacePlan['solids']>[number]

export default {
  bounds: [31, -552, 47, -531],
  solids: [
    ...tables.map(({ at, yaw }, i): Solid => ['table-' + i, boxAt(at, yaw, 1.567, 0.678), 0.862]),
    ...boards.map(({ at, yaw }, i): Solid => ['board-' + i, boxAt(at, yaw, 0.497, 0.455), 0.983]),
    ['screen', boxAt(screen.at, screen.yaw, 1.834, 0.246), 0.874],
    ['bush', boxAt(bush.at, bush.yaw, 0.353, 0.353), 0.98],
  ],
} satisfies PlacePlan
