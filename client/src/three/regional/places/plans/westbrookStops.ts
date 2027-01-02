import type { Vec2 } from '../../../../geo'
import { boxAt, ruler, solids, type Corners, type ParkedCar } from '../../laidStreet'
import type { PlacePlan } from '../../places'

// Distances along Milton Road from the Gilbert Road lights, positive to
// the west. Stop locations and the marked crossings use the December 2026
// survey. Keep the outside edges of the islands clear of both cycle tracks.
export const milton = ruler([
  [603.5, -1392.2],
  [595.9, -1380.8],
  [592.4, -1372.9],
  [579.2, -1336.8],
  [572.6, -1318.8],
  [563.6, -1291.7],
  [558, -1274.9],
  [540.9, -1229.5],
])
export const drive = ruler([
  [558, -1274.9],
  [497.3, -1297.7],
])
const { at, yaw } = milton
function stop(s: number, r: number, cross: number) {
  return { s, r, cross, at: at(s, r), yaw: yaw(s) + (r > 0 ? Math.PI : 0) }
}
export const stops = [
  stop(65.73, 4.15, 70.94), // n533791428, n12277122899
  stop(128.44, -5.28, 121.71), // n533791432, n12277564373
]
// The paired reflective strips in the GCP photographs stand on the
// platform side of the cycle crossing. There is no barrier across it.
export const posts: Vec2[] = [at(69.55, 4.57), at(72.28, 4.57), at(120.24, -6.22), at(123.19, -6.22)]
export const lamps: Vec2[] = [at(126.56, -9.27), at(159.52, -9.88)]
export const signals = [
  { at: at(18.74, 3.97), yaw: yaw(18.74) + Math.PI / 2 },
  { at: at(105.98, -4.45), yaw: yaw(106) - Math.PI / 2 },
  { at: at(111.02, 4.32), yaw: yaw(111) + Math.PI / 2 },
]
// n11933981017 has seven stands for fourteen bikes. Clear the footway
// and the bypass even when a bicycle is parked on each side of a hoop.
export const racks = [11, 0, 7, 9, 3, 1, 0].map((bike, i) => {
  const s = 133.49 + i * 1.08
  return { at: at(s, -5.23), yaw: yaw(s), bike }
})
export const cars: ParkedCar[] = [
  { at: at(146.4, -5.17), yaw: yaw(146), body: 'hatch', paint: 3 },
  { at: at(151.88, -5.21), yaw: yaw(152), body: 'saloon', paint: 6 },
  { at: at(159.47, -5.35), yaw: yaw(159) + Math.PI, body: 'estate', paint: 1 },
  { at: at(165.34, -5.39), yaw: yaw(165) + Math.PI, body: 'hatch', paint: 5 },
]
// A table by the café window with the two chairs parallel to the wall.
export const table = { at: at(184.91, -10.48), yaw: yaw(185) }
const streets = ['w1030384246', 'w1327071838', 'w37632868']
export default {
  bounds: [492, -1399, 615, -1201],
  ways: [...streets, 'w126946665', 'w1327071832', 'w1327071837', 'w126946587'],
  unraised: streets,
  solids: [
    ['table', boxAt(table.at, table.yaw, 1.78, 0.73), 0.89],
    ...solids.posts('post', posts, 0.16, 1.06),
    ...solids.posts('lamp', lamps, 0.16, 9.43),
    ...solids.posts(
      'signal',
      signals.map((t) => t.at),
      0.15,
      3.98
    ),
    ...stops.map(({ at, yaw }, i): [string, Corners, number] => [
      'shelter-' + i,
      boxAt(at, yaw, 3.94, 0.88),
      2.52,
    ]),
    ...racks.map(({ at, yaw, bike }, i): [string, Corners, number] => [
      'rack-' + i,
      boxAt(at, yaw, bike ? 0.52 : 0.09, bike ? 1.84 : 0.82),
      bike ? 1.04 : 0.82,
    ]),
    ...solids.cars(cars),
  ],
} satisfies PlacePlan
