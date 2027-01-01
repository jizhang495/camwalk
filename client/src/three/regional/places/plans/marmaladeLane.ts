import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { frameAt, frameOf } from '../../solidSpans'
import { plot, post } from '../../yardPlan'

// D11 B012 and the B008 row on the other side of Marmalade Lane.
// The community welcomes walkers along w668066637. The Common House
// and shared garden w668066606 are for residents. Keep w668066604
// open from the plaza to the gate. https://www.marmaladelane.co.uk/
export const lane = [
  'w668066623',
  'w668066626',
  'w668066628',
  'w668066630',
  'w668066632',
  'w668066634',
  'w668066635',
]
export const topper = [
  'w668066639',
  'w668066641',
  'w668066643',
  'w668066644',
  'w668066646',
  'w668066648',
  'w668066650',
  'w668066652',
  'w668066653',
  'w668066655',
  'w668066657',
  'w647065053',
]
export const graham = ['w668066610', 'w668066612', 'w668066614', 'w668066616', 'w668066618', 'w668066622']
export const apartments = 'w668066608',
  corner = 'w668066659'

// The east apartment block projects over a corner of the plaza.
// Its opening and square pier appear in gallery photographs 01 and
// 10. The station axes run across the north end and down the block.
export const flatsYaw = Math.atan2(4.3, 8.3),
  flats = frameAt([685, -3481.2], flatsYaw)
export const pier = flats(9.014, 0.328),
  passage = 2.36
const returnWall = [...flats(5.15, 3.578), ...flats(5.15, 0)]
export const marmaladePassage = {
  corners: 8,
  cuts: [[5, 7, ...returnWall]],
  parts: [plot(pier, flatsYaw, 0.654, 0.654).flat()],
  // The soffit stops at the return. Following the map to the far end
  // of the north wall would trace the same edge twice in reverse.
  above: [[passage, 9.46, [...returnWall, 693.3, -3485.5, 694.9, -3482.3]]] as [number, number, number[]][],
}

type Fitting = { at: Vec2; yaw: number }
// The screened air-source units sit immediately outside each porch.
// Use the map corners of the fronts facing the three streets.
function screens(front: Vec2[], reverse: boolean) {
  return front.slice(1).map((point, i): Fitting => {
    const [a, b] = reverse ? [point, front[i]] : [front[i], point]
    const w = Math.hypot(a[0] - b[0], a[1] - b[1])
    return { at: frameOf(a, b)(0.754 - w / 2, 0.936), yaw: Math.atan2(a[1] - b[1], b[0] - a[0]) }
  })
}
export const pumps = [
  ...screens(
    [
      [624.3, -3472.5],
      [630.8, -3473.5],
      [637.2, -3474.5],
      [642.9, -3475.4],
      [648.4, -3476.2],
      [656.4, -3477.4],
      [662, -3478.2],
      [668.6, -3479.2],
    ],
    true
  ),
  ...screens(
    [
      [621.9, -3497.2],
      [628, -3497.9],
      [634.1, -3498.6],
      [640.2, -3499.4],
      [646.3, -3500.1],
      [652.4, -3500.8],
      [658.5, -3501.5],
      [664.6, -3502.2],
      [670.7, -3503],
      [676.8, -3503.7],
      [682.9, -3504.4],
      [689, -3505.1],
      [696.9, -3506.1],
    ],
    true
  ),
  ...screens(
    [
      [628, -3456.6],
      [629.6, -3448.6],
      [630.7, -3443.1],
      [632, -3436.8],
      [633.2, -3430.6],
      [634.3, -3425.1],
      [635.9, -3417.3],
    ],
    false
  ),
]

const streetYaw = Math.atan2(8, 67)
export const back = frameAt([622.9, -3488.4], streetYaw)
export const dividers = topper.map((_, i) => [back(6.14 * i, 0), back(6.14 * i, 2.242)])
export const storeYaw = streetYaw + Math.PI
export const stores: [Vec2, number, number][] = [
  [[627.85, -3480.65], 4.86, 2.841],
  [[635.16, -3481.96], 6.871, 3.071],
  [[673.92, -3483.21], 4.272, 2.361],
]
export const cedarYaw = streetYaw + Math.PI / 2
export const cedar: Vec2 = [699.743, -3503.677]
export const starrWall: Vec2[] = [
  [698.019, -3497.527],
  [700.742, -3497.867],
  [700.395, -3500.772],
  [699.853, -3500.941],
]
export const grahamWall: Vec2[] = [
  [620.81, -3496.902],
  [621.714, -3487.67],
  [625.374, -3488.091],
]
export const chairs: Vec2[] = [
  [676.11, -3489.87],
  [682.68, -3484.325],
]
export const seats: [Vec2, number, number][] = [
  [[642.1, -3484.58], streetYaw, 3.93],
  [[650.3, -3484.19], streetYaw, 3.916],
  [[656.56, -3485.54], streetYaw, 3.454],
  [[662.03, -3487.21], streetYaw, 4.12],
  [[667.714, -3481.93], streetYaw, 2.35],
]
export const lamps: Vec2[] = [
  [640.71, -3480.477],
  [649.45, -3482.91],
  [658.87, -3485.804],
  [664.96, -3487.86],
  [671.724, -3482.755],
  [683.052, -3489.962],
  [693.36, -3487.051],
]

// A low timber gate at the end of the footway and a planted edge
// around the shared lawn. The enclosure meets the kitchen garden, the
// rear gardens of the houses and the east wing.
export const gate: Vec2[] = [
  [671.954, -3457.29],
  [675.816, -3457.744],
]
export const gardens: Vec2[] = [
  gate[1],
  [691.1, -3460.5],
  [701.2, -3440.5],
  [700, -3440.2],
  [701.4, -3434.8],
  [673.3, -3428],
  [668.6, -3427.6],
  [663.9, -3429.2],
  [661.8, -3431.9],
  [660.7, -3436.9],
  [647.3, -3434.1],
  [642.5, -3460.4],
  [671.857, -3465],
  gate[0],
]
type Solid = NonNullable<PlacePlan['solids']>[number]
export default {
  bounds: [620, -3510, 706, -3417],
  ways: ['w668066637', 'w668066604'],
  homes: [...topper, ...graham, ...lane, apartments, corner],
  walls: [
    ['starr-wall', starrWall, 0.212, 2.067],
    ['graham-wall', grahamWall, 0.198, 0.548],
    ['gate', gate, 0.096, 1.46],
    ['garden', gardens, 0.325, 1.27],
    ...dividers.map((line, i): NonNullable<PlacePlan['walls']>[number] => ['screen-' + i, line, 0.101, 1.24]),
  ],
  solids: [
    ...pumps.map(({ at, yaw }, i): Solid => ['pump-' + i, plot(at, yaw, 1.241, 1.315), 1.297]),
    ...stores.map(([p, w, d], i): Solid => ['store-' + i, plot(p, storeYaw, w, d), 2.397]),
    ['cedar', plot(cedar, streetYaw, 4.64, 5.34), 3.89],
    ...seats.map(([p, a, w], i): Solid => ['seat-' + i, plot(p, a, w, 0.417), 0.509]),
    ...chairs.map((p, i): Solid => ['drum-' + i, post(p, 1.647), 0.807]),
    ...lamps.map((p, i): Solid => ['lamp-' + i, post(p, 0.14), 0.951]),
  ],
  trees: [
    [669.49, -3452.73, 9.264, 11.839, 'Quercus'],
    [689.67, -3441.67, 11.698, 12.548, 'Quercus'],
    [646.19, -3483.98, 4.036, 2.171],
    [653.54, -3483.91, 4.683, 1.763],
    [660.36, -3486.53, 4.811, 1.861],
    [668.83, -3482.481, 3.774, 1.957],
  ],
} satisfies PlacePlan
