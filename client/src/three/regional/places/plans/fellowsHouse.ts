import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { guards, offset, plot, type Yard } from '../../yardPlan'

// The entrance is on Milton Road, with the bicycle racks around the corner.
// Keep the newer crossing and the street tree. The hotel sign stands inside
// the forecourt, about 7 m from the centreline of Milton Road.
// https://content.govdelivery.com/accounts/UKGCP/bulletins/38db6bb
const corner: Vec2 = [591, -1387.5]
const front: Vec2[] = [[578.8, -1378.4], corner]
const side: Vec2[] = [corner, [536.5, -1454.7]]
const milton = (u: number, z: number) => offset(front, u, z)
const gilbert = (u: number, z: number) => offset(side, u, z)
const heading = ([a, b]: Vec2[]) => Math.atan2(a[1] - b[1], b[0] - a[0])

export const board = milton(5.91, 5.701)
export const yaw = heading(front) - 0.186
export const rackYaw = heading(side)
export const racks = Array.from({ length: 6 }, (_, i) => gilbert(20.72 + i * 1.06, 1.324))
export const beds = [
  { at: milton(0.921, 3.627), angle: yaw + 0.42, width: 2.39 },
  { at: milton(6.851, 3.023), angle: yaw, width: 3.11 },
  { at: gilbert(6.813, 1.877), angle: rackYaw, width: 4.692 },
  { at: gilbert(16.236, 1.359), angle: rackYaw, width: 2.727 },
]

export const court: Yard = {
  paving: [
    {
      ring: [milton(-1.561, -0.061), corner, gilbert(0.13, 5.552), milton(9.02, 6.003), milton(-1.561, 10.632)],
      finish: 'flags:#aea598',
    },
    {
      ring: [corner, gilbert(42.473, 0), gilbert(42.473, 4.341), gilbert(0.13, 5.552)],
      finish: 'flags:#afa89f',
    },
  ],
  edges: [
    {
      kind: 'hedge',
      line: [gilbert(42.56, 2.781), gilbert(84.85, 2.781)],
      depth: 0.713,
      height: 0.982,
      tint: '#4c6533',
    },
  ],
}
export default {
  bounds: [537, -1457, 598, -1367],
  walls: guards(court).walls,
  solids: [
    ['board', plot(board, yaw, 1.365, 0.471), 3.317],
    ...beds.map(({ at, angle, width }, i): [string, ReturnType<typeof plot>, number] => [
      'bed-' + i,
      plot(at, angle, width, 0.91),
      0.611,
    ]),
    ...racks.map((at, i): [string, ReturnType<typeof plot>, number] => [
      'rack-' + i,
      plot(at, rackYaw, 0.09, 0.784),
      0.804,
    ]),
  ],
} satisfies PlacePlan
