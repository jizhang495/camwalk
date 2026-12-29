import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { bushes, offset, plot, type Yard } from '../../yardPlan'

// Segment 3 of w3875506 runs towards Beche Road. The photographs
// look back along it, with Spring Terrace on the viewer's left.
export const axis: Vec2[] = [
  [1564.9, -715.4],
  [1594.4, -662.7],
]
export const at = (s: number, r: number) => offset(axis, s, r)

// Weathered boards end at the dark gates. Preserve the side passage
// against w67562888, the drive at 31–34 m and the wicket at 38.3 m.
export const boards = [at(41.02, 6.02), at(29.72, 6.02)]
// The garden return reaches 25.79 m, 1.7 m beyond the house itself.
// Keep a full walking width centred on 26.51 m beside the final post.
export const gates = [at(29.72, 6.02), at(27.27, 6.02)]
// The low roof is present in both Sutton views. Use the later brick
// garage, 29 August 2020, https://www.geograph.org.uk/photo/6583605.
// Size estimated from the gate and kerb. EA does not resolve this roof.
export const garage = {
  centre: at(28.965, -8.03),
  yaw: Math.atan2(axis[0][1] - axis[1][1], axis[1][0] - axis[0][0]),
  width: 3.89,
  depth: 6.24,
  eaves: 3.16,
  ridge: 4.96,
}
export const steel = [
  [at(34, -4.78), at(37.62, -4.78)],
  [at(37.62, -4.78), at(37.62, -6.03)],
  [at(39, -4.78), at(43.82, -4.78)],
]
// Inside the low wall at Spring Terrace, short of the path to the door.
export const shrubs: NonNullable<Yard['shrubs']> = [
  [...at(20.47, 6.11), 2.36, '#516b34'],
  [...at(19.59, 6.22), 1.58, '#76603e'],
]

export default {
  bounds: [1560, -714, 1594, -665],
  walls: [
    ['boards', boards, 0.11, 2.02],
    ['gate', gates, 0.12, 1.89],
    ...steel.map((line, i): [string, Vec2[], number, number] => ['steel-' + i, line, 0.115, 2.02]),
  ],
  solids: [
    ['garage', plot(garage.centre, garage.yaw, garage.width, garage.depth), garage.ridge],
    ...bushes({ shrubs }),
  ],
} satisfies PlacePlan
