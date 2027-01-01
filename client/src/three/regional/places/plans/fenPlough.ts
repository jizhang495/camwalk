import type { Vec2 } from '../../../../geo'
import { at, gardenDoor, passage, portals, yaw } from '../../fenPloughPlan'
import type { PlacePlan } from '../../places'
import { guards, parked, plot, post, type Yard } from '../../yardPlan'

// w305516915, w211724316 and w211724247. Retain the mapped path loop,
// service lanes, two through passages and the parking aisles between them.
export const piers: Vec2[] = [
  [passage.left, portals[0][0]],
  [portals[0][1], portals[1][0]],
  [portals[1][1], passage.right],
]
export const bays = [-6.974, 4.437, 10.284, 19.698]
export const yard: Yard = {
  paving: [
    {
      ring: [
        [3438.92, -2303.2],
        [3442.13, -2251.72],
        [3453.75, -2252.66],
        [3473.88, -2254.05],
        [3471.2, -2304.93],
      ],
      finish: 'aggregate:#686661',
      y: -0.018,
    },
    {
      ring: [
        at(-9.75, -35.61),
        at(21.46, -35.61),
        at(23.79, -21.028),
        at(23.69, -7.336),
        at(18.71, -6.641),
        at(18.73, -13.37),
        at(14.695, -13.37),
        at(14.696, -17.49),
        at(1.718, -17.49),
        at(0.729, -18.58),
        at(-8.26, -16.446),
      ],
      finish: 'aggregate:#746f67',
      y: -0.019,
    },
    {
      ring: [
        at(-12.022, -14.434),
        at(gardenDoor + 0.792, -16.562),
        at(gardenDoor + 0.792, -13.426),
        at(-9.467, -13.413),
        at(-9.466, -7.016),
        at(-10.949, -7.015),
      ],
      finish: 'flags:#b4a48f',
      y: 0.012,
    },
  ],
  cars: [
    ...[
      [-46, 2],
      [-55.9, 4],
      [-75.7, 3],
    ].map(([z, paint]) => parked(at(bays[0], z), at(0, z), paint)),
    parked(at(bays[1], -50.95), at(0, -50.95), 7),
    parked(at(bays[1], -63.325), at(0, -63.325), 6),
    parked(at(bays[2], -53.425), at(15, -53.425), 2),
    parked(at(bays[3], -46), at(15, -46), 1),
    parked(at(bays[3], -48.475), at(15, -48.475), 4),
    parked(at(bays[3], -70.75), at(15, -70.75), 5),
    parked(at(-6.574, -20.969), at(-1, -20.969), 3),
    parked(at(-6.574, -23.672), at(-1, -23.672), 6),
  ],
  edges: [
    // The low hedge screens the front rank of cars from the glass room.
    // Its south side stays clear of the existing approach to the pub.
    {
      kind: 'hedge',
      line: [at(-10.471, -16.981), at(-7.839, -17.937), at(-4.508, -18.502)],
      height: 1.339,
      depth: 0.846,
      tint: '#6d8f44',
    },
    {
      kind: 'hedge',
      line: [
        [3424.34, -2234.44],
        [3424.61, -2231.638],
        [3425.259, -2227.894],
      ],
      height: 0.779,
      depth: 0.866,
      tint: '#698046',
    },
    {
      kind: 'hedge',
      line: [
        [3428.694, -2234.186],
        [3430.483, -2232.815],
        [3433.201, -2230.676],
      ],
      height: 0.767,
      depth: 0.842,
      tint: '#687c41',
    },
    {
      kind: 'leaves',
      line: [
        [3435.486, -2206.425],
        [3446.51, -2207.796],
        [3453.804, -2208.513],
        [3464.142, -2209.676],
      ],
      height: 2.364,
      depth: 1.74,
      tint: '#50723b',
      sprays: 1.5,
    },
    {
      kind: 'leaves',
      line: [
        [3425.891, -2244.868],
        [3432.359, -2244.127],
        [3442.519, -2245.924],
      ],
      height: 1.994,
      depth: 1.373,
      tint: '#63783d',
      sprays: 2.3,
    },
    { kind: 'board', line: [at(21.435, -30.917), at(21.686, -20.721)], height: 1.91, tint: '#664a39' },
    {
      kind: 'hedge',
      line: [at(-9.515, -86.939), at(21.616, -86.216)],
      height: 2.328,
      depth: 1.263,
      tint: '#5d733d',
    },
  ],
}

export const rope: Vec2[][] = [
  [at(-13.176, -0.667), at(-13.176, -7.721), at(-9.876, -7.721)],
  [at(-13.176, 1.166), at(-13.176, 4.481), at(-5.232, 4.481), at(-5.232, 0.697)],
]
export const screens: Vec2[][] = [
  [at(-4.973, -6.871), at(-4.973, -4.371)],
  [at(-4.973, -3.661), at(-4.973, -0.414), at(-0.031, -0.414)],
]
export const pots = [at(-13.664, -1.206), at(-13.664, 1.778)]
export const deckTables = [-11.861, -9.282, -6.705].flatMap((x) =>
  [-5.825, -3.429, -1.45, 2.598].map((z) => at(x, z))
)
export const picnicTables: Vec2[] = [
  [3411.291, -2237.84],
  [3412.332, -2233.009],
  [3413.73, -2227.871],
  [3415.374, -2222.29],
  [3416.141, -2217.069],
  [3416.238, -2234.891],
  [3417.276, -2230.842],
  [3417.721, -2226.403],
  [3419.81, -2221.891],
  [3420.236, -2216.468],
  [3422.61, -2219.931],
  [3425.927, -2216.161],
  [3427.538, -2219.783],
]
export const buoy: Vec2 = [3414.158, -2213.482]
export const bankside: Vec2[] = [
  [3409.003, -2234.267],
  [3410.293, -2227.717],
  [3411.583, -2222],
  [3412.443, -2218.087],
  [3413.302, -2214.231],
]
export const shelter: Vec2 = [3418.072, -2238.164]
export const shades: Vec2[] = [
  [3413.395, -2235.505],
  [3421.869, -2215.429],
  [3432.647, -2215.921],
]
export const shelterPosts = [-1.69, 1.69].flatMap((dx) =>
  [-1.592, 1.592].map((dz): Vec2 => [shelter[0] + dx, shelter[1] + dz])
)
const boundary = guards(yard)
type Solid = NonNullable<PlacePlan['solids']>[number]
export default {
  bounds: [3406, -2306, 3482, -2202],
  trees: [
    [3426.599, -2230.018, 11.868, 9.24, 'Pinus'],
    [3437.061, -2227.941, 12.95, 8.431, 'Pinus'],
    [3415.37, -2207.817, 14.18, 14.739, 'Salix'],
    [3432.218, -2205.528, 17.035, 12.7],
    [3438.433, -2206.679, 14.168, 10.72],
    [3443.087, -2210.871, 8.971, 6.537],
    [3450.38, -2207.57, 15.609, 12.697],
    [3453.136, -2210.963, 9.613, 7.82],
    [3461.228, -2211.684, 7.372, 5.163],
    [3467.572, -2211.287, 11.957, 8.932],
    [3413.036, -2256.66, 13.094, 10.112],
    [3419.9, -2258.4, 12.178, 8.29],
    [3432.4, -2239.1, 11.259, 8.481],
    [3434.31, -2246.672, 7.913, 5.856],
    [3440.318, -2242.226, 7.217, 5.144],
    [...at(7.27, -46.384), 9.792, 7.329],
    [...at(7.33, -65.145), 12.17, 10.057],
    [...at(19.64, -62.499), 12.873, 8.305],
    [3442.65, -2280.8, 13.705, 9.832],
  ],
  walls: [
    ...boundary.walls,
    ...rope.map((line, i): NonNullable<PlacePlan['walls']>[number] => ['rope-' + i, line, 0.112, 0.891]),
    ...screens.map((line, i): NonNullable<PlacePlan['walls']>[number] => ['screen-' + i, line, 0.117, 1.173]),
  ],
  solids: [
    ...boundary.solids,
    ...piers.map(
      ([l, r], i): Solid => [
        'passage-' + i,
        plot(at((l + r) / 2, (passage.front + passage.back) / 2), yaw, r - l, passage.front - passage.back),
        3.77,
      ]
    ),
    ...deckTables.map((p, i): Solid => ['table-' + i, plot(p, yaw, 1.623, 0.707), 0.827]),
    ...picnicTables.map((p, i): Solid => ['picnic-' + i, plot(p, 0.141, 1.692, 2.44), 0.759]),
    ...pots.map((p, i): Solid => ['pot-' + i, post(p, 0.705), 0.716]),
    ...shelterPosts.map((p, i): Solid => ['shelter-' + i, post(p, 0.151), 2.46]),
    ...bankside.map((p, i): Solid => ['mooring-' + i, post(p, 0.111), 0.916]),
    ...shades.map((p, i): Solid => ['parasol-' + i, post(p, 0.276), 2.897]),
    ['lifebuoy', post(buoy, 0.132), 1.749],
  ],
} satisfies PlacePlan
