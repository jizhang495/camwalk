import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'

// From the south-east post of w164348238, along the eastern office
// windows and out across the grass of w164348443. The higher northern
// retaining edge continues towards the yard, clear of w164348379.
// https://historicengland.org.uk/listing/the-list/list-entry/1438644
const field = frameAt([-2424.8, -833.7], Math.atan2(105.6, 16.3))
const run = (a: number, b: number, out: number) => [field(a, out), field(b, out)]

// TL4055, P_10771, 11 December 2019. The earth drops over the first
// 4–5 m. Shrub returns cluster 18–20 m out and thin away for about
// 30 m opposite the northern bays. Leave the four escapes clear.
export default {
  bounds: [-2425, -964, -2388, -816],
  walls: [
    ['bank-south', run(0, 17.7, 1.49), 2.4, 0.19],
    ['bank-garden', run(21.4, 39.1, 1.49), 2.4, 0.22],
    ['bank-centre', run(42.8, 60.5, 1.49), 2.4, 0.24],
    ['bank-north', run(64.2, 81.8, 1.74), 2.9, 0.43],
    ['bank-end', run(85.6, 96, 1.96), 3.34, 0.81],
    ['bank-corner', run(96, 106.9, 1.96), 3.34, 1.12],
    ['bank-yard', run(107.2, 130.4, 0.88), 5.42, 1.54],
    ['hedge-south', run(-13.5, 4.8, 19.73), 2.18, 2.58],
    ['hedge-garden', run(6.2, 16.6, 18.83), 1.49, 1.42],
    ['hedge-centre', run(22.1, 38.2, 19.12), 1.44, 1.29],
    ['hedge-low', run(43.9, 55.8, 18.67), 1.04, 0.76],
    ['hedge-end', run(88.2, 107.7, 18.54), 1.53, 1.23],
  ],
} satisfies PlacePlan
