import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { guards, parked, type Yard } from '../../yardPlan'

// East of the playable road centre. The bay guards and the gardens use the
// same frame as each mapped house. Keep all four front gates private.
// https://www.geograph.org.uk/photo/6610072 (20 September 2020)
// https://www.geograph.org.uk/photo/7723221 (5 March 2024)
function home(a: Vec2, b: Vec2, left: boolean, rose: boolean) {
  const yaw = Math.atan2(a[1] - b[1], b[0] - a[0])
  const wide = Math.hypot(a[0] - b[0], a[1] - b[1])
  const bay = wide * (left ? 0.684 : 0.316)
  return { left, rose, wide, yaw, bay, at: frameAt(a, yaw) }
}
export const pinkNorth = home([2227.7, 2529.9], [2226.1, 2535.7], true, true)
export const pinkSouth = home([2226.1, 2535.7], [2224.5, 2541.2], false, true)
export const lemonNorth = home([2232.8, 2515.1], [2231.2, 2520.2], true, false)
export const lemonSouth = home([2231.2, 2520.2], [2229.7, 2525.1], false, false)
const a = pinkNorth.at,
  b = pinkSouth.at,
  c = lemonNorth.at,
  d = lemonSouth.at

// Estimate paving and openings from the two oblique views. A single
// representative car stands where one is seen in 2020 and again in 2024.
export const gardens: Yard = {
  edges: [
    { kind: 'palings', line: [a(2.43, 6.76), a(5.99, 6.76), a(5.99, 1.19)], height: 0.89, tint: '#998469' },
    {
      kind: 'wall',
      line: [d(4.93, 6.81), d(-3.96, 6.81)],
      height: 0.56,
      tint: 'brick:#aa8866',
      coping: 'brick:#7b5f4b',
    },
    { kind: 'wall', line: [c(0.03, 6.88), c(0.03, 1.24)], height: 0.6, tint: 'brick:#967852' },
    { kind: 'board', line: [b(7.27, -2.1), b(7.27, 1.16), b(7.39, 6.63)], height: 1.62, tint: '#897864' },
  ],
  paving: [
    { ring: [a(-1.32, 0), a(1.65, 0), a(1.65, 6.92), a(-1.32, 6.92)], finish: 'aggregate:#a69886' },
    { ring: [b(0.04, 1.06), b(7.18, 0.09), b(7.18, 7.08), b(0.04, 7.08)], finish: 'aggregate:#928879' },
    { ring: [d(0.02, 0.78), d(6.69, 0.12), d(6.69, 7.28), d(0.02, 7.28)], finish: 'herringbone:#b79e8f' },
    { ring: [c(0.06, 0.25), c(5.22, 0.89), c(5.22, 7.3), c(0.06, 7.3)], finish: 'herringbone:#b29a87' },
  ],
  cars: [parked(b(5.92, 3.31), b(5.84, 1.19), 3, 0.958)],
}
const guard = guards(gardens)
export default {
  bounds: [2216, 2512, 2234, 2545],
  homes: ['w177503122', 'w177503127', 'w172927746', 'w177503133'],
  walls: guard.walls,
  solids: [
    ...guard.solids,
    ...[pinkNorth, pinkSouth, lemonNorth, lemonSouth].map(
      ({ bay: x, at }, i): NonNullable<PlacePlan['solids']>[number] => [
        'bay-' + i,
        [at(x - 1.23, 0), at(x + 1.23, 0), at(x + 0.921, 0.65), at(x - 0.921, 0.65)],
        2.43,
      ]
    ),
  ],
} satisfies PlacePlan
