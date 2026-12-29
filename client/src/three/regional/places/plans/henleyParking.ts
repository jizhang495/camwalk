import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { guards, offset, parked, plot, post, type Quad } from '../../yardPlan'

// Cambridge Retail Park. Metres southwest along w42232572 edge 2,
// then northwest into the car park. The paved walk w922956873 follows
// the units about 4 m out. The next two service aisles run at 12 and 28 m.
export const front: Vec2[] = [
  [2012.5, -651.6],
  [1997.3, -637.5],
]
export const at = (u: number, v: number) => offset(front, u, v)

// Hugh Venables, 25 June 2021, https://www.geograph.org.uk/photo/6883140
// Keep the central doorways and the link w1408677399 at u25 open.
export const bollards = [
  7.15, 13.51, 18.71, 20.16, 21.61, 22.97, 27.53, 28.93, 30.33, 31.73, 33.13, 38.81, 40.21, 43.09, 44.49, 45.89,
].map((u) => at(u, 7.83))
export const lamps = [
  [23.46, 5.94],
  [26.52, 5.39],
  [41.7, 8.07],
].map(([u, height]) => ({
  centre: at(u, 7.77),
  height,
}))

// Keep all vehicle centres and guards tied to their bay markings.
// The yellow van in the image projects onto the service bend w1361715777.
// Place it in the last bay before the turn, clear of the entrance view.
export const depth = 4.9
export const pitch = 2.45
export const left = { u: -12.9, v: 14.5, count: 10 }
export const aisles: [start: number, banks: number][] = [
  [18.8, 1],
  [26.4, 1],
  [38.15, 2],
]
export const crossStart = 19.2
const facing = (bay: number, row: number) => at(left.u + pitch * (bay + 0.5), left.v + depth * (row + 0.5))
const across = (aisle: number, bay: number) =>
  at(aisles[aisle][0] + depth / 2, crossStart + pitch * (bay + 0.5))
export const cars = [
  parked(facing(6, 0), facing(6, 1), 1),
  parked(facing(9, 0), facing(9, -1), 6, 0.94),
  parked(across(0, 1), at(18, crossStart + 1.5 * pitch), 3, 0.96),
  parked(across(1, 2), at(31, crossStart + 2.5 * pitch), 6),
]
// As for parked cars, yaw puts the nose along local +Z.
const outward = Math.atan2(front[0][1] - front[1][1], front[1][0] - front[0][0])
export const vans = [
  { at: facing(9, 1), yaw: outward, body: '#e8a624' },
  { at: across(0, 0), yaw: outward - Math.PI / 2, body: undefined },
]

export default {
  bounds: [1952, -685, 2023, -615],
  solids: [
    ...guards({ cars }).solids,
    ...vans.map(({ at, yaw }, i): [string, Quad, number] => ['van-' + i, plot(at, yaw, 1.96, 4.89), 2]),
    ...bollards.map((p, i): [string, Quad, number] => ['post-' + i, post(p, 0.16), 0.94]),
    ...lamps.map(({ centre, height }, i): [string, Quad, number] => ['light-' + i, post(centre, 0.17), height]),
  ],
} satisfies PlacePlan
