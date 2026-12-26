import { bollards, lamp } from '../../warkworthPlan'
import type { PlacePlan } from '../../places'
import type { Edge } from '../../sturtonEdges'
import { bend, type Corner } from '../../cornerPlan'
import { plot } from '../../yardPlan'
import { behind, facing, parkedRow, ruler, solids, type Offsets, type Thing } from '../../laidStreet'

// Warkworth Street. The map draws its line nearer to the south side than the survey does, so the
// south kerb stands in from the usual width. Kerbs are read from
// https://www.geograph.org.uk/photo/5469608 (20 July 2017) and are estimates.
export const street = 'w147495435'
/** Metres along the way from Adam and Eve Street, to the kerb and to the back of the pavement. */
export const kerbs: Record<typeof street, Record<-1 | 1, Edge>> = {
  [street]: {
    [-1]: [
      [0, 2.95, 4.43],
      [69.9, 2.95, 4.43],
      // to the wall of Warkworth House
      [70, 2.3, 4.6],
      [83.4, 2.3, 4.6],
      [83.5, 2.3, 3.7],
      [140, 2.3, 3.7],
      [141.3, 2.95, 4.43],
      [174.2, 2.95, 4.43],
    ],
    // to the walls of the areas before the terrace
    1: [
      [0, 2.95, 4.43],
      [5.2, 2.95, 4.43],
      [5.3, 2.95, 4.66],
      [145, 2.95, 4.66],
      [145.1, 2.95, 4.43],
      [174.2, 2.95, 4.43],
    ],
  },
}
/** The kerbs round both corners of Warkworth Terrace. */
export const corners: Corner[] = [
  {
    kerb: bend([900.17, -21.6], [903.06, -19.69], [901.4, -17.38]),
    back: [
      [900.19, -18.26],
      [900.3, -18.75],
      [898.3, -20.24],
      [898.12, -20.2],
    ],
    finish: 'asphalt:#aeaaa2',
  },
  {
    kerb: bend([909.27, -14.79], [907.68, -15.85], [906.25, -13.87]),
    back: [
      [907.46, -13.01],
      [908.03, -13.84],
    ],
    finish: 'asphalt:#aeaaa2',
  },
]
export const mouths: Record<-1 | 1, [number, number][]> = {
  [-1]: [
    [0, 5],
    [58.6, 70],
    [136.5, 147.5],
    [168.8, 174.2],
  ],
  1: [
    [0, 5],
    [168.8, 174.2],
  ],
}
/** Double yellow lines on the south side and round the bend, and the bays before 1 to 21. */
export const lines: [side: -1 | 1, from: number, to: number][] = [
  [-1, 5.2, 58.4],
  [-1, 70.6, 136.3],
  [-1, 147.7, 168.6],
  [1, 5.2, 11],
  [1, 138, 168.6],
]
export const bays: [side: -1 | 1, from: number, to: number][] = [[1, 11.5, 137.5]]
/** Shrubs of Warkworth House and the corner bed are drawn with their houses. The one here is the
 * yellow laburnum before No. 43. */
export const laburnum: [x: number, z: number, high: number, wide: number] = [832.1, -71, 3, 2.3]

/** Cars in those bays, as in photo/5469608 and photo/7533278, with gaps to cross. Their models and
 * colours are illustrative, and so are the bicycles at the railings (photo/7769605). */
export const way = ruler([
  [960.6, 15.7],
  [842.8, -62.4],
  [845.1, -67.7],
  [859.3, -90.8],
])
const kerb: Offsets = [
    [0, 2.95],
    [174.2, 2.95],
  ],
  rail: Offsets = [
    [0, 4.4],
    [174.2, 4.4],
  ]
/** The north pavement, between the cars and the railings. */
export const pavement = [13, 137].map((s) => behind(way, kerb, s, 0.66))
/** Each car stands between two front doors. */
export const cars = parkedRow(way, kerb, [
  [16.2, 2],
  [22.6, 5, true],
  [28.9, 0, true],
  [35.2, 3],
  [47.9, 6, true],
  [54.3, 1, true],
  [73.3, 4],
  [79.6, 2, true],
  [92.3, 0, true],
  [98.6, 6],
  [105, 3, true],
  [117.6, 5],
  [124, 1, true],
  [130.3, 2, true],
])
const leaning = (s: number, kind: number, turn = 0): Thing => ({
  at: behind(way, rail, s, -0.26),
  yaw: facing(way, rail, s) + turn,
  kind,
})
export const bikes = [leaning(41.4, 2, 0.04), leaning(66.2, 5, Math.PI), leaning(111.8, 7, -0.03)]

export default {
  bounds: [813, -102, 961, 11],
  ways: [street],
  kerbs,
  solids: [
    ['lamp', plot(lamp, 0, 0.24, 0.24), 3.6],
    ...bollards.map((at, i): [string, ReturnType<typeof plot>, number] => ['bollard-' + i, plot(at, 0, 0.16, 0.16), 1]),
    ...solids.cars(cars),
    ...solids.bikes(bikes),
    ['laburnum', plot([laburnum[0], laburnum[1]], 0, 1.5, 1.5), 3],
  ],
} satisfies PlacePlan
