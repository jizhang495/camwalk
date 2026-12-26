import type { Vec2 } from '../../../../geo'
import { behind, facing, parkedRow, solids, type Thing } from '../../laidStreet'
import type { PlacePlan } from '../../places'
import { backs, johns, kerbs } from '../../richmondStreets'

// St John's Road. Kerbs and pavements stand in richmondStreets.ts. Things on them were read from
//   https://www.geograph.org.uk/photo/8206954 (2025) and /photo/4620849 (19 August 2015), cars
//   https://www.geograph.org.uk/photo/748129 (22 March 2008), bins beside the passage
//   https://www.geograph.org.uk/photo/5333134 (17 March 2017), lamp at the pale yard wall
//   https://www.geograph.org.uk/photo/5916870 (18 September 2018), lamp on the turret house
// Which space is taken by which car is invented, and so is every place within about a metre.
const { johnsWest: west, johnsEast: east } = kerbs
export const cars = parkedRow(johns, east, [
  [32.4, 2],
  [37.8, 5],
  [43.2, 1],
  [49, 3],
  [54.6, 6],
  [60.2, 0],
  [65.6, 4],
])
/** The east pavement, between the cars and the walls. */
export const pavement = [29, 69].map((s) => behind(johns, east, s, 0.62))
const wall = (s: number, out: number): Vec2 => behind(johns, backs.johnsWest, s, -out)
export const bins: Thing[] = [
  [76.1, 0],
  [70.1, 0],
  [45.4, 1],
].map(([s, kind]) => ({ at: wall(s, 0.42), yaw: facing(johns, west, s), kind }))
export const column = { at: wall(17.6, 0.22), yaw: facing(johns, west, 17.6) }
/** On the front of No. 1, between its first-floor windows. */
export const bracket = { at: wall(86.4, 0.06), yaw: facing(johns, west, 86.4), high: 4.35 }

export default {
  bounds: [55, -789, 119, -717],
  ways: ['w143760228'],
  unraised: ['w143760228'],
  solids: [...solids.cars(cars), ...solids.bins(bins), ...solids.posts('lamp', [column.at], 0.2, 5)],
} satisfies PlacePlan
