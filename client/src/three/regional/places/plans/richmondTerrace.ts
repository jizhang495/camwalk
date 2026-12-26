import type { Vec2 } from '../../../../geo'
import { behind, boxAt, facing, parkedRow, solids, type Thing } from '../../laidStreet'
import type { PlacePlan } from '../../places'
import { backs, kerbs, lane, terrace } from '../../richmondStreets'

// Richmond Terrace and the lane behind the turret of 1 St John's Road. Kerbs and pavements stand
// in richmondStreets.ts. Things on them were read from
//   https://www.geograph.org.uk/photo/767915 (14 April 2008), cars, lamp and bin at the north end
//   https://www.geograph.org.uk/photo/7731067 (20 March 2024), cars, bicycle and blue bins
//   https://www.geograph.org.uk/photo/4620778 (19 August 2015), bicycle, sign and post at the turret
// Which space is taken by which car is invented, and so is every place within about a metre.
const { terraceEast: east, terraceWest: west, laneNorth: north } = kerbs
export const cars = parkedRow(terrace, west, [
  [35, 4],
  [40.6, 1],
  [46.4, 3],
  [51.9, 0],
  [67.2, 5],
  [72.6, 2],
  [77.4, 6],
])
const wall = (s: number, out: number): Vec2 => behind(terrace, backs.terraceEast, s, -out)
const leaning = (s: number, kind: number): Thing => ({ at: wall(s, 0.36), yaw: facing(terrace, east, s), kind })
export const bikes: Thing[] = [
  leaning(74.2, 4),
  { at: behind(lane, backs.laneNorth, 8.1, -0.34), yaw: facing(lane, north, 8.1), kind: 6 },
  // At the end of the alley beside the warehouse.
  { at: behind(terrace, west, 82.4, 0.92), yaw: facing(terrace, west, 82.4) + 0.05, kind: 2 },
]
export const bins: Thing[] = [84.9, 85.7].map((s) => ({
  at: wall(s, 0.45),
  yaw: facing(terrace, east, s),
  kind: 1,
}))
export const lamps = [
  { at: wall(83.4, 0.25), yaw: facing(terrace, east, 83.4) },
  { at: behind(terrace, west, 24, 0.74), yaw: facing(terrace, west, 24) },
]
/** Black posts with a red band: at the turret, and beside the door of 1 Richmond Terrace. */
export const posts: Vec2[] = [behind(terrace, east, 4.9, 0.34)]
export const sign = { at: behind(lane, backs.laneNorth, 7, -0.12), yaw: facing(lane, north, 7) }

/** Pinkish wall round the yard north of 14 Richmond Terrace, and the hedge beside the alley. */
export const yardWall: Vec2[] = [
  [72.85, -793.75],
  ...(
    [
      [82.6, 3.2],
      [92, 3.8],
      [96.4, 4.1],
    ] as const
  ).map(([s, out]) => terrace.at(s, out)),
  [79.75, -811],
]
export const yardWallHeight = 1.65
/** Tar from the pavement to the flank of 28 Park Parade, which the map sets too far back. */
export const flank: Vec2[] = [
  terrace.at(96.4, 3.9),
  [79.75, -811],
  [86.4, -816.1],
  [87.9, -816],
  [85.3, -819.4],
  [84.2, -819],
  [82.9, -818],
  terrace.at(105, 4.5),
]
export const alleyHedge: Vec2[] = [
  [23.1, -728.35],
  [25.75, -729.95],
]

export default {
  bounds: [20, -833, 91, -711],
  ways: ['w362280437', 'w51558675', 'w1502443935'],
  unraised: ['w362280437', 'w51558675', 'w1502443935'],
  // A small tree leans over the wall in 2008. Its kind is not known.
  trees: [[73.7, -800.6, 5.6, 3.8]],
  walls: [
    ['yard', yardWall, 0.23, yardWallHeight],
    ['alley-hedge', alleyHedge, 0.5, 0.85],
  ],
  solids: [
    ...solids.cars(cars),
    ...solids.bikes(bikes),
    ...solids.bins(bins),
    ...solids.posts('post', posts, 0.2, 1.05),
    ...solids.posts('lamp', [...lamps.map(({ at }) => at)], 0.2, 5),
    ['sign', boxAt(sign.at, sign.yaw, 0.12, 0.12), 2.6],
  ],
} satisfies PlacePlan
