import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { guards, offset, parked, plot, post, type Yard } from '../../yardPlan'

// The ground round Petworth Street, Geldart Street and St Matthew's Court: the green at St Matthew's
// Street with its small trees, planting beside the church hall and the vicarage, back gardens of
// 14 to 18 Geldart Street and the car park of the flats. ../petworthGround.ts draws it.
//
// Trees, tall hedges and shrubs stand where the Environment Agency height survey of 11 December 2019
// has them, with its heights. Kinds are unknown. Estimated: the fences of the back gardens, the edge
// of the car park, the cars in it and the exact place of the lamp and the pole by the church.

/** Mapped lines. Distances along them are in metres from their first point. */
export const petworth: Vec2[] = [
  [1494.5, -263.7],
  [1410.6, -244.3],
  [1399.1, -238],
]
export const geldart: Vec2[] = [
  [1517.1, -207.7],
  [1411.4, -194],
]
export const matthews: Vec2[] = [
  [1399.1, -238],
  [1403.5, -200.2],
]
export const young: Vec2[] = [
  [1362.5, -285.7],
  [1471.8, -318.4],
]

/** St Matthew's Street, with the church hall on the right. */
const street: Vec2[] = [
  [1381.4, -175.6],
  [1379.7, -187.6],
  [1375.9, -238.6],
]
const byHall = (s: number, paint: number) =>
  parked(offset(street, s, 1.92), offset(street, s - 1, 1.92), paint, 1 - (paint % 3) * 0.058)

/** Metres along the backs of 18 to 15 Geldart Street from the west, then out into the gardens. */
const backs = (u: number, out: number): Vec2 => [1454.2 + 0.9895 * u + 0.1438 * out, -182.8 - 0.1438 * u + 0.9895 * out]
const boards = '#84735a'
/** Dark leaves of yew and laurel, and lighter ones. */
const dark = '#4d6b3a',
  light = '#66803f'

export const yard: Yard = {
  paving: [
    // Car park at the end of the service way beside the flats 11 and 12.
    {
      ring: [
        [1474.5, -211.6],
        [1489.7, -213.4],
        [1486.3, -227],
        [1472.7, -225.3],
      ],
      finish: 'asphalt:#a19b92',
      y: 0.012,
    },
  ],
  edges: [
    { kind: 'board', line: [backs(-0.3, -1.4), backs(-0.3, 4.3), backs(30.6, 4.3), backs(30.6, -1.4)], height: 1.8, tint: boards },
    ...[7.6, 15.2, 22.7].map((u) => ({
      kind: 'board' as const,
      line: [backs(u, u === 15.2 ? -1.4 : 0.4), backs(u, 4.2)],
      height: 1.7,
      tint: boards,
    })),
    { kind: 'board', line: [[1487.9, -185.9], [1488.4, -179.2], [1497.4, -180.5], [1505.3, -181.6]], height: 1.8, tint: boards },
    { kind: 'board', line: [[1496.2, -189.7], [1497.3, -180.6]], height: 1.7, tint: boards },
    // Tall shrubs between the gardens of the vicarage and of Vicarage Terrace, and a hedge beyond the church.
    { kind: 'leaves', line: [[1424.2, -174.3], [1431, -175.2], [1438.2, -176.4]], height: 2.5, depth: 1.8, tint: dark },
    { kind: 'hedge', line: [[1407.4, -170.6], [1420.2, -171]], height: 1.3, depth: 0.8, tint: '#4f7039' },
    // Low planting round the garden at the west end of Petworth Street.
    { kind: 'leaves', line: [[1404.4, -231], [1404.9, -234.6], [1408.2, -236.6]], height: 0.85, depth: 0.8, tint: light },
  ],
  shrubs: [
    // By the wall of the church hall: https://www.geograph.org.uk/photo/5913742 (27 August 2018).
    [1396.3, -222.3, 1.5, dark],
    [1394.4, -222.1, 1.75, '#587a3c'],
    [1392.6, -221.9, 1.5, dark],
    // On the grass north of it.
    [1385, -230, 1.9, light],
    [1387.1, -230.6, 1.6, dark],
    [1388.6, -227.3, 2, light],
    [1388.4, -224.5, 1.8, dark],
    // On the green at the bend of St Matthew's Street.
    [1369.2, -268.7, 2, light],
    [1374.8, -270.2, 1.5, dark],
    // Gardens between 1 Petworth Street and St Matthew's Court.
    [1410.2, -233, 0.85, light],
    [1412.4, -233.8, 1, '#7c8a48'],
    [1406.9, -221.6, 0.9, '#7c8a48'],
    [1409.7, -221.7, 1.2, light],
    [1412.1, -222, 1, dark],
    [1414.6, -222.8, 1, light],
  ],
  cars: [
    parked([1476.9, -213.9], [1475.9, -213.8], 2, 0.94),
    parked([1475.9, -218.8], [1474.9, -218.7], 5, 1),
    parked([1475.4, -221.5], [1476.4, -221.6], 0, 0.95),
    // Before the church hall: https://www.geograph.org.uk/photo/5913727 (27 August 2018).
    byHall(20.8, 0),
    byHall(41.6, 3),
    byHall(47.6, 0),
  ],
}

/** Lamp and timber pole where the court turns into Geldart Street, on the photograph above. */
export const lamp: Vec2 = offset(geldart, 104.4, -4.62)
export const pole: Vec2 = offset(geldart, 101.6, -4.7)

/** Old stone post at the corner of Sturton Street: https://www.geograph.org.uk/photo/3158841 (30 September 2012). */
export const stone: Vec2 = [1514.8, -203.9]

const solid = guards(yard)
/** People step round the larger shrubs. */
const bushes = (yard.shrubs ?? []).flatMap(([x, z, size], i): NonNullable<PlacePlan['solids']> =>
  size < 1.2 ? [] : [['bush-' + i, plot([x, z], 0.4, 0.8 * size, 0.8 * size), 0.95 * size]]
)

export default {
  bounds: [1364, -321, 1516, -169],
  trees: [
    // The green between Petworth Street and St Matthew's Street.
    [1370.4, -265.3, 6.9, 3.6],
    [1373.1, -263, 6.9, 2.8],
    [1379.8, -254.2, 6.1, 2.8],
    [1381.8, -247.7, 7, 3.2],
    [1391.9, -246.8, 5.4, 3.4],
    [1397.7, -247.6, 7.5, 3.8],
    [1400.3, -245.3, 6.9, 3.4],
    [1409.3, -249.6, 7.1, 3.6],
    // Corner of 1 Petworth Street.
    [1412.8, -237.7, 5, 2.4],
    // Between the church hall and the church, over the hedge: https://www.geograph.org.uk/photo/5913727.
    [1386.6, -199.6, 15.5, 8.5],
    // Garden of the vicarage.
    [1427.8, -178.7, 7.4, 4.2],
    // Behind the houses of Petworth Street and Young Street.
    [1452.9, -228.2, 6.4, 3],
    [1477.6, -229.6, 7.8, 3.6],
    [1412.2, -276.2, 4.7, 3],
    [1430.2, -275.6, 4.9, 2.8],
    [1451, -283, 4.7, 2.8],
  ],
  walls: solid.walls,
  solids: [...solid.solids, ...bushes, ['lamp', post(lamp, 0.16), 5], ['pole', post(pole, 0.24), 6], ['stone', post(stone, 0.26), 0.9]],
} satisfies PlacePlan
