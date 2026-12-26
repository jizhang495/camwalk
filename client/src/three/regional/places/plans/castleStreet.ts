import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { innAt, innPlan } from '../../castleInnPlan'
import { churchPoint } from '../../castleStreetPlan'
import { offset, parked, plot, type Vehicle } from '../../yardPlan'

// Castle Street from Castle Row down to the Methodist church, with the Castle Inn, the
// stepped wall of the castle lawn, the car park of the church and St Peter's Street behind
// it. The painter in places/castleStreet.ts lists the photographs. Walls follow the lines
// of OpenStreetMap. Trees are the crowns of the Environment Agency survey of 2019.

/** The road from the top of the lawn down to St Peter's Street. Its right is the church side. */
export const street: Vec2[] = [
  [-305.4, -946.3],
  [-296.2, -920.8],
  [-291.4, -907.7],
  [-286, -895.2],
  [-277.9, -880.8],
  [-273.9, -875.2],
  [-262.4, -861.9],
  [-235.8, -828.2],
  [-193.4, -779],
]
/** St Peter's Street from Whyman's Lane down to Castle Street. Its left is the church side. */
export const peters: Vec2[] = [
  [-332.1, -862.6],
  [-322.8, -856.9],
  [-314.4, -853.4],
  [-289.1, -832.1],
  [-266.5, -815.6],
  [-253.9, -810.1],
]
export const kerb = 2.95

/** Stepped brick wall round the castle lawn, w1065710031, from the yard of the inn. */
export const lawnWall: Vec2[] = [
  [-280.4, -901.7],
  [-293.8, -940.7],
  [-292.4, -944.8],
  [-270.4, -952.5],
]
export const lawnWallHigh = 0.72
/** Walls either side of the yard gate, w1428144002 and w1428144003. */
export const yardWalls: Vec2[][] = [
  [
    [-278.2, -894.8],
    [-279.6, -899],
  ],
  [
    [-278.2, -894.8],
    [-271.9, -898.4],
  ],
]
export const yardGate: Vec2[] = [
  [-276.95, -893.05],
  [-278.1, -894.65],
]

/** Fence of the car park with its open gate, w146202981, and garden walls, w146202987 and w146202982. */
export const parkFence: Vec2[][] = [
  [
    [-281.75, -832],
    [-286.9, -835.45],
  ],
  [
    [-290.6, -838],
    [-297.3, -842.6],
  ],
]
export const gardenWalls: Vec2[][] = [
  [
    [-297.3, -842.6],
    [-293.5, -845.1],
    [-284.95, -851.15],
  ],
  [
    [-293.6, -845.3],
    [-295.2, -847.8],
  ],
]
/** Bays at the wall of No. 37, by the line between them, in metres back from the church front. */
export const bays = [-2.6, -5.3, -8, -10.7, -13.4]
const nose = (v: number, paint: number, scale = 0.96): Vehicle =>
  parked(churchPoint(36.9, v), churchPoint(40, v), paint, scale)
export const churchCars = [nose(-4, 0), nose(-6.65, 3, 0.94), nose(-12.1, 5)]

/** Cars against the north kerb of St Peter's Street. */
const beside = (s: number, paint: number, scale = 0.96) => {
  const at = (d: number): Vec2 => offset(peters, d, -(kerb - 1.05))
  return parked(at(s), at(s + 2), paint, scale)
}
export const streetCars = [beside(24.5, 1), beside(36, 2), beside(41.6, 4, 0.94), beside(66.5, 5), beside(72.4, 0, 0.94)]

/** Shelter of the bus stop: rear corners from left to right as seen from the road. */
export const shelter: [Vec2, Vec2] = [offset(street, 15.4, 9.9), offset(street, 11.4, 9.9)]
/** Lamps, with metres down the street and out to its right. */
export const lamps = [
  [20, -4.35],
  [38, 4.35],
  [79, 5],
  [103, -5.1],
  [122, 4.75],
].map(([s, r]) => {
  const at = offset(street, s, r),
    [x, z] = offset(street, s, 0)
  return { at, yaw: Math.atan2(x - at[0], z - at[1]) }
})
export const peterLamps = [18, 60].map((s) => {
  const at = offset(peters, s, 4.3),
    [x, z] = offset(peters, s, 0)
  return { at, yaw: Math.atan2(x - at[0], z - at[1]) }
})
export const bollards: Vec2[] = [
  [-296.3, -886.7],
  [-308.45, -921.2],
]
/** Bicycles against the rail of Bell's Court, on the side of the lane. */
export const cycles: [at: Vec2, tint: string, basket: boolean][] = [0.2, 0.31, 0.44, 0.62, 0.74].map((t, i) => [
  [-305.7 + 13.9 * t - 0.2, -879.2 - 8.3 * t - 0.34],
  ['#2c4f86', '#33383b', '#7c2f34', '#51616b', '#2f5a44'][i],
  i % 2 === 1,
])
export const bins: [at: Vec2, yaw: number][] = [
  [[-303.7, -879.5], 0.54],
  [[-302.95, -879.95], 0.54],
]
export const letterBoxAt: Vec2 = [-277.6, -895.75]
/** Shrubs of the garden behind Bell's Court and on the bank of the castle. */
export const shrubs: [x: number, z: number, size: number, tint: string][] = [
  [-296.4, -844.2, 1.2, '#5f7f45'],
  [-291.6, -848.0, 1.1, '#6d8a48'],
  [-289.4, -849.6, 0.8, '#8a9a55'],
  // Behind the pavement of St Peter's Street, where the survey has growth of 1.4 and 3.6 m.
  [-303.2, -851.9, 1.2, '#4f7038'],
  [-301.7, -853.8, 1.3, '#66803f'],
  [-303.2, -855.6, 1.1, '#7d9d6a'],
  [-296.8, -857.6, 1.3, '#5a7a43'],
]

/** Buttresses on the front of the church, wide enough to walk into. */
const buttresses: [at: Vec2, wide: number, deep: number][] = [
  [[-256.4, -840.9], 0.8, 0.4],
  [[-253, -836.9], 0.7, 0.5],
  [[-260.9, -846.1], 0.7, 0.4],
]
const plan: PlacePlan = {
  bounds: [-319, -954, -228, -819],
  trees: [
    [-268, -903, 7.7, 5.2],
    [-264.5, -911.6, 8.5, 5.6],
    [-257, -898, 8.1, 5],
    [-245, -909, 9.8, 6.2],
    [-249, -888, 11.9, 7.4],
    [-245, -925.4, 9.6, 6],
    [-255, -955, 7.7, 5],
    [-299, -855, 7.1, 4.6],
    [-310, -858, 7.1, 4.4],
  ],
  walls: [
    ['lawn', lawnWall, 0.34, lawnWallHigh],
    ...yardWalls.map((line, i): NonNullable<PlacePlan['walls']>[number] => ['yard-' + i, line, 0.3, 1.6]),
    ['yard-gate', yardGate, 0.12, 1.7],
    ...parkFence.map((line, i): NonNullable<PlacePlan['walls']>[number] => ['park-' + i, line, 0.12, 1.15]),
    ...gardenWalls.map((line, i): NonNullable<PlacePlan['walls']>[number] => ['garden-' + i, line, 0.26, 1.5]),
    ['shelter', shelter, 0.12, 2.5],
  ],
  solids: [
    ...buttresses.map(([at, wide, deep], i): NonNullable<PlacePlan['solids']>[number] => ['buttress-' + i, plot(at, 2.2888, wide, deep), 3]),
    ['inn', [innAt(0, 0), innAt(innPlan.mid, 0), innAt(innPlan.mid, -7), innAt(0.42, -7.1)], 9],
    ['inn-cottage', [innAt(innPlan.mid, 0), innAt(innPlan.end, 0), innAt(19.1, -10.05), innAt(10, -9.25)], 5],
    ...[...churchCars, ...streetCars].map(({ at, yaw, scale }, i): NonNullable<PlacePlan['solids']>[number] => [
      'car-' + i,
      plot(at, yaw, 1.8, 4.4 * scale),
      1.45,
    ]),
    ...[...lamps, ...peterLamps].map(({ at }, i): NonNullable<PlacePlan['solids']>[number] => ['lamp-' + i, plot(at, 0, 0.18, 0.18), 5]),
    ...bollards.map((at, i): NonNullable<PlacePlan['solids']>[number] => ['bollard-' + i, plot(at, 0, 0.18, 0.18), 1]),
    ...cycles.map(([at], i): NonNullable<PlacePlan['solids']>[number] => ['cycle-' + i, plot(at, 0.538, 1.7, 0.4), 1]),
    ...bins.map(([at, yaw], i): NonNullable<PlacePlan['solids']>[number] => ['bin-' + i, plot(at, yaw, 0.6, 0.72), 1.05]),
    ...shrubs.map(([x, z, size], i): NonNullable<PlacePlan['solids']>[number] => ['shrub-' + i, plot([x, z], 0, size * 0.8, size * 0.8), size]),
  ],
}
export default plan
