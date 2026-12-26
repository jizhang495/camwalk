import type { Vec2 } from '../../../../geo'
import { bushes, type Fittings, fittingSolids, leafEnds, row, shrubSolids } from '../../graftonFittings'
import type { PlacePlan } from '../../places'
import { guards, parked, type Yard } from '../../yardPlan'

// Wellington Street with its courts: the yard behind the Tea House and Cobble Yard, the car park beside No 10
// and the street up to Newmarket Road.
//
// Seen, on https://www.geograph.org.uk/photo/ : 8142787 and 8142785 (22 July 2025) concrete yard, cars at the wall of
// the Tea House, bollards with a yellow band, cycle stands and the bed of yellow-green shrubs.
// The map gives the street as paving stones. Estimates: finish of the courts behind the houses and all parked cars.
const slabs = 'flags:#cfc6b6',
  concrete = 'asphalt:#cbbba5',
  tarmac = 'asphalt:#b3aca1',
  red = 'herringbone:#d9ae97'
const nose = (z: number, paint: number, scale: number) =>
  parked([1158.6, z] as Vec2, [1154, z - 0.5], paint, scale)

export const yard: Yard = {
  paving: [
    { ring: [[1155.8, -378.7], [1169.6, -375.6], [1181, -376.4], [1204.6, -377.6], [1207.8, -385.4], [1203.6, -392], [1196.2, -390.6], [1193.4, -394.4], [1184, -393.2], [1168.7, -391.6], [1162.9, -391.1], [1154.4, -391.3]], finish: concrete }, // prettier-ignore
    { ring: [[1168.6, -391.6], [1184.2, -393.2], [1182.3, -408.2], [1182, -409.9], [1180.8, -423], [1177.4, -421.6], [1176.6, -418.8], [1166.2, -417.8]], finish: tarmac }, // prettier-ignore
    { ring: [[1144, -398.4], [1161, -400.2], [1161.8, -391], [1162.8, -391.2], [1161.4, -407.6], [1148.2, -406.4]], finish: red }, // prettier-ignore
    { ring: [[1130.2, -389.2], [1144.2, -391.4], [1143.4, -398], [1148, -406.4], [1147.2, -415], [1143.4, -415.4], [1133.2, -414.6], [1132.2, -404]], finish: red }, // prettier-ignore
    // The street from wall to wall
    { ring: [[1193.4, -394.4], [1191.6, -409.3], [1191.7, -410.9], [1190.1, -426], [1185.7, -431.9], [1197.9, -431.4], [1199.6, -464.1], [1202, -464.7], [1200.1, -473.5], [1206, -473], [1211.5, -462.3], [1205.9, -458], [1208.1, -444.1], [1204.2, -431.1], [1205.8, -424.9], [1206.6, -417.6], [1202.2, -408.3], [1204.2, -400.4], [1199.6, -393.6], [1196.4, -391.6]], finish: slabs }, // prettier-ignore
    { ring: [[1177, -421], [1180.6, -425], [1190.1, -426.2], [1185.7, -431.9], [1184, -449.2], [1178.2, -448.2], [1178.2, -442], [1175.2, -437.2]], finish: tarmac }, // prettier-ignore
    // Bed south of No 10
    {
      ring: [
        [1184.6, -392.6],
        [1193, -393.6],
        [1193.4, -391.4],
        [1185, -390.4],
      ],
      finish: 'soil:#5f4f40',
      y: -0.014,
    },
  ],
  edges: [
    {
      kind: 'leaves',
      line: [
        [1185.4, -391.6],
        [1192.4, -392.5],
      ],
      height: 1.1,
      depth: 1.4,
      tint: '#b5b13e',
    },
    { kind: 'wall', line: [[1167.4, -393.4], [1165.8, -412.6]], height: 0.9, tint: 'gault:#a8946c', coping: 'gault:#8a7a5a' }, // prettier-ignore
  ],
  shrubs: bushes([1178.6, -438.4], [1183.4, -446.6], 5, 0.85),
  cars: [
    nose(-381.4, 0, 1),
    nose(-384, 2, 1.04),
    nose(-389.2, 4, 0.98),
    parked([1179.4, -396], [1184, -396.5], 1, 1),
    parked([1179, -398.8], [1184, -399.3], 3, 1.05),
    parked([1178.4, -404.4], [1184, -405], 6, 0.96),
    parked([1177.8, -413.4], [1182, -413.9], 2, 1),
    parked([1183, -429], [1187, -426], 5, 1),
  ],
}
export const fittings: Fittings = {
  lamps: [[1202.4, -394.6], [1181.4, -390.2, 4.4], [1192, -428.4, 4.4], [1204.6, -440.2, 4.4]], // prettier-ignore
  posts: row([1182.4, -378.2], [1200, -379.3], 7),
  stands: [[[1186, -380.8], [1194, -381.3], 8, [1, 0, 2, 1, 1]]],
  skips: [
    [1156.6, -393.6 + 1.2, 0, '#3d5a45'],
    [1182.4, -434.4, 1.4, '#4b5054'],
  ],
}
const { walls: lines, solids: things } = guards(yard)
const solids = [...things, ...shrubSolids(yard)]
const walls = [...lines, ...leafEnds(yard)]

export default {
  bounds: [1130, -475, 1213, -374],
  walls,
  solids: [...solids, ...fittingSolids(fittings)],
} satisfies PlacePlan
