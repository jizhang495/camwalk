import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { guards, offset, parked, plot, post, type Vehicle, type Yard } from '../../yardPlan'
import { yard as terrace } from './parkersYard'

// New Street from St Matthew's Street to York Street: the small roundabout at Sturton Street, trees at
// both kerbs, the bed at the closed end of Young Street, the forecourt of the car sales office at 87 East
// Road and the playground of the nursery. ../newStreetGround.ts draws it.
//
// Trees and shrubs stand where the Environment Agency height survey of 11 December 2019 has them, moved
// off the pavement where the mapped line runs too near. Kinds are unknown. The survey also gives the
// long store between the nursery and Albert House, which the map lacks. Estimated: its brick and door,
// the edge of the forecourt, all cars, the two young trees by the university and each post.

export const axis: Vec2[] = [
  [1332.9, -284.6],
  [1341.7, -305.3],
  [1346.1, -313.2],
  [1352.8, -321.6],
  [1361.4, -328.8],
  [1374.7, -336.5],
  [1400.3, -347.8],
  [1438.4, -363.1],
  [1523, -398.8],
]
/** Metres from St Matthew's Street and to the south side of the mapped line. */
const on = (s: number, r: number) => offset(axis, s, r)
/** York Street from the bend to New Street, with the park on the left. */
const york: Vec2[] = [
  [1548.1, -335.7],
  [1539.1, -349.3],
  [1531.7, -369.7],
  [1523, -398.8],
]
const park = (s: number): Vec2 => offset(york, s, -5.7)

export const roundabout: Vec2 = [1452.5, -369.1]
/** Blue signs of the roundabout, each with the direction it faces. */
export const signs: [at: Vec2, faces: Vec2][] = [
  [
    [1458.4, -375.8],
    [1475, -379],
  ],
  [
    [1448.6, -360.9],
    [1440, -364],
  ],
]

/** Metres along the front of the car sales office from the south, then out from it. */
const sales = (u: number, out: number): Vec2 => [
  1367 + 0.8025 * u - 0.597 * out,
  -388.7 - 0.597 * u - 0.8025 * out,
]
const forSale: Vehicle[] = (
  [
    [2.9, 0],
    [5.6, 5],
    [8.3, 2],
    [11, 4],
  ] as Vec2[]
).map(([u, paint]) => parked(sales(u, 4.3), sales(u, 5.3), paint, 1 - (paint % 3) * 0.058))

// By the university west of its passage: https://www.geograph.org.uk/photo/5708583 (16 March 2018), and on
// both sides beyond the roundabout: https://www.geograph.org.uk/photo/4844927 (17 October 2015).
// Those on the left stand between the garden gates.
const kerbside: Vehicle[] = (
  [
    [63, 1.92, 2],
    [73.3, 1.93, 0],
    [79.3, 1.92, 4],
    [183.4, 1.93, 1],
    [202.4, 1.92, 5],
    [208.5, 1.93, 0],
    [192.4, -1.92, 2],
    [202.4, -1.93, 3],
    [212.6, -1.92, 4],
  ] as [number, number, number][]
).map(([s, r, paint]) => parked(on(s, r), on(s - Math.sign(r), r), paint, 1 - (paint % 3) * 0.058))

export const yard: Yard = {
  paving: [
    {
      ring: [
        sales(0, 0.05),
        [1365.4, -390.1],
        [1361.6, -396],
        [1359.6, -399.2],
        [1366, -405],
        [1370.1, -405.8],
        [1380.6, -398.2],
        [1380, -395],
        sales(14.05, 0.05),
      ],
      finish: 'asphalt:#a49e95',
    },
  ],
  sheds: [
    {
      at: [1444.9, -340.4],
      yaw: 0.309,
      size: [10.2, 3.9, 2.7, 3.45],
      walls: 'gault:#b7a27a',
      roof: 'slate:#5b5f66',
      door: '#3d5a66',
    },
  ],
  shrubs: [
    // Behind the fence of the works: https://www.geograph.org.uk/photo/4583211 (22 July 2015).
    [1379.6, -347.4, 1.7, '#5f7d3f'],
    [1381.6, -350.1, 1.9, '#547338'],
    [1378.4, -350.6, 1.4, '#6c8545'],
    // At the edge of the park.
    [1470.6, -371.3, 1.8, '#5f7d3f'],
    [1473.6, -372.6, 1.6, '#547338'],
    [1461.2, -365.2, 1.3, '#6c8545'],
    // Playground of the nursery.
    [1443.4, -315.7, 1.6, '#5f7d3f'],
    [1441.4, -315.2, 1.3, '#547338'],
  ],
  cars: [
    ...forSale,
    ...kerbside,
    // The car before the last house: https://www.geograph.org.uk/photo/4583241 (22 July 2015).
    parked(terrace(20.4, 3.2), terrace(19.4, 3.2), 1, 0.92),
  ],
}

/** Dark red barberries in the bed between Young Street and St Matthew's Street, with a timber pole. */
export const bed: Vec2[] = [
  [1361.2, -278.7],
  [1360.9, -283.9],
  [1354.3, -282.5],
  [1357.6, -280.1],
]
export const barberries: Vec2[] = [
  [1360.2, -279.9],
  [1360, -281.4],
  [1359.9, -282.9],
  [1358.6, -280.5],
  [1358.4, -282.1],
  [1357, -281.4],
  [1356.6, -282.4],
  [1355.4, -282.3],
]
export const pole: Vec2 = [1361.6, -284]
/** Steel posts behind the pavement in front of the university. */
export const bollards: Vec2[] = [10, 13.5, 21, 26].map((s) => on(s, 4.8))

const solid = guards(yard)
const bushes = (yard.shrubs ?? []).flatMap(
  ([x, z, size], i): NonNullable<PlacePlan['solids']> =>
    size < 1.2 ? [] : [['bush-' + i, plot([x, z], 0.4, 0.8 * size, 0.8 * size), 0.95 * size]]
)

export default {
  bounds: [1332, -407, 1511, -278],
  trees: [
    // Young trees in the pavement by the university: https://www.geograph.org.uk/photo/5810763 (17 June 2018).
    [...on(17.6, 5.1), 6.4, 2.8],
    [...on(35, 4.85), 6.8, 2.8],
    // Court behind Lacon House.
    [1420.6, -381.8, 8, 4],
    // Playground of the nursery.
    [1444.6, -322.9, 7, 2.6],
    [1442.7, -320.2, 5.2, 2.4],
    [1445.1, -334.6, 3.9, 2.2],
    [1447.3, -334, 3.9, 2.2],
    // Edge of the park along New Street.
    [1462.5, -367.2, 5.6, 3],
    [1477.6, -373.6, 6.2, 3.2],
    [1482.5, -376.4, 4.6, 2.4],
    [1498, -380.6, 6, 3],
    [1504.4, -385, 6.2, 3.4],
    [1514.6, -387.4, 8, 5],
    [1521.6, -382.6, 5.4, 3],
    [1516.4, -372.2, 7.8, 5],
    [1519.8, -371.4, 6.6, 3.6],
    // Tall trees of the park along York Street.
    [1525.8, -362.8, 10.5, 5],
    [...park(9), 13, 7],
    [...park(16.8), 14.2, 7.5],
    [...park(24.5), 16.5, 8],
    [...park(32), 15.6, 8],
    // Before 122 to 128: https://www.geograph.org.uk/photo/1989337 (31 July 2010), and behind them.
    [1567.4, -410.9, 5, 2.2],
    [1577.4, -413.9, 5, 2.2],
    [1574.6, -386.4, 9.8, 5],
  ],
  walls: solid.walls,
  solids: [
    ...solid.solids,
    ...bushes,
    ...barberries.map((at, i): [string, ReturnType<typeof post>, number] => [
      'barberry-' + i,
      post(at, 1),
      0.95,
    ]),
    ['pole', post(pole, 0.24), 6],
    ...bollards.map((at, i): [string, ReturnType<typeof post>, number] => ['bollard-' + i, post(at, 0.14), 1]),
    ...signs.map(([at], i): [string, ReturnType<typeof post>, number] => ['sign-' + i, post(at, 0.1), 2.5]),
  ],
} satisfies PlacePlan
