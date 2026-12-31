import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { guards, offset, plot, type Quad, type Yard } from '../../yardPlan'

// The service turn w1032622143 reaches u=11.4. Keep the larger sign
// to its east and the board and boxes well behind footway w128363768.
// https://public.sturents.com/photos/9446241.jpg
const front: Vec2[] = [
  [444.5, -1165.4],
  [462.7, -1161.3],
]
const at = (u: number, z: number) => offset(front, u, z)
export const yaw = Math.atan2(-4.1, 18.2)
export const board = at(15.98, 5.216)
export const banners = [
  // The first panel is fixed to the brick pier at the edge of the service lane.
  { anchor: at(5.716, 0.004), angle: yaw, height: 5.932 },
  { anchor: at(13.872, 1.714), angle: yaw + 0.446, height: 5.536 },
]
export const planters = [18.566, 20.472, 22.459, 25.521].map((u) => at(u, 4.918))
export const stands = Array.from({ length: 5 }, (_, i) => at(19.952 + i * 1.217, 1.492))

export const court: Yard = {
  paving: [
    {
      ring: [
        at(0, 0),
        at(18.667, 0),
        at(18.667, -1.223),
        at(26.128, -1.189),
        at(26.128, 7.908),
        at(10.111, 7.01),
        at(0, 6.512),
      ],
      finish: 'flags:#b0a398',
    },
  ],
  edges: [
    { kind: 'hedge', line: [at(0.221, 5.642), at(7.831, 5.642)], depth: 0.751, height: 0.531, tint: '#576936' },
  ],
}
export default {
  bounds: [442, -1166, 471, -1151],
  walls: guards(court).walls,
  solids: [
    ['board', plot(board, yaw + 0.3, 0.749, 0.507), 1.128],
    ...banners.map(({ anchor, angle, height }, i): [string, Quad, number] => [
      'banner-' + i,
      plot(anchor, angle, 0.594, 0.102),
      height,
    ]),
    ...planters.map((p, i): [string, Quad, number] => ['box-' + i, plot(p, yaw, 1.074, 0.804), 0.763]),
    ['racks', plot(stands[2], yaw, 5.294, 1.701), 1.009],
  ],
} satisfies PlacePlan
