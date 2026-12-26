import type { Vec2 } from '../../../../geo'
import type { Lot } from '../../causewayPlan'
import { on } from '../../napierPlan'
import { gableFront, houseFront, lastFront, mansion, pub, rowFront, society, terrace, trio, tips, trioFront, twentyThree, farFront, cottages, shop } from '../../newmarketNorthPlan' // prettier-ignore
import type { PlacePlan } from '../../places'
import { guards, parallel, parked, type Edge, type Yard } from '../../yardPlan'

// The ground between the north footway of Newmarket Road and the fronts from Parsonage Street to the
// building society: paving, front gardens with their walls, hedges and gates, and the way into the
// orchard beside the hostel.
//
// Seen: two undated summer photographs in https://www.rightmove.co.uk/properties/163895519 (for looking
// only): red wall, ivy with white roses, picket gates with a brick pier, clipped privet and tall laurel
// before Nos 19 to 23. https://www.geograph.org.uk/photo/4824040 : wall, gate and rail fence of the orchard.
// Measured: hedges, gaps for the paths and parked cars in the Environment Agency survey of 11 December 2019.
// Estimates: the gardens of Nos 17 and 25 to 37, the gateway of Burleigh House, and the cars.
const road: Vec2[] = [[992, -454.2], [1057, -459.3], [1093.7, -465.1], [1109.4, -467.6], [1121.9, -469.4], [1159, -476], [1199.7, -484.5]] // prettier-ignore
const back = (from: number, to: number) => parallel(road, from, to, -4.3)
const out = (points: Vec2[]) => points.reverse()
const at = (lot: Lot, ...points: Vec2[]) => points.map(([u, v]) => on(lot, u, v))
const wall = (lot: Lot, points: Vec2[], height: number, tint: string): Edge => ({ kind: 'wall', line: at(lot, ...points), height, tint, coping: 'stone:#8e887b' }) // prettier-ignore
const green = (lot: Lot, kind: 'hedge' | 'leaves', points: Vec2[], height: number, depth: number, tint: string): Edge => ({ kind, line: at(lot, ...points), height, depth, tint }) // prettier-ignore
const gate = (lot: Lot, u: number, v: number): Edge => ({ kind: 'palings', line: at(lot, [u, v], [u, v + 0.85]), height: 1.05, tint: '#8a6a4e' }) // prettier-ignore

const grey = 'gault:#8f8169',
  redWall = 'brick:#94513c',
  line = -2.6,
  east = -2.9,
  row = -1.45
/** Garden wall in lengths, left open at the paths. */
const lengths = (lot: Lot, v: number, spans: Vec2[], height: number, tint: string) =>
  spans.map(([a, b]) => wall(lot, [[a, v], [b, v]], height, tint)) // prettier-ignore
/** Paths from the gates to the doors, on each lot. */
const path = (lot: Lot, x: number, from: number, to: number, w = 0.55, finish = 'brick:#8f5a48') => ({ ring: at(lot, [x - w, from], [x + w, from], [x + w, to], [x - w, to]), finish, y: -0.02 }) // prettier-ignore

/** Rail fence of the orchard, from its gate past the hostel, and the wall of the hostel's yard. */
export const fence: Vec2[] = [[1175.6, -495.2], [1172.2, -506], [1168.4, -516.5], [1163.6, -530], [1160.4, -540]] // prettier-ignore
export const gatePosts: Vec2[] = [[1181.35, -487.4], [1185.5, -488.7]] // prettier-ignore
const yardWall: Vec2[] = [[1169.1, -491.9], [1174.6, -493.3], [1175.6, -495.2]] // prettier-ignore

export const yard: Yard = {
  paving: [
    { ring: [...back(12, 41), ...out(at(shop, [0.7, 0.3], [13.5, 0.3]).concat(at(cottages, [16.6, 0.3])))], finish: 'pavement:#c4beb2' }, // prettier-ignore
    { ring: [...back(41, 60), ...out(at(pub, [0, 0.3], [19.2, 0.3]))], finish: 'pavement:#c4beb2' },
    { ring: [...back(60, 65), ...out(at(pub, [19.4, 13], [19.4, 0.3]).concat(at(mansion, [-0.5, -9.4], [-0.5, 3])).slice(1, 3))], finish: 'asphalt:#8f8c86' }, // prettier-ignore
    { ring: [...at(pub, [19.4, 0.2], [18.8, 11]), ...at(mansion, [-0.45, 3], [-0.45, -9.3])], finish: 'asphalt:#8f8c86' }, // prettier-ignore
    { ring: [...back(65, 83.5), ...out(at(mansion, [-0.5, -9.3], [17.6, -9.3]))], finish: 'pavement:#c4beb2' },
    { ring: [...back(83.5, 112), ...out(at(trio, [0, line]).concat(at(twentyThree, [0, east], [10.8, east])))], finish: 'flags:#b9b2a6' }, // prettier-ignore
    { ring: [...back(122.5, 164), ...out(at(terrace, [-10, row], [-0.5, row], [28.6, row]))], finish: 'flags:#b9b2a6' }, // prettier-ignore
    { ring: at(mansion, [-0.3, -9.2], [17.4, -9.2], [17.1, 2.3], [10.2, 2.3], [10.2, 3.6], [-0.3, 3.6]), finish: 'grass:#8b9a5c' }, // prettier-ignore
    { ring: at(trio, [0.1, line], [16.3, line], [16.3, 2.2], [0.1, 2.2]), finish: 'grass:#8b8a5c' },
    { ring: at(twentyThree, [0, east], [10.7, east], [10.7, 1.9], [0, 1.9]), finish: 'grass:#8b8a5c' },
    { ring: at(terrace, [-10.1, row], [-0.9, row], [-0.9, 0.4], [-10.1, 0.4]), finish: 'grass:#8b8a5c' },
    { ring: at(terrace, [-0.9, row], [28.3, row], [28.3, 1.9], [-0.9, 1.9]), finish: 'grass:#8b8a5c' },
    { ring: at(society, [0.3, 0.2], [0.3, -2.4], [10, -3.7], [17.7, -5.3], [17.9, -8.2], [22, -8.6], [22.2, -6.4], [25, -6.8], [27, -5.6], [26.4, 0.2], [26.4, 2.7], [17.6, 2.7], [17.6, 0.2]), finish: 'pavement:#bdb7aa' }, // prettier-ignore
    path(trio, 1.15, line, trioFront - 1.1),
    path(trio, 10.02, line, trioFront - 1.1),
    path(trio, 11.55, line, trioFront - 1.1),
    path(twentyThree, 5.6, east, lastFront - 1),
    path(terrace, -8.95, row, farFront - 1, 0.5),
    ...[0, 8.05, 9.65, 17.8, 19.4, 27.45].map((x) => path(terrace, x, row, rowFront - 1, 0.5)),
    { ring: at(mansion, [8.35, -9.3], [9.75, -9.3], [9.95, 1.6], [8.75, 1.6]), finish: 'aggregate:#b8a88a', y: -0.02 }, // prettier-ignore
  ],
  edges: [
    // Burleigh House: tall wall to the road with a gateway, and its shrubs.
    ...lengths(mansion, -9.25, [[-0.3, 8.1], [10, 17.4]], 1.55, grey), // prettier-ignore
    wall(mansion, [[-0.3, -9.25], [-0.3, houseFront - 0.1]], 1.55, grey), // prettier-ignore
    green(mansion, 'leaves', [[1, -7.6], [7.2, -7.8]], 2.3, 1.6, '#59763c'), // prettier-ignore
    green(mansion, 'leaves', [[10.9, -7.7], [16.4, -7.5]], 2.9, 1.7, '#4f6b38'), // prettier-ignore
    green(mansion, 'leaves', [[1.6, -5.2], [2.8, -4.7]], 2.9, 1.7, '#6b8549'), // prettier-ignore
    // Nos 17 to 21.
    ...lengths(trio, line, [[0, 0.5], [1.8, 9.42]], 0.72, redWall), // prettier-ignore
    ...lengths(trio, line, [[12.15, 16.2]], 0.62, grey), // prettier-ignore
    wall(trio, [[10.79, line - 0.16], [10.79, line + 0.16]], 1.05, 'gault:#bdaa7c'), // prettier-ignore
    wall(trio, [[10.79, line + 0.2], [10.79, trioFront - 0.2]], 0.62, 'gault:#a99a78'), // prettier-ignore
    gate(trio, 9.5, line),
    gate(trio, 12.08, line),
    green(trio, 'leaves', [[2, line + 0.35], [9.05, line + 0.35]], 2, 0.9, '#5f8145'), // prettier-ignore
    green(trio, 'hedge', [[12.35, line + 0.62], [15.5, line + 0.62]], 1.35, 0.95, '#93a04f'), // prettier-ignore
    green(trio, 'leaves', [[15.2, 0.4], [16.2, 0.4]], 3.4, 1.4, '#5e7a48'), // prettier-ignore
    // No 23.
    ...lengths(twentyThree, east, [[0, 4.85], [6.35, 10.75]], 0.62, grey), // prettier-ignore
    wall(twentyThree, [[10.7, east], [10.7, lastFront - 0.1]], 0.62, grey), // prettier-ignore
    green(twentyThree, 'leaves', [[0, east + 0.75], [4.3, east + 0.75]], 2.9, 1.5, '#5d8a3c'), // prettier-ignore
    green(twentyThree, 'leaves', [[6.95, east + 0.7], [10.1, east + 0.7]], 2.6, 1.4, '#65913f'), // prettier-ignore
    // Nos 25 to 37.
    ...lengths(terrace, row, [[-10.2, -9.55], [-8.35, -0.95], [-0.95, -0.6], [0.6, 7.4], [10.3, 17.15], [20.05, 26.85], [28.05, 28.4]], 0.85, grey), // prettier-ignore
    wall(terrace, [[-10.15, row], [-10.15, farFront - 0.1]], 0.85, grey), // prettier-ignore
    wall(terrace, [[28.35, row], [28.35, rowFront - 0.1]], 1.1, grey), // prettier-ignore
    ...[8.85, 18.6].map((x) => wall(terrace, [[x, row], [x, rowFront - 0.2]], 0.7, grey)), // prettier-ignore
    ...[4, 13.7, 23.45].map((x) => green(terrace, 'hedge', [[x, row + 0.4], [x, rowFront - 0.5]], 1.3, 0.55, '#6b8549')), // prettier-ignore
    green(terrace, 'hedge', [[10.7, row + 0.4], [13.3, row + 0.4]], 1.25, 0.6, '#74894a'), // prettier-ignore
    green(terrace, 'leaves', [[24, row + 0.6], [26.3, row + 0.6]], 2.5, 0.95, '#567239'), // prettier-ignore
    green(terrace, 'hedge', [[-8, row + 0.35], [-4.6, row + 0.35]], 1.2, 0.5, '#7b8d4c'), // prettier-ignore
    // Building society: low hedges along the pavement, with a gap before the entrance.
    green(society, 'hedge', [[0.6, -2.5], [5, -3], [10, -3.9], [14, -4.6], [17.6, -5.4]], 1.05, 1.1, '#6c8140'), // prettier-ignore
    green(society, 'hedge', [[22.3, -6.4], [24.9, -6.9], [26.9, -5.7], [27, -2.6]], 1.05, 1.1, '#728643'), // prettier-ignore
    // Shrubs before the hostel, and the wall of its yard.
    { kind: 'leaves', line: [[1167.5, -486.3], [1174, -486.6]], height: 2.7, depth: 1.5, tint: '#56713c' }, // prettier-ignore
    { kind: 'leaves', line: [[1153.2, -484.6], [1153.6, -488.4]], height: 1.9, depth: 1.3, tint: '#69844a' }, // prettier-ignore
    { kind: 'wall', line: yardWall, height: 2.1, tint: 'gault:#8d7a5f', coping: 'stone:#7d7768' },
  ],
  shrubs: [
    [...on(mansion, 6, 2.6), 1, '#7d8d4a'],
    [...on(mansion, 10.05, 0.9), 0.8, '#90a35c'],
    [...on(mansion, 13.4, -0.4), 0.8, '#6f8a45'],
    [...on(mansion, 4.3, gableFront), 1.1, '#5f7d45'],
    [...on(terrace, 15.6, -0.5), 0.8, '#6f8a45'],
    [...on(terrace, 6.7, -0.4), 0.8, '#8c9a55'],
  ],
  bins: [
    [...on(terrace, 1.25, -0.6), 2.95, '#3b3f42'],
    [...on(terrace, 20.7, -0.7), 2.95, '#2f5a3b'],
    [...on(trio, 0.35, 0.3), 2.95, '#3b3f42'],
  ],
  cars: [
    parked(on(trio, 7.6, -5.75), on(trio, 20, -5.75), 4),
    parked(on(trio, 13.9, -5.85), on(trio, 25, -5.85), 1, 0.97),
    parked(on(terrace, 7.2, -4.1), on(terrace, 20, -4.1), 2),
    parked(on(terrace, 13.3, -4.1), on(terrace, 25, -4.1), 5, 1.02),
    parked(on(terrace, 19, -4.05), on(terrace, 30, -4.05), 0, 0.96),
  ],
}
const { walls, solids } = guards(yard)

export default {
  bounds: [1002, -541, 1218, -458],
  walls: [...walls, ...tips(yard.edges), ['orchard-fence', fence, 0.12, 1.1]],
  solids,
} satisfies PlacePlan
