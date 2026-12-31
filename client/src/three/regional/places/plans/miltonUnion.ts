import type { Vec2 } from '../../../../geo'
import { plot } from '../../yardPlan'
import { shelterSize } from '../../coleridgeRoadPlan'
import type { PlacePlan } from '../../places'

// Bus stop n533790949, moved 0.65 m along the rebuilt kerb to leave
// the full cycle track at the bend. The shelter opens to the road.
export const stop: Vec2 = [1081.136, -1773.531]
export const stopYaw = 0.912
const bend = 1.061
export const seat: Vec2 = [1093.789, -1803.113]
export const bin: Vec2 = [1060.68, -1758.05]
export const telephone: Vec2 = [1092.33, -1800.21]
// n21449652 on Arbury Road, moved 1.34 m towards the shops to clear the mapped footway.
export const post: Vec2 = [1117.625, -1902.301]
export const tableYaw = Math.atan2(10.1, 5.9)
export const tables: Vec2[] = [
  [1088.644, -1810.843],
  [1091.258, -1815.183],
]

// Stand locations in the December 2026 map, grouped by shop forecourt.
// n12023351330–36 follow the rebuilt cycleway. The numbers of hoops and
// their angles are estimates. Leave space around n8490451944 (seat) and
// n310400191 (public telephone) and both service entrances.
export const hoops: [Vec2, number, number, boolean][] = [
  [[1050.98, -1747.8], 0.71, 3, false],
  [[1062.64, -1757.56], 0.71, 2, true],
  [[1082.92, -1783.84], 0.916, 2, false], // n8490451942
  [[1086.029, -1786.704], bend, 3, true],
  [[1091.73, -1799.1], bend, 1, false],
  [[1094.98, -1803.82], bend, 1, false],
  [[1087.97, -1806.89], bend, 1, false], // n1999452143
  [[1101.537, -1815.309], bend, 2, true],
  [[1105.85, -1813.507], bend, 2, false],
  [[1126.18, -1866.92], 0.638, 2, true], // n8958013032
]
type Solid = NonNullable<PlacePlan['solids']>[number]
export const seatYaw = bend + Math.PI
export const spacing = 0.934
export default {
  bounds: [1040, -1916, 1137, -1741],
  solids: [
    ['shelter', plot(stop, stopYaw, shelterSize.wide, shelterSize.deep), shelterSize.high],
    ['seat', plot(seat, seatYaw, 1.769, 0.554), 0.897],
    ['bin', plot(bin, 0.71, 0.56, 0.56), 1.393],
    ['phone', plot(telephone, seatYaw, 0.866, 0.856), 2.311],
    ['post', plot(post, 0, 0.494, 0.494), 1.418],
    ...tables.map((p, i): Solid => ['table-' + i, plot(p, tableYaw, 2.323, 0.696), 1.079]),
    ...hoops.map(
      ([p, a, n, bike], i): Solid => [
        'hoops-' + i,
        plot(p, a, (n - 1) * spacing + (bike ? 0.429 : 0.068), bike ? 1.746 : 0.787),
        bike ? 1.064 : 0.799,
      ]
    ),
  ],
} satisfies PlacePlan
