import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { guards, parked, plot, post, type Yard } from '../../yardPlan'

// Cambridge Waitrose. From the west end of the canopy, u runs along the
// frontage towards Hauxton Road. Positive v runs back into the store.
export const origin: Vec2 = [-466, 3560.7]
export const yaw = -Math.atan2(23.7, 65.8)
export const at = frameAt(origin, yaw)
export const turn = ([u, v]: Vec2) => at(u, v)

// OSM w184443408 follows the roof. The two photographs show open ground
// under the front and east beams, except at the projecting glass lobby.
export const recess: Vec2[] = [
  [66.55, 3.5],
  [59.2, 3.5],
  [59.2, 1],
  [46.7, 1],
  [46.7, 3.5],
  [0.04, 3.5],
]
export const columns: Vec2[] = [
  ...[2.9, 8.95, 15, 21, 27.1, 33.15, 39.2, 45.25, 63.2, 68.9].map((u): Vec2 => [u, 0.96]),
  [69.48, 7],
  [70.05, 13],
  [70.62, 19],
  [71.19, 25],
  [71.76, 31],
  [70.18, 34.8],
  [68.44, 38.58],
]
export const waitroseWalls = {
  corners: 14,
  cuts: [[7, 13, ...recess.flatMap(turn)]],
  columns: [0.28, ...columns.flatMap(turn)],
  above: [[5.18, 6.86, 0] as [number, number, number]],
}

// Rows follow the service aisles on either side of footway w4079899.
// Occupancy is illustrative. The wider bays flank the central path.
export const rows = [
  { u: 4.1, start: -44.6, pitch: 2.5, count: 13 },
  { u: 14.15, start: -44.6, pitch: 2.5, count: 13 },
  { u: 19.35, start: -44.6, pitch: 2.5, count: 13 },
  { u: 29.7, start: -44.6, pitch: 2.5, count: 13 },
  { u: 34.88, start: -44.6, pitch: 2.5, count: 13 },
  { u: 44.91, start: -44.6, pitch: 3.27, count: 10 },
  { u: 53.19, start: -44.6, pitch: 3.27, count: 10 },
  { u: 63.4, start: -44.6, pitch: 2.5, count: 13 },
  { u: 71.52, start: -39.6, pitch: 2.5, count: 11 },
  { u: 13.9, start: -85.4, pitch: 2.5, count: 13 },
  { u: 19.0, start: -85.4, pitch: 2.5, count: 13 },
  { u: 29.25, start: -85.4, pitch: 2.5, count: 13 },
  { u: 34.35, start: -85.4, pitch: 2.5, count: 13 },
]
const occupied = [
  [0, 2, 1],
  [0, 7, 2],
  [1, 10, 4],
  [2, 6, 1],
  [2, 9, 2],
  [2, 11, 7],
  [3, 4, 2],
  [3, 7, 6],
  [3, 8, 0],
  [3, 9, 4],
  [3, 11, 1],
  [3, 12, 2],
  [4, 5, 7],
  [4, 7, 4],
  [4, 10, 3],
  [4, 11, 2],
  [4, 12, 6],
  [5, 5, 4],
  [5, 6, 7],
  [5, 8, 4],
  [5, 9, 1],
  [6, 4, 7],
  [6, 6, 2],
  [6, 9, 4],
  [7, 4, 2],
  [7, 5, 6],
  [7, 7, 4],
  [7, 8, 0],
  [7, 9, 1],
  [7, 11, 7],
  [8, 3, 1],
  [8, 9, 3],
  [9, 3, 6],
  [9, 6, 4],
  [10, 7, 2],
  [11, 3, 1],
  [11, 10, 7],
  [12, 5, 4],
  [12, 11, 6],
]
// Pick-up spaces backing onto the roundabout approach. Turn them
// progressively to keep the tails clear of the bend and the columns.
export const pickup: Vec2[] = [
  [70.65, 41.99],
  [71.49, 39.15],
  [72.55, 36.24],
  [73.17, 33.43],
  [73.94, 30.42],
]
// Both arms are folded back along the planted islands in Geograph
// 8382853. Keep the aisle between them and the pedestrian crossing open.
export const arms: [Vec2, Vec2][] = [
  [at(83.79, 20.88), at(84.44, 24.46)],
  [at(76.02, 20.91), at(75.93, 24.49)],
]
export const approachSign = at(75.63, 19.56),
  crossingSign = at(95.97, 23.38)
export const yard: Yard = {
  cars: [
    ...occupied.map(([row, bay, paint], i) => {
      const { u, start, pitch } = rows[row]
      const v = start + (bay + 0.5) * pitch
      return parked(at(u, v), at(u + (i % 3 ? 5 : -5), v + 0.08 * ((i % 5) - 2)), paint, 0.92 + 0.026 * (i % 4))
    }),
    ...pickup.map(([u, v], i) =>
      parked(at(u, v), at(u - 3, v - 4.56 + i * 0.85), [4, 6, 7, 1, 5][i], 0.91 + (i % 2) * 0.054)
    ),
    ...[51.68, 54.23, 59.33, 64.43, 66.98].map((u, i) =>
      parked(at(u, -53.55), at(u, -56), [1, 7, 3, 4, 6][i], 0.93)
    ),
    ...[-12.14, -17.72, -20.36, -23.03].map((v, i) => parked(at(81.63, v), at(85, v), [3, 2, 6, 4][i], 0.96)),
    ...[81.84, 84.47, 87.1].map((u, i) => parked(at(u, -36.47), at(u, -32.53), [4, 5, 6][i], 0.93)),
    parked(at(98.25, 16.07), at(101.47, 16.02), 4, 0.91),
  ],
  edges: [
    {
      kind: 'hedge',
      line: [at(68, 42.65), at(68.18, 47.63), at(68.36, 55.46)],
      height: 1.14,
      depth: 1.54,
      tint: '#42552f',
    },
    {
      kind: 'hedge',
      line: [at(72.33, 7.6), at(73.64, 18.3), at(74.92, 19.67), at(75.25, 24.6)],
      height: 0.67,
      depth: 1.19,
      tint: '#56683c',
    },
    { kind: 'hedge', line: [at(83.49, 5.6), at(83.81, 18.88)], height: 0.61, depth: 1.09, tint: '#4f653c' },
    { kind: 'hedge', line: [at(84.41, 20.72), at(85.13, 24.52)], height: 0.57, depth: 1.03, tint: '#53673c' },
    {
      kind: 'hedge',
      line: [at(96.35, 18.49), at(96.92, 19.55), at(96.81, 24.87)],
      height: 0.74,
      depth: 1.38,
      tint: '#466237',
    },
    // The boundary of w1262578709 bends around the crossing.
    {
      kind: 'leaves',
      line: [at(99.62, 18.13), at(99.71, 24.86), at(110.33, 33.84)],
      height: 1.47,
      depth: 1.64,
      tint: '#506938',
      sprays: 2.25,
    },
    {
      kind: 'leaves',
      line: [at(113.64, 37.41), at(118.57, 43.85), at(126.21, 48.83)],
      height: 1.79,
      depth: 1.77,
      tint: '#4d603a',
      sprays: 2.25,
    },
    { kind: 'hedge', line: [at(88.6, 2.23), at(88.75, 17.51)], height: 0.83, depth: 1.42, tint: '#526339' },
    { kind: 'hedge', line: [at(51.23, -57.53), at(56.13, -57.59)], height: 0.64, depth: 1.5, tint: '#475d39' },
    { kind: 'hedge', line: [at(83.33, -39.53), at(96.36, -39.58)], height: 1.62, depth: 1.35, tint: '#4f6337' },
    {
      kind: 'hedge',
      line: [at(96.1, -36.07), at(98.6, -35.94), at(98.8, -32.39)],
      height: 1.36,
      depth: 1.11,
      tint: '#586d3b',
    },
  ],
}
const parkedYard = guards(yard)
export const lamps = [
  at(50.94, -56.95),
  at(47.55, -24.61),
  at(44.38, -11.67),
  at(65.96, -14.54),
  at(31.97, -14.55),
  at(16.65, -13.92),
  at(32, -53.22),
  at(86.76, 40.06),
]
export const posts = [
  at(47.32, -53.83),
  at(49.91, -53.67),
  at(47.34, -51.61),
  at(87.18, 17.83),
  at(87.96, 18.32),
  ...[-44.62, -41.41, -38.26, -35.23, -32.08, -28.9, -25.8, -22.59, -19.48, -16.31, -13.21].map((v) =>
    at(47.42 + (v + 45) * 0.024, v)
  ),
  ...[1, 2, 3, 4, 5].map((i) => at(48.6 + i * 2.45, -4.31)),
  ...[36.8, 38.13, 39.46, 40.79].map((v) => at(68.32 - (v - 36.8) * 0.3, v)),
]
export const benchAt = at(47.24, -52.83),
  letter = at(70.41, 27.83),
  bikes = at(68.25, 33.12)
// Uncovered trolley rails in the car park and below the east canopy.
export const carts = [
  { at: at(44.9, -38.12), yaw },
  { at: at(68.2, 19.65), yaw: yaw + Math.PI / 2 },
  { at: at(68.2, 12.5), yaw: yaw + Math.PI / 2 },
]
// Shell's eight charge points at 52.171879, 0.111904. Three paired
// white units and one larger rapid unit are estimated from the marked
// bays of Geograph 7736067 and the operator's connector count.
export const chargers = [-6.46, -11.9, -17.34, -22.78]
export const chargeBoard = at(85.16, -14.78)
export const chargePosts = chargers.flatMap((v) => [at(84.51, v), at(85.78, v)])
export default {
  bounds: [-468, 3470, -340, 3652],
  trees: [
    [...at(51.61, -57.52), 6.2, 4.2],
    [...at(66.71, -15.22), 6.8, 4.2],
    [...at(32.35, -15.28), 5.9, 3.8],
    [...at(16.72, -15.26), 5.2, 3.6],
    [...at(88.73, 5.3), 7.1, 5.1],
    // Deep planting beyond the northern aisle, inferred from the winter view and EA returns.
    [...at(81.73, -43.36), 9.2, 7.92],
    [...at(83.16, -49.4), 9.71, 8.92],
    [...at(87.78, -52.56), 10.54, 9.87],
    [...at(90.53, -38.62), 8.7, 8.61],
    [...at(96.73, -36.83), 9.21, 7.46],
    [...at(85.14, -25.81), 7.46, 4.63],
    // The wood sits inside the playable perimeter, where outerWood
    // supplies no trees. Stems are estimated from canopy returns and
    // the August 2026 view across the drive. Keep clear of both paths.
    [...at(107.45, -15.73), 10.21, 8.44],
    [...at(110.36, -8.56), 10.78, 9.73],
    [...at(112.41, 2.06), 12.34, 10.54],
    [...at(109.88, 14.49), 11.46, 10.31],
    [...at(102.37, 20.13), 10.78, 9.51],
    [...at(111.76, 23.15), 12.77, 11.36],
    [...at(119.16, 16.73), 10.93, 9.85],
    [...at(115.84, 30.31), 12.91, 11.75],
    [...at(123.93, 24.47), 10.45, 10.31],
    [...at(130.74, 27.12), 13.37, 10.32],
    [...at(126.68, 33.09), 10.22, 9.75],
    [...at(133.05, 18.45), 14.1, 10.42],
    [...at(117.82, 38.03), 10.65, 9.44],
    [...at(131.7, 40.26), 11.78, 10.21],
  ],
  walls: [...parkedYard.walls, ['east-gate', arms[0], 0.15, 1.08], ['west-gate', arms[1], 0.15, 1.08]],
  solids: [
    ...parkedYard.solids,
    ['approach-sign', post(approachSign, 0.074), 2.91],
    ['crossing-sign', post(crossingSign, 0.076), 2.42],
    ['bench', plot(benchAt, yaw + Math.PI / 2, 1.49, 0.51), 0.91],
    ['postbox', post(letter, 0.5), 1.41],
    ['bikes', plot(bikes, yaw, 1.91, 6.1), 1.11],
    ['charging-board', plot(chargeBoard, yaw, 0.105, 1.23), 2.03],
    ...chargers.map((v, i): [string, ReturnType<typeof plot>, number] => [
      'charger-' + i,
      plot(at(85.1, v), yaw, i ? 0.32 : 0.64, i ? 0.498 : 0.98),
      i ? 1.5 : 2.14,
    ]),
    ...chargePosts.map((p, i): [string, ReturnType<typeof post>, number] => [
      'charging-post-' + i,
      post(p, 0.12),
      0.96,
    ]),
    ...carts.map(({ at, yaw }, i): [string, ReturnType<typeof plot>, number] => [
      'trolleys-' + i,
      plot(at, yaw, 4.43, 2.21),
      1.02,
    ]),
    ...lamps.map((p, i): [string, ReturnType<typeof post>, number] => ['lamp-' + i, post(p, 0.14), 4.56]),
    ...posts.map((p, i): [string, ReturnType<typeof post>, number] => ['bollard-' + i, post(p, 0.15), 0.92]),
  ],
} satisfies PlacePlan
