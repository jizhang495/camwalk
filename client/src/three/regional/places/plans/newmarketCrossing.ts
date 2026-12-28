import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { post } from '../../yardPlan'

// Abbey Street to the shared path towards Abbey Road. © OpenStreetMap
// contributors, ODbL. The surveyed crossing w53584050 joins w1108404140
// to w1108404139. Keep its whole width clear between the two islands.
// w1459425490, 18 Dec 2025. The other rail w1459425494 is by the subway.
export const rail: Vec2[] = [
  [1418.48, -503.69],
  [1485.51, -516.91],
]

// n8979771950 and n8979771949 locate the stop lines on the carriageways,
// not the poles. Estimate posts on the verges and just inside each nose
// from Geograph 4372868 and 6660596. The west nose is 2.1 m off the path
// centre. The north post sits 0.6 m outside the w54563659 cycle line
// and leaves 1.12 m clear beside the garden wall of w171906783.
export const signals: Vec2[] = [
  [1484.51, -525.43],
  [1486.2, -517.19],
  [1494.75, -519.08],
  [1492.7, -510.86],
]

// The slim lamp in both photographs stands immediately west of the
// Casey's Yard gate, on the road side of the pavement. Keep it east
// of the crossing studs and off the tactile landing.
export const lamp: Vec2 = [1487.65, -526.2]

type Solid = NonNullable<PlacePlan['solids']>[number]
export default {
  bounds: [1417, -531, 1521, -497],
  walls: [['median', rail, 0.07, 1.08]],
  solids: [
    ...signals.map((at, i): Solid => ['signal-' + i, post(at, 0.14), 4]),
    ['lamp', post(lamp, 0.17), 12],
  ],
} satisfies PlacePlan
