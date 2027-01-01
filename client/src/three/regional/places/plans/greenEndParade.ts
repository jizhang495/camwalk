import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { guards, plot, type Yard } from '../../yardPlan'

// D10 B291. The June 2024 view shows cars on hardstanding in front of
// the two shops. Keep the route between the window and the parked car,
// and the side drive by the service door, clear.
// https://restaurantguru.com/The-Mermaid-Cambridge-England
// https://img05.restaurantguru.com/r49b-The-Mermaid-Takeaway-facade-2025-06.jpg
export const yaw = Math.atan2(4.2, 5.8)
const at = frameAt([1994.1, -1724], yaw)
// The closer photograph shows a pair of blue bicycles outside the
// broad display window and a small square street bin on the tiles.
export const cycles = [
  { where: at(5.341, 0.331), angle: yaw + Math.PI + 0.011, paint: 7 },
  { where: at(5.77, 0.749), angle: yaw - 0.131, paint: 1 },
]
export const bin = at(4.231, 0.566)
export const parade: Yard = {
  paving: [
    {
      ring: [
        at(-5.113, 1.947),
        at(-1.261, 2.127),
        at(-0.047, -0.061),
        at(7.231, -0.061),
        at(7.17, -0.735),
        at(10.962, -0.732),
        at(11.129, 6.516),
        at(7.212, 7.956),
        at(0.029, 10.409),
        at(-1.03, 10.634),
        at(-5.113, 10.617),
      ],
      finish: 'asphalt:#97938e',
    },
    {
      ring: [at(10.718, -6.9), at(13.156, -7.42), at(15.107, 3.893), at(10.816, 6.569)],
      finish: 'looseGravel:#b7a999',
      y: -0.021,
    },
    {
      ring: [at(4.1, -0.01), at(7.12, -0.012), at(7.111, 1.175), at(4.092, 1.19)],
      finish: 'flags:#978879',
      y: -0.006,
    },
  ],
  cars: [{ at: at(-2.042, 6.544), yaw: yaw + Math.PI / 2, paint: 6, scale: 1.011 }],
}
const guard = guards(parade)
export default {
  bounds: [1989, -1738, 2011, -1711],
  solids: [
    ...guard.solids,
    ['bin', plot(bin, yaw, 0.453, 0.438), 0.907],
    ...cycles.map(({ where, angle }, i): NonNullable<PlacePlan['solids']>[number] => [
      'bicycle-' + i,
      plot(where, angle, 1.722, 0.424),
      1.003,
    ]),
  ],
} satisfies PlacePlan
