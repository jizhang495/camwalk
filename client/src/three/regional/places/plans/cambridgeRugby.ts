import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { plot, post } from '../../yardPlan'

// Grantchester Road, Cambridge Rugby. The origin is the south corner of
// the timber changing block. Look along the touchline towards the drive
// for +u, across the pitch to Grantchester Road for +v.
export const yaw = Math.atan2(37.2, 8.9)
export const club = frameAt([-1388.4, 1120.3], yaw)

// OSM w1420380996, within w148829597. The pitch plan puts the main
// playing field between the clubhouse and Pitch 2. The outside rail
// follows the mapped grass edge. Allow gates at the benches and ends.
// https://cambridgerugby.co.uk/matchday-hospitality/
const field = (left: number, right: number, v: number): Vec2[] => [club(left, v), club(right, v)]
export const rails = [
  field(-4.85, 18.91, 5.52),
  field(21.72, 46.19, 5.41),
  field(48.58, 73.7, 5.32),
  field(76.5, 119.44, 5.18),
  field(-4.9, 53.1, 83.02),
  field(60.37, 119.43, 83.12),
  [club(-6.45, 7.25), club(-6.45, 81.22)],
  [club(121.06, 7.23), club(121.06, 81.25)],
]
export const middle = 57.23
export const across = 44.16
export const ends = [middle - 50, middle + 50]
export const goals = ends.flatMap((u) => [club(u, across - 2.8), club(u, across + 2.8)])
type Solid = NonNullable<PlacePlan['solids']>[number]
const bulk = (name: string, a: number, b: number, left: number, right: number, top: number): Solid => [
  name,
  plot(club((a + b) / 2, (left + right) / 2), yaw, b - a, right - left),
  top,
]
export default {
  bounds: [-1393, 1001, -1278, 1152],
  homes: ['w3997835', 'w1429233323'],
  // The crowns behind the grandstand in P6073529m are still present in
  // the 2022 EA first returns. One crown overhangs the permissive path.
  // Estimate its stem on the clubhouse side, clear of both paths.
  trees: [
    [-1400.12, 1069.7, 17.16, 10.8],
    [-1396.41, 1064.34, 18.3, 10.9],
    [-1404.88, 1061.56, 15.25, 10.5],
    [-1393.6, 1051.88, 21.65, 5.22, 'Populus'],
    [-1392.34, 1042.91, 15.08, 10.8],
  ],
  walls: rails.map((line, i): NonNullable<PlacePlan['walls']>[number] => ['pitch-' + i, line, 0.126, 1.047]),
  solids: [
    // Private stairs, changing platform and the end bay of the stand
    // project outside the mapped shell. Keep the circulation route along
    // the pitch and the permissive footpath behind the building clear.
    bulk('stairs', 32.39, 38.26, 0.45, 2.25, 3.47),
    bulk('north-bay', 60.38, 66.69, -0.3, 3.09, 4.83),
    bulk('changing-terrace', 0.04, 15.89, -0.03, 2.91, 1.64),
    ...goals.map((p, i): Solid => ['goal-' + i, post(p, 0.365), 11.65]),
  ],
} satisfies PlacePlan
