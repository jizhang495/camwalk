import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { bushes, guards, plot, post, type Yard } from '../../yardPlan'

// Mowbray Road runs north from Glebe Road in three straights. Use the
// end stretches for the two stops. Distances along the road, then to
// its right. Keep the kerb path and the walk behind the shelters clear.
export const road: Vec2[] = [
  [2264.1, 2358.5],
  [2319.2, 2176.9],
  [2375.1, 1995.5],
  [2391.9, 1937.6],
]
export const yaw = Math.atan2(181.6, 55.1)
export const turn = Math.atan2(57.9, 16.8)
export const at = frameAt(road[0], yaw)
export const north = frameAt(road[2], turn)

// n533791174 (Glebe Road) and n533791177 (Mander Way). The map puts
// the stops at the kerb. The glass stands further back on the verge.
// https://www.geograph.org.uk/photo/7905589
// https://www.geograph.org.uk/photo/8052974
export const stops = [
  { name: 'glebe', yaw, at, s: 21.63 },
  { name: 'mander', yaw: turn, at: north, s: 23.51 },
]
export const width = 3.6
export const depth = 1.44
export const inset = -6.73
export const cycles = [
  { centre: at(19.07, -7.03), yaw: yaw - 1.42 },
  { centre: at(18.13, -6.37), yaw: yaw - 1.71 },
]
export const signs = [at(173.43, -5.61), at(108.33, 4.32)]
// The crossing runs from w1497625402 across w1497625401. Keep the
// columns clear of the kerb ramps and the traffic island beyond.
export const signals = [north(54.94, -4.34), north(51.31, 4.34)]

// Front-left corner of the completed block, looking towards the road.
// https://www.geograph.org.uk/photo/7649535
export const frontYaw = Math.atan2(6.5, 1.5)
export const boxes = [4.41, 8.83]
const front = frameAt([2359.2, 1986.7], frontYaw)

// The long hedge bordering the houses off Glebe Road breaks for a drive
// and the bin access beside the first detached house (7714534). Its line
// is an estimate. The second run ends before the Perne terrace wall.
export const yard: Yard = {
  edges: [
    { kind: 'wall', line: [at(22.95, 10.58), at(28.93, 10.58)], height: 0.86, tint: 'brick:#825043' },
    // Short return beside the gable, then a taller screen behind the car.
    { kind: 'palings', line: [north(2.11, -22.51), north(2.48, -16.36)], height: 0.91, tint: '#866746' },
    { kind: 'board', line: [north(18.14, -21.36), north(19.79, -10.62)], height: 1.42, tint: '#736452' },
    {
      kind: 'hedge',
      line: [at(7.77, -13.64), at(8.91, -10.48), at(29.31, -10.48)],
      depth: 0.88,
      height: 1.74,
      tint: '#485c29',
    },
    { kind: 'board', line: [at(32.84, -10.22), at(38.16, -10.22)], height: 1.23, tint: '#887259' },
    {
      kind: 'leaves',
      line: [north(19.96, -10.58), north(32.44, -10.65), north(40.42, -10.29)],
      height: 1.68,
      depth: 1.32,
      tint: '#4c662b',
    },
    { kind: 'wall', line: [north(42.84, -10.22), north(50.88, -9.71)], height: 0.97, tint: 'brick:#81594b' },
  ],
  shrubs: [
    [...at(12.16, -11.64), 2.11, '#4d602b'],
    [...at(26.41, -11.12), 2.27, '#51672b'],
    [...at(34.62, -10.92), 1.84, '#5f743e'],
    [...at(34.22, 10.32), 1.53, '#486531'],
    [...at(35.69, 10.81), 1.47, '#68763a'],
    [...at(171.62, -13.18), 1.22, '#5c6b31'],
    [...north(27.62, -11.56), 2.65, '#647931'],
    [...north(37.17, -11.15), 2.37, '#596925'],
    [...north(44.29, -10.5), 1.94, '#586f2d'],
  ],
  // Low return and garage at the diagonal pair, visible to the right in
  // 7714534. Keep its drive separate from the path over the fork.
  sheds: [
    {
      at: at(30.77, 13.68),
      yaw: yaw + Math.PI,
      size: [2.93, 5.07, 2.38, 2.62],
      walls: 'render:#99948a',
      roof: 'felt:#615e55',
      door: '#cecdc5',
    },
  ],
  // The vehicles and bins represent the use of the forecourts. Leave both
  // door approaches and the paving between them clear.
  cars: [
    { at: at(49.54, -12.92), yaw: yaw - 0.032, paint: 0, scale: 0.91 },
    { at: at(130.14, -15.4), yaw: yaw + Math.PI + 0.018, paint: 4, scale: 0.94 },
    { at: at(178.52, -15.21), yaw: yaw + 0.024, paint: 6, scale: 0.96 },
    { at: north(15.04, -13.77), yaw: turn + Math.PI + 0.043, paint: 2, scale: 0.93 },
  ],
  bins: [
    [...north(1.84, -6.79), turn - 0.07, '#425739'],
    [...at(31.94, -10.51), yaw, '#435346'],
    [...at(32.56, -10.52), yaw - 0.08, '#384457'],
  ],
}
const boundary = guards(yard)
type Solid = NonNullable<PlacePlan['solids']>[number]

export default {
  bounds: [2252, 1940, 2396, 2354],
  // Smaller trees beyond the footway in 5170523 and 7905589, and the
  // leafier backdrop to the stop and crossing in 8052974. Sizes estimated.
  trees: [
    [...at(34.46, 11.67), 4.93, 4.39],
    [...at(171.21, -14.35), 5.56, 4.16],
    [...north(24.37, -15.86), 7.96, 7.14],
    [...north(43.45, -13.82), 11.22, 9.63],
    [...north(43.52, 13.69), 10.71, 8.62],
  ],
  walls: [
    ...boundary.walls,
    // Guard the glass and the bench, leaving the whole front open.
    ...stops.map(({ name, at, s }): NonNullable<PlacePlan['walls']>[number] => {
      const w = width / 2 - 0.04,
        d = depth / 2 - 0.05
      return [
        name,
        [at(s - w, inset + d), at(s - w, inset - d), at(s + w, inset - d), at(s + w, inset + d)],
        0.08,
        2.32,
      ]
    }),
  ],
  solids: [
    ...boundary.solids,
    ...bushes(yard),
    ...stops.map(
      ({ name, at, s, yaw }): Solid => [
        name + '-bench',
        plot(at(s - 0.25, inset - depth / 2 + 0.28), yaw, 2.2, 0.28),
        0.58,
      ]
    ),
    ...boxes.map((u, i): Solid => ['post-box-' + i, plot(front(u, 0.54), frontYaw, 0.57, 0.29), 1.32]),
    ...cycles.map(({ centre, yaw }, i): Solid => ['bike-' + i, plot(centre, yaw, 1.73, 0.48), 1.06]),
    ...signals.map((p, i): Solid => ['signal-' + i, post(p, 0.12), 3.95]),
    ...signs.map((p, i): Solid => ['lamp-' + i, post(p, 0.15), 8.28]),
  ],
} satisfies PlacePlan
