import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { plot, type Quad } from '../../yardPlan'

// Hurst Park Avenue w4075970 on the positive side of segment 0, looking
// uphill from Milton Road. Start beyond the rebuilt Copenhagen crossing.
// https://hpehistory.uk/1927-cambridge-estates-ltd-buys-the-land/
// https://www.greatercambridge.org.uk/news/milton-road-update-june-2024
export const yaw = Math.atan2(138.8, -115.1)
export const at = frameAt([884.8, -1606.8], yaw)
export const start = 15.71,
  end = 51.21,
  line = 6.437
export const cabinets = [
  { centre: at(16.288, 6.019), wide: 1.218, high: 1.057, deep: 0.43, colour: '#555b4d' },
  { centre: at(20.332, 6.001), wide: 1.196, high: 1.304, deep: 0.394, colour: '#454747' },
]

export default {
  bounds: [856, -1651, 881, -1621],
  walls: [['panels', [at(start, line), at(end, line)], 0.157, 1.745]],
  solids: cabinets.map(({ centre, wide, high, deep }, i): [string, Quad, number] => [
    'cabinet-' + i,
    plot(centre, yaw, wide, deep),
    high,
  ]),
  // Principal crowns picked from the 2022 1 m EA survey. Spread and
  // the height of the open, light crown estimated from both pictures.
  trees: [
    [884.88, -1628.23, 12.13, 6.62],
    [876.12, -1636.5, 11.48, 7.72],
    [871.06, -1634.64, 9.805, 6.329],
    [866.32, -1643.79, 4.76, 3.51],
    [859.46, -1648.99, 3.81, 2.822],
  ],
} satisfies PlacePlan
