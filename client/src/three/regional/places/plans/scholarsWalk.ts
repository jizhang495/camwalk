import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { plot, post } from '../../yardPlan'

// Mr Ignavy, 17 April 2022, https://www.geograph.org.uk/photo/7172044.
// Metres towards Abbey College from the three-way junction. Positive
// offsets face the shops on the right. Keep the later map's cross path
// w906575190 open through the hedge, including the whole width of its lip.
export const junction: Vec2 = [1105.7, 1979.8]
export const yaw = Math.atan2(95.1, -31.9)
export const walk = frameAt(junction, yaw)
export const hedges = [
  [-8.55, -1.45, 1.24],
  [1.66, 8.7, 1.16],
].map(([a, b, height]) => ({ a, b, height, line: [walk(a, -3.89), walk(b, -3.89)] }))
export const lamp = walk(7.4, -2.98)

// Along the north edge of Scholar's Walk Park w598828837. Estimate the
// pier spacing and leave >5 m clear on the axis of w193384096's door
// (station 22.63). Neither the gate itself nor the west end is visible.
const turn = Math.atan2(-14.2, -46.4)
const edge = frameAt([1093.4, 1962.3], turn)
export const rails = [
  [edge(0, 0), edge(19.88, 0)],
  [edge(25.38, 0), edge(41.8, 0)],
]
export const bays = 4
const piers = rails.flatMap(([a, b]) =>
  Array.from(
    { length: bays + 1 },
    (_, i): Vec2 => [a[0] + (i * (b[0] - a[0])) / bays, a[1] + (i * (b[1] - a[1])) / bays]
  )
)

export default {
  bounds: [1053, 1961, 1113, 1990],
  ways: ['w4196842', 'w386241001', 'w906575190'],
  walls: [
    ['south', hedges[0].line, 1.5, hedges[0].height],
    ['north', hedges[1].line, 1.5, hedges[1].height],
    ['east', rails[0], 0.08, 2.06],
    ['west', rails[1], 0.08, 2.06],
  ],
  solids: [
    ['lamp', post(lamp, 0.17), 5.1],
    ...piers.map((p, i): NonNullable<PlacePlan['solids']>[number] => [
      'pier-' + i,
      plot(p, turn, 0.44, 0.44),
      2.19,
    ]),
  ],
  // No mapped stems here. EA 1 m returns are low along this line. Estimate
  // the three crowns from the photograph. Betula gives an open broadleaf
  // form with the pale trunk visible at the front. Species unconfirmed.
  trees: [
    [...walk(1.86, -7.56), 6.95, 2.86, 'Betula'],
    [...walk(9.1, -6.9), 6.04, 1.9, 'Betula'],
    [...walk(18.1, -6.5), 5.7, 1.68, 'Betula'],
  ],
} satisfies PlacePlan
