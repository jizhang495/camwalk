import type { Vec2 } from '../../../../geo'
import { ruler } from '../../laidStreet'
import type { PlacePlan } from '../../places'
import { plot, post } from '../../yardPlan'

// Milton Road from the Woodhead Drive approach. Measure along
// w53019935 from the crossing by Kendal Way, towards King's Hedges.
const axis: Vec2[] = [
  [1606.2, -2325.3],
  [1670.1, -2381.9],
  [1725.1, -2431.8],
  [1778.5, -2481.3],
  [1870, -2567.7],
]
const road = ruler(axis)
export const start = -ruler(axis.slice(0, 3)).long
export const end = road.long + start
export const stations = axis.map((_, i) => (i ? start + ruler(axis.slice(0, i + 1)).long : start))
export const at = (s: number, r: number) => road.at(s - start, r)
export const yaw = (s: number) => road.yaw(s - start)

// n533791025 lies just inside the nominal 8 m carriageway. Shift its
// flag onto the platform and keep the boarding space clear of the
// crossing at n12279692809. The other ramp is at n12279692814.
export const stops = [
  { flag: 38.802, off: -4.238, seat: 41.846, centre: -4.474, crossing: 36.106, cycle: -6.254, d: 0.846 },
  { flag: 38.672, off: 6.347, seat: 35.817, centre: 6.418, crossing: 42.763, cycle: 8.627, d: 0.99 },
].map(({ flag, off, seat, centre, crossing, cycle, d }) => ({
  flag,
  off,
  crossing,
  cycle,
  d,
  point: at(flag, off),
  location: at(seat, centre),
  angle: yaw(seat) + (off > 0 ? Math.PI : 0),
}))
export const shelterWidth = 3.18
export const heads = [
  [-1.866, -4.622],
  [1.921, 5.614],
]
export const lamps = [
  [61.072, -4.654],
  [97.984, -4.729],
  [128.33, -4.592],
  [173.332, -4.926],
  [14.711, 5.826],
  [85.647, 6.038],
  [122.82, 6.141],
]
export const frontage = [
  [at(25.928, -11.068), at(27.128, -11.096)],
  [at(33.758, -11.105), at(39.005, -11.074)],
]
export const topiary = [at(37.156, -13.323), at(37.219, -17.914)]
export const screen = [at(126.631, -13.296), at(132.713, -13.187)]
export const cars = [
  { centre: at(28.989, -14.657), yaw: yaw(29) + Math.PI - 0.126, paint: 0, height: 0.985, scale: 0.941 },
  { centre: at(32.094, -14.662), yaw: yaw(32) + Math.PI + 0.074, paint: 2, height: 0.939, scale: 0.864 },
]
export const pines = [at(133.821, -15.062), at(135.597, -15.73)]
const walls: NonNullable<PlacePlan['walls']> = [
  ['low', frontage[0], 0.236, 0.71],
  ['return', frontage[1], 0.246, 0.792],
  ['privet', topiary, 1.093, 2.357],
  ['panels', screen, 0.122, 1.796],
]
const solids: NonNullable<PlacePlan['solids']> = []
for (const [i, s] of stops.entries()) {
  const [a, b, c, d] = plot(s.location, s.angle, shelterWidth - 0.08, s.d - 0.1)
  walls.push(['shelter-' + i, [d, a, b, c], 0.074, 2.386])
  const [seat] = plot(s.location, s.angle, 0.5, s.d - 0.56)
  solids.push(['bench-' + i, plot(seat, s.angle, 2.2, 0.286), 0.575], ['flag-' + i, post(s.point, 0.124), 2.94])
}
for (const [i, [s, r]] of heads.entries()) solids.push(['head-' + i, post(at(s, r), 0.123), 3.945])
for (const [i, [s, r]] of lamps.entries()) solids.push(['lamp-' + i, post(at(s, r), 0.161), 7.8])
for (const [i, car] of cars.entries())
  solids.push(['car-' + i, plot(car.centre, car.yaw, 1.816, 4.476 * car.scale), 1.547])
for (const [i, p] of pines.entries()) solids.push(['evergreen-' + i, post(p, 0.592), 3.432])
export default {
  bounds: [1602, -2572, 1874, -2321],
  ways: ['w53019935', 'w1030470686', 'w222385636', 'w1327354580', 'w1327354581', 'w221408415'],
  unraised: ['w53019935'],
  mouths: { w4008210: 7.337, w4047586: 7.011, w4008218: 7.908 },
  walls,
  solids,
  trees: [
    [...at(45.734, -14.726), 5.347, 2.877],
    [...at(97.821, -12.566), 4.579, 2.117],
  ],
} satisfies PlacePlan
