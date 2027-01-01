import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { plot } from '../../yardPlan'

// OSM w286147466, standing on the lawn and facing the entrance. Both
// council views and the Environment Agency surface model show a continuous
// low screen across the two blind notches either side of edge 7.
// https://www.cambridge.gov.uk/polling-stations
// https://www.cambridge.gov.uk/browns-field-community-centre
export const yaw = Math.atan2(4.8, 4.7)
export const at = frameAt([1908.9, -2425.1], yaw)
export const east = frameAt([1921.3, -2426.8], Math.atan2(-2.6, 14.2))
export const corner = at(10.289, 0)
export const racks = at(-3.444, 6.341)
export const benches = [at(4.21, 16.12), at(6.201, 18.531)]
export const angle = yaw - 0.897
export const rail = [at(13.21, 29.03), at(9.86, 23.06), at(14.892, 22.2)]
export const lamp = at(8.695, 22.23)
export const hedges = [
  { line: [at(7.644, 3.657), at(9.543, 4.443)], h: 1.134, d: 0.992 },
  { line: [east(0.175, 1.462), east(4.461, 1.462)], h: 0.564, d: 0.797 },
  { line: [east(4.897, 1.462), east(8.974, 1.462)], h: 0.586, d: 0.733 },
  { line: [east(9.404, 1.462), east(10.73, 1.462)], h: 0.492, d: 0.655 },
  { line: [at(-6.717, 2.451), at(-1.037, 3.978)], h: 0.895, d: 0.744 },
]
const planting = hedges.map(({ line, h, d }, i): NonNullable<PlacePlan['walls']>[number] => [
  'hedge-' + i,
  line,
  d,
  h,
])

export default {
  bounds: [1897, -2441, 1943, -2407],
  walls: [['rail', rail, 0.112, 0.947], ...planting],
  solids: [
    ['west', [[1901.7, -2419.5], at(0, 0), [1900.6, -2429], [1898.6, -2426.8]], 3.311],
    ['entrance', [[1913.6, -2429.9], corner, [1910.9, -2438.1], [1909.4, -2437.6]], 3.311],
    ['racks', plot(racks, yaw, 4.402, 1.747), 1.073],
    ['bench-a', plot(benches[0], angle, 1.521, 0.532), 0.869],
    ['bench-b', plot(benches[1], angle, 1.521, 0.532), 0.869],
    ['lamp', plot(lamp, angle, 0.154, 0.154), 5.473],
  ],
} satisfies PlacePlan
