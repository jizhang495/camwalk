import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { at, links } from '../../timberWorksPlan'
import { offset } from '../../yardPlan'

// The park and the courts of Timber Works, on the plan of the flats: metres to the
// north along the railway and towards the street. The play areas, trees and seats are
// measured from a photograph from the air of April 2025 to about 2 to 4 m.

/** Clara Rackham Street beside the park, from the corner at Leah Manning Close. */
export const eastStreet: Vec2[] = [
  [1913.5, 232.2],
  [1920, 197.3],
  [1925.3, 122.6],
  [1929.6, 106.6],
  [1953.7, 51.8],
]
export const southStreet: Vec2[] = [
  [1913.5, 232.2],
  [1904.3, 231.6],
  [1838.1, 216.3],
]
/** The same street on the side of the railway, and the walk along the fence there. */
export const railStreet: Vec2[] = [
  [1831.3, 202],
  [1910, 31.9],
]
export const railWalk: Vec2[] = [
  [1825.2, 206.7],
  [1858.1, 132.6],
  [1904.6, 29.4],
]
/** Timber rail at knee height on the park side of a street: metres from the corner, and to the right. */
export const kneeRails: { line: Vec2[]; spans: Vec2[]; r: number }[] = [
  { line: eastStreet, spans: [[9.5, 103.5], [108.5, 152.5], [158.5, 181.5]], r: -3.75 }, // prettier-ignore
  { line: southStreet, spans: [[12.5, 45]], r: 3.75 },
]

/**
 * Grass bank between the street and the pond, seen from the air in April 2025. The map brings the
 * water up to the kerb. Metres from the corner, then to the right. The depth is an estimate.
 */
// prettier-ignore
export const bank: Vec2[] = [
  [157.4, -3.15], [177, -3.15], [177, -4.6], [173.5, -4.9], [170, -4.7], [166.5, -5], [163, -4.8], [160, -5], [157.4, -4.8],
]

type Piece = [u: number, v: number, turn: number]
/** Staked young trees with their height and crown. */
export const saplings: [u: number, v: number, height: number, crown: number, genus?: string][] = [
  [24.4, 46.8, 4.8, 2.2, 'Prunus'],
  [27.7, 45.9, 4.4, 2, 'Prunus'],
  [16.5, 44.7, 4.6, 2.1, 'Prunus'],
  [7.6, 67, 4.2, 1.9, 'Acer'],
  [6.4, 70.8, 4.4, 2, 'Acer'],
  [17.4, 71.2, 4.6, 2.2, 'Acer'],
  [25.4, 69.6, 4.5, 2.1, 'Acer'],
  [32.6, 64.4, 4.4, 2, 'Acer'],
  [29.6, 70, 4.2, 2, 'Acer'],
  [71.6, 41.5, 5, 2.4, 'Acer'],
  [61.8, 42, 4.8, 2.3, 'Prunus'],
  [73.5, 53.6, 5, 2.4, 'Juglans'],
  [65.3, 55.9, 4.6, 2.2, 'Juglans'],
  [61.8, 48.9, 4.8, 2.2, 'Prunus'],
  [42.8, 44.1, 5, 2.4, 'Prunus'],
  [50.2, 58.8, 4.4, 2, 'Prunus'],
  [56.8, 57, 4.4, 2, 'Prunus'],
  [52.5, 44.8, 4.8, 2.2, 'Prunus'],
  [94.8, 43, 5.2, 2.6, 'Juglans'],
]
export const parkLamps: Piece[] = [
  [3.2, 64.6, 0],
  [51.3, 65.5, 0],
  [87.5, 55.4, 0],
]
export const benches: Piece[] = [
  [13.3, 46.9, Math.PI],
  [75.2, 40.7, 0],
  [57, 40.4, 0],
  [92.6, 36.6, 0],
  [40.4, 40.4, 0],
]
/** Big logs to sit on. */
export const logs: Piece[] = [
  [30.4, 36.6, 0.5],
  [33.4, 37.2, -0.4],
  [67, 32.4, 0.4],
  [71, 32.2, -0.5],
  [20.4, 69.2, 0.1],
  [15.6, 61.6, 1.2],
]
/** Timber-edged beds in the courts, between the paths of the map, and the tables. */
// prettier-ignore
export const planters: Vec2[][] = [
  [[30.9, 18.6], [36.4, 18.6], [36.4, 28.6], [35.6, 28.6]],
  [[65.2, 18], [67.5, 18], [68.2, 23.9], [65.2, 26.8]],
  [[70.2, 18], [72.6, 18], [72.6, 26.6], [71, 24.4]],
]
export const tables: Piece[] = [
  [31, 29.3, 0],
  [31.2, 32, 0],
]
export const bollards: Vec2[] = [
  [28.9, 34.1],
  [36.4, 34.3],
  [25.9, 34.1],
  [65.6, 34.4],
  [72.4, 34.4],
  [62.9, 34.2],
  [98.3, 31.2],
]
/** Flags of the courts, from the link to the path along the park. */
// prettier-ignore
export const courts: Vec2[][] = [
  [[22.7, 17.6], [38.3, 17.6], [38.3, 34.6], [22.7, 34.6]],
  [[63.7, 17.4], [74.5, 17.4], [74.5, 34.9], [63.7, 34.9]],
]
/** Grass where the path divides. */
// prettier-ignore
export const green: Vec2[] = [[69.7, 26.6], [72.5, 30], [72.6, 34.2], [65.4, 34.2], [65.4, 30.4]]

/** Play areas with the finish of each band. */
type Ground = [finish: 'green' | 'sand' | 'grey' | 'dark', outline: Vec2[]]
export const play: Ground[] = [
  ['green', [[4.8, 49.2], [16.7, 49.2], [13.4, 59.5], [10.4, 65.1], [8.1, 63.8]]],
  ['sand', [[4.8, 49.2], [16.7, 49.2], [15.84, 51.9], [5.41, 51.9]]],
  ['dark', [[6.62, 57.2], [14.13, 57.2], [13.88, 58], [6.8, 58]]],
  ['grey', [[6.95, 58.7], [13.66, 58.7], [13.03, 60.2], [7.29, 60.2]]],
  ['green', [[22.1, 50.9], [27.9, 50.1], [28.4, 52.7], [27, 59.5], [29.8, 60.8], [29.4, 64.4], [26.6, 64.8], [26.5, 66.2], [15, 67.4], [16.1, 65]]],
  ['sand', [[20.8, 54], [28.13, 54], [27.31, 58], [19.1, 58]]],
  ['grey', [[19.1, 58], [27.31, 58], [27, 59.5], [28.9, 60.4], [18.06, 60.4]]],
  ['sand', [[16.1, 65], [26.57, 65], [26.5, 66.2], [15, 67.4]]],
] // prettier-ignore

/** Timber frame of a swing: middle, direction of its beam, length. */
export const swings: { at: Piece; long: number; basket: boolean }[] = [
  { at: [9.6, 58.1, -0.05], long: 4.4, basket: false },
  { at: [25.1, 62.6, Math.PI / 2], long: 3.8, basket: true },
]
export const tower: Piece = [22.6, 58.15, 0]
export const dish: Vec2 = [9.8, 61.8]
export const spinner: Vec2 = [19, 62.6]
export const littleSlide: Piece = [12.4, 53.8, 0.2]
export const mound = { at: [35.8, 56.6] as Vec2, radius: 4.6, high: 1.35 }
export const hoops = { from: [17.4, 66.3] as Vec2, to: [23.4, 65.7] as Vec2, count: 6 }
export const bin: Vec2 = [24.9, 67.6]
/** Pale green rods. */
export const rods: Vec2[] = [
  [75.4, 47.3],
  [76.3, 50],
]
export const goals: Piece[] = [
  [112, 30, Math.PI / 2],
  [128, 30.4, -Math.PI / 2],
]
/** Numbers of the flats at the path to the Walnut Tree Building. */
export const board: Piece = [106, 38.7, 0.8]

/** Low beds along the walls, kept off doors: from, to, wall and depth, all along the railway. */
export const beds: [u0: number, u1: number, wall: number, deep: number][] = [
  [0.4, 1.2, 32.78, 1.3],
  [4.6, 7.6, 32.78, 1.3],
  [12.4, 17.5, 30.9, 1.3],
  [38.8, 52, 32.42, 1.3],
  [52.2, 56.8, 30.6, 1.3],
  [74.9, 88.4, 30.42, 1.3],
  [88.8, 92.6, 28.6, 1.3],
  [95.6, 97.2, 28.6, 1.3],
  [108.8, 112, 16.29, 1.2],
  [115, 119, 16.29, 1.2],
  [122, 126.8, 16.29, 1.2],
  [150.1, 153.4, 18.8, 0.7],
  [156.5, 160.4, 18.8, 0.7],
  [163.2, 169.2, 18.8, 0.7],
]
/** Iron rails round the terraces before the glazed doors: from, to, wall. */
export const terraces: [u0: number, u1: number, wall: number][] = [
  [1.3, 4.5, 32.78],
  [7.7, 11.4, 32.78],
  [17.6, 21.2, 30.9],
  [56.9, 60.9, 30.6],
  [92.7, 95.5, 28.6],
  [112.1, 114.9, 16.29],
  [119.1, 121.9, 16.29],
  [153.5, 156.4, 18.8],
  [160.5, 163.1, 18.8],
]
/** The path runs close to the fifth block. */
export const terraceDeep = (wall: number) => (wall === 18.8 ? 1 : 1.7)

/** Upright pale boards round the gardens of the low houses. */
const front = (i: number) => links[i].v[1]
export const gardenFences: Vec2[][] = [
  [[99.6, front(2) + 0.1], [99.6, front(2) + 2.6], [106.4, front(2) + 2.6], [106.4, front(2) + 0.1]],
  [[140.9, front(3) + 0.1], [140.9, front(3) + 2.6], [147.7, front(3) + 2.6], [147.7, front(3) + 0.1]],
] // prettier-ignore
/** Brick wall with rails along the ramp to the basement. The ground of the map is level here, so the ramp does not fall. */
export const rampWall: Vec2[] = [
  [-3.9, 4],
  [-3.9, 24],
]
/** Brown fence round the garden of the nursery, from the red wing to the store and back. */
export const nurseryFences: Vec2[][] = [
  [[213.7, 34.3], [212, 43]],
  [[212.4, 47.4], [227.5, 33.4], [229.2, 31.4], [225.1, 17.4]],
] // prettier-ignore

type Quad = [Vec2, Vec2, Vec2, Vec2]
/** A box on the plan of the flats, w along its own axis and d across it. */
const box = ([u, v, turn]: Piece, w: number, d: number, du = 0, dv = 0): Quad => {
  const [c, s] = [Math.cos(turn), Math.sin(turn)]
  const corner = (a: number, b: number): Vec2 =>
    at(u + (a + du) * c + (b + dv) * s, v - (a + du) * s + (b + dv) * c)
  return [corner(-w / 2, -d / 2), corner(w / 2, -d / 2), corner(w / 2, d / 2), corner(-w / 2, d / 2)]
}
const onMap = (line: Vec2[]): Vec2[] => line.map(([u, v]) => at(u, v))
const walls: NonNullable<PlacePlan['walls']> = [
  ['ramp', onMap(rampWall), 0.3, 1.1],
  ...kneeRails.flatMap(({ line, spans, r }, i) =>
    spans.map(([a, b], j): [string, Vec2[], number, number] => {
      const n = Math.ceil((b - a) / 4)
      return [
        'rail-' + i + '-' + j,
        Array.from({ length: n + 1 }, (_, m) => offset(line, a + ((b - a) * m) / n, r)),
        0.16,
        0.5,
      ]
    })
  ),
  ...gardenFences.map((line, i): [string, Vec2[], number, number] => ['garden-' + i, onMap(line), 0.1, 1.5]),
  ...nurseryFences.map((line, i): [string, Vec2[], number, number] => ['nursery-' + i, onMap(line), 0.12, 1.8]),
  ...terraces.map(([a, b, w], i): [string, Vec2[], number, number] => [
    'terrace-' + i,
    onMap([[a, w], [a, w + terraceDeep(w)], [b, w + terraceDeep(w)], [b, w]]), // prettier-ignore
    0.08,
    1.05,
  ]),
]
const around = ([u, v]: Vec2, r: number, name: string, high: number): [string, Quad, number][] =>
  [0, Math.PI / 4].map((turn, i) => [name + '-' + i, box([u, v, turn], 1.85 * r, 0.77 * r * 2, 0, 0), high])

export default {
  bounds: [1827, 1, 1966, 231],
  // Asphalt between the two play areas only.
  ways: ['w1365335678'],
  trees: saplings.map(([u, v, high, crown, genus]) => {
    const [x, z] = at(u, v)
    return [x, z, high, crown, genus]
  }),
  walls,
  solids: [
    ...saplings.map(([u, v], i): [string, Quad, number] => ['stakes-' + i, box([u, v, 0], 0.95, 0.12), 1.15]),
    ...parkLamps.map((p, i): [string, Quad, number] => ['lamp-' + i, box(p, 0.18, 0.18), 6]),
    ...benches.map((p, i): [string, Quad, number] => ['bench-' + i, box(p, 1.85, 0.6), 0.85]),
    ...logs.map((p, i): [string, Quad, number] => ['log-' + i, box(p, 1.6, 0.55), 0.55]),
    ...planters.map((ring, i): [string, Quad, number] => ['planter-' + i, onMap(ring) as Quad, 0.9]),
    ...tables.map((p, i): [string, Quad, number] => ['table-' + i, box(p, 1.9, 1.75), 0.75]),
    ...bollards.map(([u, v], i): [string, Quad, number] => ['bollard-' + i, box([u, v, 0], 0.16, 0.16), 1]),
    ...swings.flatMap(({ at: p, long }, i) =>
      [-1, 1].map((s): [string, Quad, number] => ['swing-' + i + s, box(p, 0.3, 2.3, (s * long) / 2, 0), 2.6])
    ),
    ...swings.map(({ at: p, basket }, i): [string, Quad, number] => [
      'seat-' + i,
      box(p, basket ? 1.1 : 2.2, basket ? 1.1 : 0.25),
      0.75,
    ]),
    ['tower', box(tower, 2.3, 2.3), 3.4],
    ['tower-steps', box(tower, 2.5, 1.1, 2.35, 0), 1.4],
    ...around(dish, 1, 'dish', 0.9),
    ...around(spinner, 0.45, 'spinner', 1),
    ['little-slide', box(littleSlide, 2.3, 0.6), 1.1],
    ...around(mound.at, mound.radius * 0.6, 'mound', mound.high),
    ['slide', box([mound.at[0] - 0.6, mound.at[1] - 3.9, 0], 0.7, 3.4), 1.4],
    [
      'hoops',
      box([(hoops.from[0] + hoops.to[0]) / 2, (hoops.from[1] + hoops.to[1]) / 2, 0.1], 6.2, 0.75),
      0.85,
    ],
    ['bin', box([...bin, 0], 0.5, 0.45), 1.1],
    ...rods.map((p, i): [string, Quad, number] => ['rods-' + i, box([...p, 0.2 + i], 1.7, 0.5), 1.5]),
    ...goals.map((p, i): [string, Quad, number] => ['goal-' + i, box(p, 2.5, 0.9, 0, -0.4), 1.3]),
    ['board', box(board, 1.1, 0.12), 1.2],
  ],
} satisfies PlacePlan
