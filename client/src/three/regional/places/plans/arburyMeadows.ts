import type { Vec2 } from '../../../../geo'
import { boxAt, ruler, solids } from '../../laidStreet'
import type { PlacePlan } from '../../places'

// Distances along Arbury Road from the centre drive towards St Laurence.
// Positive offsets are into the forecourt. Keep the mapped paths including
// the parallel crossing n2259034791 and the park walk w968253619 open.
const road = ruler([
  [123.2, -2992.4],
  [151.1, -2967.5],
])
export const at = road.at
export const yaw = road.yaw(0)
export const beacons = [at(24.43, -4.485), at(30.61, 4.95)]
// n11040550835 and n11040550846. The second is a long backless seat.
// The mapped bench centre falls on w1189014325. Use the near side of its walk.
export const benchAt: Vec2 = at(29.98, 9.77)
export const longSeat: Vec2 = [104.35, -2993.39]
export const posts = [
  at(31.09, 7.97),
  at(34.31, 8.26),
  at(-7.75, 12.06),
  at(-7.62, 14.47),
  at(-7.49, 16.88),
  at(3.22, 18.6),
  at(3.18, 21.9),
  at(3.04, 25.03),
  at(2.95, 28.34),
]
// The arms are up in the photographs. Both hinge boxes stand on the small
// island between the mapped entry and exit w1189014315 and w1189014316.
export const arms = [at(-1.83, 21.03), at(-1.97, 23.13)]
export const readers = [at(-1.67, 18.76), at(-2.14, 25.64)]
export const recycling = [at(-7.17, 21.49), at(-7.21, 23.39)]
// n11040550826 and n11040550839. Each has six spaces on three hoops.
export const racks = [
  { p: at(-12.21, 17.9), turn: yaw + 0.36 },
  { p: at(30.75, 19.89), turn: yaw + 0.034 },
]

export const avenue = [at(7.96, 9.24), at(12.41, 9.66), at(17.87, 9.49), at(22.74, 9.49), at(27.22, 9.66)]

export default {
  bounds: [89, -2997, 154, -2950],
  ways: [
    'w339000247',
    'w673505401',
    'w1189014314',
    'w1189014315',
    'w1189014316',
    'w1189014317',
    'w1134841034',
    'w1134841035',
  ],
  unraised: ['w339000247'],
  trees: [
    [...avenue[0], 3.89, 2.24],
    [...avenue[1], 3.19, 1.86],
    [...avenue[2], 3.04, 1.95],
    [...avenue[3], 3.45, 1.98],
    [...avenue[4], 3.12, 1.97],
    [...at(-18.43, 11.84), 8.18, 6.05],
    [...at(-26.95, 16.62), 9.05, 7.47],
  ],
  solids: [
    ...solids.posts('beacon', beacons, 0.13, 3.1),
    ...solids.posts('posts', posts, 0.174, 0.981),
    ...solids.posts('readers', readers, 0.291, 1.193),
    ...solids.posts('recycling', recycling, 0.561, 1.063),
    ...arms.map((p, i): [string, ReturnType<typeof boxAt>, number] => [
      'hinge-' + i,
      boxAt(p, yaw, 0.361, 0.492),
      3.56,
    ]),
    ['bench', boxAt(benchAt, yaw, 1.8, 0.512), 0.863],
    ['seat', boxAt(longSeat, yaw, 4.64, 0.514), 0.483],
    ...racks.map(({ p, turn }, i): [string, ReturnType<typeof boxAt>, number] => [
      'rack-' + i,
      boxAt(p, turn, 1.64, 2.238),
      1.05,
    ]),
  ],
} satisfies PlacePlan
