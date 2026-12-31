import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { offset, plot, type Quad, type Yard } from '../../yardPlan'

// The cycle route w126946665 is 7.1–7.7 m out from the wall. Leave a
// continuous strip behind it and keep the north access w1184645135 clear.
// https://www.geograph.org.uk/photo/3104745
const front: Vec2[] = [
  [560.7, -1324.2],
  [575.4, -1363.7],
]
const at = (u: number, z: number) => offset(front, u, z)
export const yaw = Math.atan2(39.5, 14.7)
export const board = at(35.956, 5.311)
export const boards = [at(36.181, 5.305), at(36.258, 1.734)]
export const rail = [at(0.177, 5.163), boards[0]]
export const white = [boards[1], at(36.251, 0)]
export const posts = [at(42.486, 5.324), at(44.137, 5.324), at(45.793, 5.324), at(43.17, 0.693)]
export const racks = Array.from({ length: 3 }, (_, i) => at(46.367, -6.143 - i * 1.358))

export const court: Yard = {
  paving: [
    {
      ring: [
        at(36.13, 0),
        at(42.11, 0),
        at(42.086, -10.128),
        at(49.758, -10.128),
        at(49.758, 6.791),
        at(36.13, 6.791),
      ],
      finish: 'flags:#bdb5a0',
    },
  ],
}
export default {
  bounds: [559, -1376, 585, -1321],
  walls: [
    ['rail', rail, 0.097, 1.261],
    ['gate', white, 0.069, 0.928],
    ['screen', boards, 0.118, 1.644],
  ],
  solids: [
    ['sign', plot(board, yaw, 1.938, 0.132), 3.005],
    ...posts.map((p, i): [string, Quad, number] => ['post-' + i, plot(p, yaw, 0.137, 0.137), 1.118]),
    ['racks', plot(racks[1], yaw, 1.756, 3.562), 0.893],
  ],
} satisfies PlacePlan
