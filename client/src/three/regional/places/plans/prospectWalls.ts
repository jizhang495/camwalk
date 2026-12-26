import type { Vec2 } from '../../../../geo'
import { backs, behindRow, steps } from '../../kiteBacks'
import { boxAt, edge, ruler, solids, type Thing } from '../../laidStreet'
import type { PlacePlan } from '../../places'
import { gardens, together, wallsOf, type Fence } from '../../terraceYards'

// The south side of Prospect Row, which is the back of Warkworth Street, the gardens of 34 to 42
// Warkworth Street, and the planting before Brandon Court. Seen in:
//   https://www.geograph.org.uk/photo/3951697 (26 April 2014), wall and red door beside No. 1
//   https://www.geograph.org.uk/photo/5810677 (17 June 2018), limes and wall, from the east
//   https://www.geograph.org.uk/photo/7088374 (1 February 2022), the same trees cut back
//   https://www.geograph.org.uk/photo/710692 (22 February 2008), pales, tree and shrubs of the court
// Which home has a garage, the doors in the wall and all plants behind it are estimates.
/** Prospect Row from the corner of Warkworth Street, in metres to the east, then to the right. */
export const row = ruler([
  [859.3, -90.8],
  [871.2, -83.4],
  [978.7, -13.5],
])
const northern: [string, number] = ['w171285869', 3],
  southern: [string, number] = ['w171285871', 1]
/** Face of the wall, just behind the pavement. */
export const face = 4.62
const party = (i: number) => 4.9 + i * 6.33
/** Garages in the wall by home, counted from Warkworth Street, and the leaves of their doors. */
export const garage = { wide: 2.9, deep: 5.2, high: 2.35 }
export const garages = [3, 7, 8, 12, 16, 19].map((i) => party(i) + 1.75)
const last = party(21) - 0.3
/** The wall in pieces between the garages, from the gable of No. 1 round the corner. */
export const wallLines: Vec2[][] = (() => {
  const stops = [9, ...garages.flatMap((s) => [s - garage.wide / 2, s + garage.wide / 2]), last]
  const pieces: Vec2[][] = []
  for (let i = 0; i < stops.length; i += 2) pieces.push(edge(row, [[0, face], [150, face]], stops[i], stops[i + 1]))
  pieces[0] = [[854.95, -75.3], [859.4, -82.3], [860.3, -83.3], [861.7, -83.5], ...pieces[0]]
  return pieces
})()
/** Boarded doors in the wall, as metres along the row. The first, red, stands beside No. 1. */
export const doors = Array.from({ length: 21 }, (_, i) => party(i) + 4.6).filter(
  (s) => s > 10 && garages.every((g) => Math.abs(g - s) > garage.wide / 2 + 0.6)
)
export const redDoor: { at: Vec2; yaw: number } = {
  at: [856.02, -76.98],
  yaw: Math.atan2(-7, 4.45) + Math.PI,
}
const lines = Array.from({ length: 21 }, (_, i) => party(i + 1) - (i === 20 ? 0.3 : 0))
const thin = (y: ReturnType<typeof gardens>) => ({
  ...y,
  shrubs: y.shrubs.filter((_, i) => i % 5 === 0 || i % 5 === 3),
})
export const yards = together(
  thin(gardens(row, lines.slice(0, 11), 16, face + 0.1)),
  thin(gardens(row, lines.slice(10), 17.4, face + 0.1, 10)),
  backs(southern, steps(0.4, 57.1, 9), 13, 21.8, 2, false),
  {
    fences: [
      {
        line: [behindRow(southern, 0.4, 21.8), behindRow(southern, 57.1, 21.8), behindRow(southern, 57.1, 13)],
        kind: 'brick',
        high: 1.9,
      } satisfies Fence,
    ],
    paved: [],
    shrubs: [],
    trees: [],
  }
)
// No garden plant may stand in a garage.
const inGarage = ([x, z]: readonly [number, number, ...unknown[]]) =>
  garages.some((s) => {
    const [u, v] = row.at(s, face + garage.deep / 2)
    return Math.hypot(x - u, z - v) < 3.4
  })
yards.shrubs = yards.shrubs.filter((s) => !inGarage(s))
yards.trees = yards.trees.filter((t) => !inGarage(t))

/** Pales from the garden of The Free Press to the first gable of the court. */
export const pales: Vec2[] = [
  [893.12, -75.39],
  [894.6, -73.95],
  [898.1, -69.95],
].map((p) => p as Vec2)
/** Beds at the foot of the court, as [from, to] along the row and [near, far] to its left. */
export const beds: [from: number, to: number, near: number, far: number][] = [
  [76.9, 86.6, 4.75, 6.75],
  [89.2, 100.3, 4.75, 6.7],
]
export const bedShrubs = beds.flatMap(([from, to, near, far], b) =>
  Array.from({ length: Math.round((to - from) / 1.5) }, (_, i) => ({
    at: row.at(from + 0.7 + i * 1.5, -(near + (far - near) * (0.4 + 0.2 * ((i + b) % 2)))),
    high: 0.75 + 0.16 * ((i * 3 + b) % 5),
    wide: 1.35 + 0.1 * (i % 3),
    kind: (i * 2 + b) % 3,
  }))
)
/** Shrubs behind the pales, beside the gable. */
export const paleShrubs = (
  [
    [894.9, -77.1, 1.5, 1.5, 0],
    [896.4, -75.2, 1.2, 1.4, 1],
    [898.2, -73.3, 1.3, 1.3, 2],
  ] as const
).map(([x, z, high, wide, kind]) => ({ at: [x, z] as Vec2, high, wide, kind }))
/** Wheeled bins at the wall. */
export const bins: Thing[] = [22.2, 22.9, 61.4, 99.6].map((s, i) => ({
  at: row.at(s, face - 0.5),
  yaw: row.yaw(s) + Math.PI,
  kind: [0, 1, 2, 0][i],
}))

export default {
  bounds: [826, -85, 973, 0],
  walls: [
    ...wallLines.map((line, i): [string, Vec2[], number, number] => ['back-wall-' + i, line, 0.24, 2]),
    ...wallsOf(yards.fences),
    ['pales', pales, 0.1, 1.15],
  ],
  trees: [
    ...yards.trees,
    // Limes behind the wall at the corner, then the tree beside the first gable of the court and
    // the tall one at its east end, about 14 m high in the survey.
    [...row.at(9.6, 7.4), 9.5, 6.4, 'Tilia'],
    [...row.at(16.8, 7.3), 9, 6, 'Tilia'],
    [896.2, -77.3, 11.5, 8.5, 'Robinia'],
    [...row.at(103.8, -5.9), 13.5, 8.5],
  ],
  solids: [
    ...garages.map((s, i): [string, ReturnType<typeof boxAt>, number] => [
      'garage-' + i,
      boxAt(row.at(s, face + garage.deep / 2 - 0.1), row.yaw(s), garage.wide + 0.04, garage.deep),
      garage.high,
    ]),
    ...solids.bins(bins),
    ...[...bedShrubs, ...paleShrubs].flatMap(({ at, high, wide }, i) =>
      solids.posts('bed-shrub-' + i, [at], wide * 0.7, high)
    ),
    ...yards.shrubs.flatMap(([x, z, size], i) =>
      size > 0.9 ? solids.posts('shrub-' + i, [[x, z]], size * 0.7, size) : []
    ),
  ],
} satisfies PlacePlan
