import type { Vec2 } from '../../../../geo'
import { axes } from '../../quaysidePlan'
import type { PlacePlan } from '../../places'
import { carSolids, kerbCars, wayFrame, type Edge } from '../../sturtonEdges'
import { villaBay } from '../../johnStreetPlan'

// John Street from City Road to Adam and Eve Street, with the planted island and the beds
// at its east end. The mapped line runs close to the fronts of 3 to 15, so the road has its
// own kerbs. The fronts are mapped. Kerbs, cars, poles and planting are estimates from
// https://www.geograph.org.uk/photo/7783953 (28 May 2024), /6455910 (27 April 2020),
// /7251767 (10 August 2022) and /4372832 (16 February 2015).
export const way = 'w3986838'
const line: Vec2[] = [
  [900.8, -127.4],
  [1016.7, -78.4],
]
/** Metres along the street from City Road, and to the south of its mapped line. */
export const on = wayFrame(line)
export const at = (s: number, r: number) => on(s, r).at

/** The road is laid with setts from the corner of the Old Stables to its east end. */
export const settsFrom = 112.4

export const edges: Record<-1 | 1, Edge> = {
  [-1]: [
    [0, 2.95, 4.43],
    [4.4, 2.6, 4.2],
    [10.6, 0.95, 2.14],
    [25.5, 0.95, 2.18],
    [28.6, 0.85, 2.02],
    [38, 0.75, 1.88],
    [92.6, 0.42, 1.57],
    [102.6, 0.4, 1.57],
    [settsFrom, 0.36, 1.53],
    [125.8, 0.2, 1.32],
  ],
  1: [
    [0, 2.95, 4.43],
    [6, 2.95, 4.43],
    [10, 3.2, 4.43],
    [84, 3.3, 4.68],
    [90, 3.35, 4.78],
    [settsFrom, 3.33, 4.76],
    [125.8, 3.3, 4.75],
  ],
}
/** No kerb across the mouth at City Road. */
export const open: Record<-1 | 1, Vec2[]> = { [-1]: [[0, 4.4]], 1: [[0, 4.4]] }
export const lines: [side: -1 | 1, from: number, to: number][] = [
  [-1, 5, 125],
  [1, 5, 38],
  [1, 112.6, 125],
]
export const bays: [side: -1 | 1, from: number, to: number][] = [
  [1, 40, 112.2],
]
export const cars = kerbCars(on, edges, [
  [1, 43.2, 2],
  [1, 53.5, 4],
  [1, 72, 3],
  [1, 87, 0],
  [1, 102.4, 1],
])

/** Island between the street and the cycleway: ivy over a kerb, with shrubs and a tree. */
export const island: Vec2[] = [
  [1015.6, -72.4],
  [1016.6, -71],
  [1018.6, -69.9],
  [1020, -70.3],
  [1020.6, -71.6],
  [1020.2, -73],
  [1018.9, -73.9],
  [1017, -73.8],
]
/** Ivy round the corner of 16, and along the foot of its long wall. */
export const bed: Vec2[] = [
  [1014.3, -69.2],
  [1011.6, -64.6],
  [1012.45, -64.2],
  [1014.6, -67.1],
  [1016.2, -67.3],
  [1017.7, -67.6],
  [1018.2, -68.6],
  [1017.2, -69.4],
  [1015.6, -70.1],
]
export const shrubs: [x: number, z: number, size: number, tint: string][] = [
  [1017.1, -72.4, 2.3, '#3f5f35'],
  [1018.7, -72.5, 2.5, '#486b38'],
  [1019.3, -71.2, 2, '#557841'],
  [1017.8, -71, 2.1, '#3f5f35'],
]
/** Wall of the garden of 15 along Adam and Eve Street. The gate is beside the gable. */
export const gardenWall: Vec2[] = [
  [1024.62, -86.65],
  [1031.4, -100.8],
]
export const gardenGate: [Vec2, Vec2] = [
  [1024.12, -85.62],
  [1024.62, -86.65],
]
/** Paving round the island and the bed. */
export const between: Vec2[] = [
  at(127.1, 4.75),
  [1016.9, -74.2],
  [1019, -74.3],
  [1020.7, -73.2],
  [1021.6, -71.6],
  [1021.2, -69.4],
  [1019.4, -67.4],
  [1018, -66.4],
  [1015.2, -66.2],
  [1014.1, -69.2],
]
/** The corner that the paths and the road leave open at the mouth. */
export const mouth: Vec2[] = [
  at(127.1, 4.75),
  at(125.6, 4.6),
  at(125.6, 3.1),
  [1018.2, -76.3],
  [1020.7, -73.2],
  [1019, -74.3],
  [1016.9, -74.2],
]
/** Gate in the gap between 16 and 17. */
export const sideGate: [Vec2, Vec2] = [
  [1008.8, -72.42],
  [1007.02, -73.29],
]
/** The ground before it. */
export const gateway: Vec2[] = [
  [1007.4, -75],
  [1009.6, -72.6],
  [1008.7, -71.9],
  [1006.7, -73.1],
]
/** Between the fronts of Grafton Street and the back of the mapped pavement. */
export const graftonFoot: Vec2[] = [
  [986.5, -135.55],
  [920.2, -163.75],
  [919.9, -164.6],
  [986.1, -136.6],
]
/** Wall and gates of the yard of 16. */
export const yardWall: Vec2[] = [
  [1006.6, -61.15],
  [1003.5, -57],
]
const villa = axes([1014.2, -69.3], [1008.8, -72.4]),
  detached = axes([987.5, -92.4], [995.6, -89])
type Corners = [Vec2, Vec2, Vec2, Vec2]
const quad = (f: ReturnType<typeof axes>, s0: number, d0: number, s1: number, d1: number) =>
  [
    [s0, d0],
    [s1, d0],
    [s1, d1],
    [s0, d1],
  ].map((p) => f.map(p as Vec2)) as Corners

export const poles: Vec2[] = [at(50.6, -0.72), at(92.9, -0.55)]
export const lamps: { at: Vec2; yaw: number }[] = [
  { at: at(32, -0.99), yaw: 0 },
  { at: at(103.1, -0.53), yaw: 0 },
  { at: [1012.9, -71.75], yaw: 0 },
]
export const sign: Vec2 = [1019.45, -77.95]
export const bollards: Vec2[] = [[1021.9, -79.1]]
/** Forecourt planting of 18 and 20. */
export const frontShrubs: [x: number, z: number, size: number, tint: string][] = [
  [...at(95.2, 6.2), 1.3, '#4c6f3a'],
  [...at(98.9, 7.3), 1.5, '#3f6636'],
  [...at(101.4, 7.6), 1.1, '#5d7f45'],
]

const small = ([x, z]: Vec2, r: number): Corners => [
  [x - r, z - r],
  [x + r, z - r],
  [x + r, z + r],
  [x - r, z + r],
]
const half = (ring: Vec2[], i: number, j: number, k: number, l: number): Corners => [ring[i], ring[j], ring[k], ring[l]]
export default {
  bounds: [919, -166, 1033, -56],
  ways: [way],
  kerbs: { [way]: edges },
  trees: [
    [1018.4, -71.9, 7.2, 6.4],
    [...at(97.2, 6.35), 8, 3.8, 'Betula'],
  ],
  walls: [
    ['garden-gate', gardenGate, 0.1, 2],
    ['garden-wall', gardenWall, 0.24, 2.2],
    ['side-gate', sideGate, 0.1, 1.95],
    ['yard-wall', yardWall, 0.24, 2.1],
  ],
  solids: [
    ['island-east', half(island, 2, 3, 4, 5), 1.8],
    ['island-west', half(island, 0, 1, 2, 7), 1.8],
    ['island-south', half(island, 2, 5, 6, 7), 1.8],
    ['bed-wall', [bed[1], bed[2], bed[3], bed[0]], 0.6],
    ['bed-corner', [bed[0], bed[3], bed[5], bed[8]], 0.6],
    ['villa-bay', villaBay.map(([s, d]) => villa.map([s, -d])) as Corners, 7.4],
    // The doors in the gaps on both sides of 12.
    ['gap-west', quad(detached, -1, 0.1, 0.02, 0.4), 2.5],
    ['gap-east', quad(detached, 8.76, 0.1, 9.78, 0.4), 2.5],
    ...carSolids(cars),
    ...poles.map((p, i): [string, Corners, number] => ['pole-' + i, small(p, 0.12), 8]),
    ...lamps.map((p, i): [string, Corners, number] => ['lamp-' + i, small(p.at, 0.08), 6]),
    ['sign', small(sign, 0.05), 2.6],
    ...bollards.map((p, i): [string, Corners, number] => ['bollard-' + i, small(p, 0.08), 1]),
    ...frontShrubs.map(([x, z, size], i): [string, Corners, number] => ['shrub-' + i, small([x, z], size * 0.35), size * 0.9]),
  ],
} satisfies PlacePlan
