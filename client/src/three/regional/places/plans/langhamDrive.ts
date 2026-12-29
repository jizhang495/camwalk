import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { guards, offset, parked, plot, type Quad, type Yard } from '../../yardPlan'

// North side of Langham Road in https://www.geograph.org.uk/photo/5302634
// (John Sutton, 6 March 2017). Distances along segment 1 of w4196885, then
// north of the axis. The garden walls and paths belong to the home plans.
const axis: Vec2[] = [
  [2346.1, 1430.8],
  [2417.9, 1456],
]
export const at = (along: number, north: number) => offset(axis, along, -north)
export const yaw = -Math.atan2(25.2, 71.8)

// The gate sits beside the car in the photograph. Fold it back by the
// west pier, leaving the path at 53.6 m on the drive of w172927396 clear.
export const hinge = at(52.9, 5.83)
const car = parked(at(55.24, 8.68), at(55.24, 5.7), 4, 0.93)
export const yard: Yard = {
  cars: [car],
  // The dark strip of concrete in permanent shade below the parked car.
  paving: [
    { ring: plot(car.at, car.yaw, 1.88, 4.04), finish: 'asphalt:#77736d', y: -0.009 },
    { ring: plot(car.at, car.yaw, 1.58, 3.81), finish: 'asphalt:#48433c', y: -0.004 },
  ],
  // Six or seven courses under the evergreen, below the wheel arch.
  edges: [
    {
      kind: 'wall',
      line: [at(60.46, 5.7), at(64.29, 5.7)],
      depth: 0.24,
      height: 0.49,
      tint: 'gault:#c4ab7f:#ac9a82:0.48',
      coping: 'stone:#938572',
    },
  ],
}
const { walls, solids } = guards(yard)
// Width and height across w172788360 and w172927406 estimated against the bays.
export const bushes = [
  { centre: at(62.99, 7.16), width: 3.36, height: 4.43, tint: '#678162' },
  { centre: at(65.06, 6.2), width: 1.71, height: 1.89, tint: '#789345' },
]

export default {
  bounds: [2388, 1438, 2412, 1452],
  walls: [...walls, ['gate', [hinge, at(52.9, 6.71)], 0.055, 0.94]],
  solids: [
    ...solids,
    ...bushes.map(({ centre, width, height }, i): [string, Quad, number] => [
      'evergreen-' + i,
      plot(centre, yaw, width * 0.65, width * 0.65),
      height,
    ]),
  ],
} satisfies PlacePlan
