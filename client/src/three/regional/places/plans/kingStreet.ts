import type { Vec2 } from '../../../../geo'
import { king, kerbs, manor } from '../../kingStreetGround'
import { behind, boxAt, facing, parkedRow, solids, type Thing } from '../../laidStreet'
import type { PlacePlan } from '../../places'

// King Street and the south end of Manor Street: kerbs and pavements are in
// kingStreetGround.ts. This file places what stands on them. Seen in:
//   https://www.geograph.org.uk/photo/7284261 (29 August 2022), bollards before Manor Place
//   https://www.geograph.org.uk/photo/8246645, bollards, the cycle stands at 64 to 66 and a tall column
//   https://www.geograph.org.uk/photo/7807531, cycle stands and bollards at Cromwell Court
//   https://www.geograph.org.uk/photo/3957391, the second cycle stands and the tree of No. 89
//   https://www.geograph.org.uk/photo/3821155 and 5970189, cars on the south side
//   https://www.geograph.org.uk/photo/7906498, cars, column and ticket machine at Epworth Court
//   https://www.geograph.org.uk/photo/5032440 (17 July 2016), signs and bollards at Manor Street
// Distances along the street are read from the shop fronts, within about 1.5 m.
const { north, south, manorWest } = kerbs
const run = (from: number, to: number, gap: number) =>
  Array.from({ length: Math.round((to - from) / gap) + 1 }, (_, i) => from + i * gap)

/** Round black iron posts just behind the kerb. */
export const bollards: Vec2[] = [
  ...[18.6, 21.6, ...run(46, 91, 5), ...run(101, 113, 3.5)].map((s) => behind(king, north, s, 0.35)),
  ...[6.6, 8.6, 10.6].map((s) => behind(manor, manorWest, s, 0.6)),
]
export const lamps = [
  ...[27.6, 63.5, 93.4, 116].map((s) => ({ at: behind(king, north, s, 0.45), yaw: facing(king, north, s) })),
  ...[137, 168, 199.4].map((s) => ({ at: behind(king, south, s, 0.45), yaw: facing(king, south, s) })),
]
/** Two kerbed islands on the road with hoops and a banded post at each end. */
export const islands = [
  { from: 50, to: 56.4 },
  { from: 96, to: 102.4 },
].map(({ from, to }) => {
  const middle = (from + to) / 2,
    yaw = king.yaw(middle)
  const at = (s: number, out: number) => behind(king, south, s, -out)
  return {
    yaw,
    ring: [at(from, 0.28), at(from, 1.95), at(to, 1.95), at(to, 0.28)] as Vec2[],
    posts: [at(from + 0.35, 1.7), at(to - 0.35, 1.7)],
    hoops: [1.35, 2.5, 3.65, 4.8].map((d) => at(from + d, 1.1)),
  }
})
export const cars = [
  ...parkedRow(king, south, [
    [77.6, 1],
    [83.3, 4],
    [89, 0],
    [107.8, 2],
    [119.4, 5],
    // Room for the pillar box and the view of the almshouses.
    [136.8, 6],
    [142.4, 1],
    [154.4, 4],
    [172, 0],
    [177.8, 3],
    [183.4, 5],
    [194.8, 2, true],
    [206.4, 6],
  ]),
]
export const bikes: Thing[] = [
  [88.6, 5.5, 3],
  [93.4, 5.7, 6],
].map(([s, right, kind]) => ({ at: king.at(s, -right), yaw: king.yaw(s), kind }))
/** Ticket machine of the bays and its sign, before the railing of Epworth Court. */
export const meter = { at: king.at(197.4, 4.85), yaw: facing(king, south, 197) }
export const plates = [188.6, 211.2].map((s) => ({
  at: king.at(s, 4.95),
  yaw: facing(king, south, s),
}))
/** Direction sign for lorries on the corner opposite the shops. */
export const routeSign = { at: [407.9, -379.4] as Vec2, yaw: 0.35 }
/** Black finger post on the forecourt of the church: https://www.geograph.org.uk/photo/8137470 (22 August 2025). */
export const fingerPost = { at: [649.2, -396] as Vec2, yaw: 0.3 }

export default {
  // The gate of the garden of No. 89 is shut, and the mapped steps behind it are not drawn.
  closed: ['w147456576'],
  bounds: [403, -418, 651, -361],
  ways: ['w53142666', 'w3993113'],
  unraised: ['w53142666', 'w3993113'],
  mouths: { w3993115: 4 },
  trees: [
    // Behind the garden wall of No. 89, whose crown shows from both ends of the street.
    [511.4, -377.5, 9, 5],
  ],
  solids: [
    ...solids.posts('bollard', bollards, 0.2, 1),
    ...solids.posts(
      'lamp',
      lamps.map(({ at }) => at),
      0.2,
      6
    ),
    ...islands.map(({ hoops, yaw }, i): ReturnType<typeof solids.cars>[number] => [
      'cycles-' + i,
      boxAt([(hoops[0][0] + hoops[3][0]) / 2, (hoops[0][1] + hoops[3][1]) / 2], yaw, 5.3, 1.75),
      1.05,
    ]),
    ...solids.cars(cars),
    ...solids.bikes(bikes),
    ...solids.posts(
      'plate',
      [...plates, routeSign, fingerPost].map(({ at }) => at),
      0.12,
      2.4
    ),
    ['meter', boxAt(meter.at, meter.yaw, 0.42, 0.34), 1.7],
  ],
} satisfies PlacePlan
