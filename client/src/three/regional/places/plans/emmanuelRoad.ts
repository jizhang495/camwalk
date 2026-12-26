import type { Vec2 } from '../../../../geo'
import { behind, boxAt, edge, facing, offsetAt, solids, type Thing } from '../../laidStreet'
import { backs, emmanuel, kerbs } from '../../parkerStreets'
import { forecourt } from '../../unitarianPlan'
import type { PlacePlan } from '../../places'

// Emmanuel Road from New Square to Drummer Street, with the edge of Christ's
// Pieces. The kerbs are in parkerStreets.ts. Seen in:
//   https://www.geograph.org.uk/photo/4973755 (20 February 2016), both kerbs from 8
//   https://www.geograph.org.uk/photo/7648703 (22 October 2023), island and beacons
//   https://www.geograph.org.uk/photo/7176442 (26 June 2021), the same with the bus gate sign
//   https://www.geograph.org.uk/photo/6556771 (2 August 2020), lamp and vent pipe opposite Orchard Street
//   https://www.geograph.org.uk/photo/6671310 (24 September 2019), timber fence and bus gate
//   https://www.geograph.org.uk/photo/711175 (22 February 2008), iron fence and limes
// The heights and places of the trees come from the 2022 survey. It was flown in
// winter, so that every other lime is filled in between two that it shows.
const { emmanuelEast: east, emmanuelWest: west } = kerbs

/** Middle of the refuge before Drummer Street, its zebra and its length along the road. */
export const island = { s: 190, right: -0.6, wide: 1.9, long: 6.4, cut: 189.3, deep: 2.5 }
export const onIsland = (s: number, right = 0) => emmanuel.at(s, island.right + right)
export const zebraEnds: [Vec2, Vec2][] = [
  [emmanuel.at(island.cut, offsetAt(east, island.cut) + 0.25), onIsland(island.cut, -island.wide / 2 - 0.1)],
  [onIsland(island.cut, island.wide / 2 + 0.1), emmanuel.at(island.cut, offsetAt(west, island.cut) - 0.25)],
]
export const beacons: Vec2[] = [
  behind(emmanuel, east, island.cut + 1.7, 0.42),
  behind(emmanuel, west, island.cut + 1.7, 0.42),
  onIsland(island.cut - 1.75, 0.35),
]
/** Tall black lamp on the refuge, two posts of the bus gate sign and two yellow bollards. */
export const islandLamp = onIsland(191.8, 0.1),
  gateSign = onIsland(192.6),
  keepLeft = [onIsland(187.1), onIsland(193)]
export const roundabout: Vec2 = [549.4, -90.2]

export const lamps: { at: Vec2; yaw: number }[] = [
  [42.5, west] as const,
  [106, west] as const,
  [168, west] as const,
  [75.2, east] as const,
].map(([s, line]) => ({ at: behind(emmanuel, line, s, 0.42), yaw: facing(emmanuel, line, s) }))
/** Just behind the fence: https://www.geograph.org.uk/photo/6447796 (April 2020). */
export const vent = emmanuel.at(39.6, offsetAt(backs.park, 39.6) + 0.34)

/** Fence of the park: sawn timber in the north, iron bars from Earl Street on. */
export const timberFence = edge(emmanuel, backs.park, 6, 97),
  ironLine = edge(emmanuel, backs.park, 97, 195.6)

// Two of the three bicycles at the downpipe of 10: https://www.geograph.org.uk/photo/4973755.
const wall = (s: number, out: number): Vec2 => emmanuel.at(s, -5.95 - (s - 99.3) * 0.0093 + out)
export const bikes: Thing[] = [
  { at: wall(121.2, 0.34), yaw: emmanuel.yaw(121) + 0.06, kind: 4 },
  { at: wall(123.2, 0.34), yaw: emmanuel.yaw(121) + Math.PI - 0.05, kind: 2 },
]
/** Red car beside the notice board of the church: https://www.geograph.org.uk/photo/7818047 (16 July 2023). */
export const car = { at: forecourt(-1.35, -3.75), yaw: facing(emmanuel, east, 163) - Math.PI / 2, paint: 0 }

const row: [s: number, right: number, height: number, crown: number][] = [
  [12, 7.3, 12, 8],
  [21, 8, 8, 6],
  [29, 8.4, 9, 6.5],
  [44, 8.7, 14, 9],
  [54, 9, 13, 9],
  [64, 9.1, 12, 8.5],
  [76, 8.8, 13, 9],
  [84, 8.6, 19, 11],
  [92, 8.4, 13, 9],
  [100, 8.5, 19, 11],
  [108, 8.3, 14, 9],
  [116, 8.2, 15, 9.5],
  [123, 8.1, 15, 10],
  [130, 7.9, 15, 10],
  [138, 7.9, 17, 10],
  [148, 7.7, 19, 11],
  [157, 8.4, 22, 12],
  [166, 9.3, 20, 12],
  [174, 10, 16, 10],
  [181, 10.7, 15, 9],
]

export default {
  bounds: [537, -272, 650, -71],
  ways: ['w3986762', 'w1039414787'],
  unraised: ['w3986762', 'w1039414787'],
  trees: [
    ...row.map(([s, right, height, crown]): [number, number, number, number, string] => {
      const [x, z] = emmanuel.at(s, right)
      return [+x.toFixed(1), +z.toFixed(1), height, crown, 'Tilia']
    }),
    // Further into the park, each at a top of the same survey.
    [613, -240, 15, 9],
    [570, -233.6, 14, 8],
    [570, -222, 15, 9],
    [562, -220, 13, 7],
    [555, -218, 13, 7],
    [602, -216, 9, 7.5],
    [544, -114, 14, 8],
    [529, -112, 12, 7],
    [534, -108.6, 8, 7],
    [547, -265, 19, 9],
    [544, -258, 15, 8],
    [532, -243, 18, 9],
    [529, -236, 22, 11],
    [531, -227, 9, 6],
  ],
  walls: [
    ['timber-fence', timberFence, 0.14, 0.85],
    ['iron-fence', ironLine, 0.08, 1.2],
  ],
  solids: [
    ...solids.posts('beacon', beacons, 0.14, 3),
    ...solids.posts('lamp', [...lamps.map(({ at }) => at), islandLamp], 0.18, 7),
    ...solids.posts('vent', [vent], 0.28, 7),
    ...solids.posts('keep-left', keepLeft, 0.34, 1.1),
    ['gate-sign', boxAt(gateSign, emmanuel.yaw(192) + Math.PI / 2, 0.95, 0.12), 3],
    ...solids.bikes(bikes),
    ...solids.cars([car]),
  ],
} satisfies PlacePlan
