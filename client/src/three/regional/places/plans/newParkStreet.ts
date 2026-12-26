import type { Vec2 } from '../../../../geo'
import { behind, boxAt, facing, parkedRow, solids, type Thing } from '../../laidStreet'
import type { PlacePlan } from '../../places'
import { backs, corners, kerbs, park } from '../../richmondStreets'
import { cabinets, johnsId } from '../../parkParadePlan'
import { region } from '../../../../geo/region'
import { frameOf } from '../../solidSpans'
import { yawOf } from '../../../roadPlan'

// New Park Street from the turret to Park Street. Kerbs and pavements stand in richmondStreets.ts.
// Things on them were read from
//   https://www.geograph.org.uk/photo/748146 (22 March 2008), cars, lamp and bins at the brick yard
//   https://www.geograph.org.uk/photo/6297016 (15 October 2019), green and dark bins
//   https://www.geograph.org.uk/photo/6251498 (30 August 2019), bicycles, sign and posts at the corners
//   https://www.geograph.org.uk/photo/6297012 (15 October 2019), bicycles and lamp at the pavilion
//   https://www.geograph.org.uk/photo/6990598 (14 October 2021), warning sign before the school
// Which space is taken by which car is invented, and so is every place within about a metre.
const { parkNorth: north, parkSouth: south } = kerbs
export const cars = parkedRow(park, north, [
  [34.6, 3],
  [47.2, 1],
  [52.6, 5],
])
const wall = (s: number, out: number): Vec2 => behind(park, backs.parkSouth, s, -out)
/** Wheeled bins of the houses on Portugal Street, against the wall of their yard. */
export const bins: Thing[] = [0, 1, 2, 3, 4, 5, 6, 7].map((i) => ({
  at: wall(56 - i * 0.68, 0.45),
  yaw: facing(park, south, 54) + 0.03 * ((i % 3) - 1),
  kind: i < 3 ? 2 : 0,
}))
// Against the end wall of 22 St John's Road, beside the two green cabinets.
const ring = region.buildings.find((b) => b.id === johnsId)!.points,
  [a, b] = [ring[23], ring[0]],
  gable = frameOf(a, b),
  half = Math.hypot(b[0] - a[0], b[1] - a[1]) / 2,
  along = yawOf(a, b)
const flank = (s: number, kind: number): Thing => {
  // Low brick flank of the pavilion, seen from the hotel door to the corner.
  const [p, q]: Vec2[] = [
      [41.4, -697.9],
      [46.6, -708.3],
    ],
    at = frameOf(p, q)
  return { at: at(s, 0.36), yaw: yawOf(p, q) + 0.04 * ((kind % 3) - 1), kind }
}
export const bikes: Thing[] = [
  { at: gable(cabinets[1] + 1.7 - half, 0.4), yaw: along, kind: 3 },
  { at: gable(cabinets[1] + 3.6 - half, 0.42), yaw: along + 0.03, kind: 5 },
  flank(0.2, 1),
  flank(2.05, 4),
  flank(3.9, 6),
]
export const lamps = [
  { at: wall(49.9, 1.5), yaw: facing(park, south, 49.9) },
  { at: [47.35, -709.4] as Vec2, yaw: yawOf([41.4, -697.9], [46.6, -708.3]) },
]
export const posts: Vec2[] = [corners.turret[4]].map(([x, z]) => [x - 0.18, z - 0.42])
export const sign = { at: gable(1.6 - half, 0.18), yaw: along }
/** Triangle with two children over a plate, for drivers towards Lower Park Street. */
export const warning = {
  at: behind(park, south, 80, 0.4),
  yaw: park.yaw(80) - Math.PI / 2,
}

export default {
  bounds: [43, -722, 148, -635],
  ways: ['w3992986'],
  unraised: ['w3992986'],
  solids: [
    ...solids.cars(cars),
    ...solids.bikes(bikes),
    ...solids.bins(bins),
    ...solids.posts('post', posts, 0.2, 1.05),
    ...solids.posts(
      'lamp',
      lamps.map(({ at }) => at),
      0.2,
      5
    ),
    ['sign', boxAt(sign.at, sign.yaw, 0.12, 0.12), 2.6],
    ['warning', boxAt(warning.at, 0, 0.14, 0.14), 2.6],
  ],
} satisfies PlacePlan
