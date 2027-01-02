import type { Vec2 } from '../../../../geo'
import { shelterSize } from '../../coleridgeRoadPlan'
import { ruler, solids, type Ruler } from '../../laidStreet'
import type { PlacePlan } from '../../places'
import { plot, type Quad } from '../../yardPlan'

// Distances from the ends of the roundabout arms, looking outwards.
// The two Milton Road approaches share the same changes of direction
// as the centre lines, with separate offsets for the tracks and verges.
export const city = ruler([
  [962.7, -1667.2],
  [935.6, -1646.5],
  [884.8, -1606.8],
  [826.2, -1560.1],
  [787.7, -1529.9],
])
export const union = ruler([
  [1023, -1713.7],
  [1049.8, -1735.7],
  [1068.5, -1752],
  [1076.1, -1759.4],
  [1089.2, -1776],
  [1108.7, -1808.6],
  [1118.7, -1828],
  [1141.3, -1869.1],
  [1145, -1875.1],
])

// The December 2026 map places the passenger crossings beside each
// waiting area. Allow for the widths of the shelter and the track when
// locating the canopy, keeping the northern Union Lane stop in miltonUnion.
function stop(road: Ruler, s: number, r: number, cross: number) {
  const sign = Math.sign(r)
  const yaw = road.yaw(s) + (sign > 0 ? Math.PI : 0)
  return { road, s, r, cross, yaw, at: road.at(s, r), flag: road.at(s - sign * 3.12, r - sign * 0.96) }
}
export const stops = [
  stop(city, 129.66, 5.72, 133.39), // n533790898
  stop(city, 173.7, -6.21, 170.33), // n533790889
  stop(union, 51.04, 6.71, 54.63), // n533790935
]
export const aschamBin = city.at(126.69, 6.17)
export const lamps: Vec2[] = [
  city.at(64.71, 7.04),
  city.at(95.2, -9.72), // Just inside the existing garden bed line.
  [947.84, -1641.16],
  [1035.17, -1732.75],
  [1133.06, -1830.09],
  union.at(57.22, -7.65), // Clear the bicycle stands and the bench.
  union.at(115, -9.46),
  union.at(90.4, -8.62),
]
export const crossings = [
  { road: city, s: 200.92, left: -4.14, right: 4.22 },
  { road: union, s: 197.68, left: -4.83, right: 5.23 },
]
export const signals = crossings.flatMap(({ road, s, left, right }) => [
  road.at(s - 2.68, left),
  road.at(s + 2.68, right),
])
const streets = ['w43341810', 'w1327297866', 'w1327071848', 'w768799137', 'w1030384245']
const tracks = [
  'w1113776310',
  'w1327291380',
  'w1327128300',
  'w1327260929',
  'w1328155619',
  'w1328155620',
  'w1327128301',
  'w45196398',
  'w1030470692',
]
export default {
  bounds: [779, -1880, 1153, -1524],
  ways: [...streets, ...tracks],
  unraised: streets,
  mouths: { w4075970: 2.38, w4072524: 2.38, w4008090: 2.27 },
  solids: [
    ['bin', plot(aschamBin, stops[0].yaw, 0.56, 0.56), 1.23],
    ...solids.posts('signal', signals, 0.145, 3.95),
    ...solids.posts('lamp', lamps, 0.16, 9.54),
    ...solids.posts(
      'flag',
      stops.map((s) => s.flag),
      0.13,
      2.94
    ),
    ...stops.map(({ at, yaw }, i): [string, Quad, number] => [
      'glass-' + i,
      plot(at, yaw, shelterSize.wide, shelterSize.deep),
      shelterSize.high,
    ]),
  ],
} satisfies PlacePlan
