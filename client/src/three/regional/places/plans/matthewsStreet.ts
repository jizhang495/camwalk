import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { backAt, carSolids, kerbAt, kerbCars, wayFrame, type Edge } from '../../sturtonEdges'

// St Matthew's Street from Norfolk Street to the bend past the church hall. The road is 7.6 m wide and
// lies up to 0.7 m west of the mapped line: measured in https://www.geograph.org.uk/photo/6396606
// from the corners of Carlow, of number 30 and of the church. ../matthewsStreet.ts draws it.
export const axis: Vec2[] = [
  [1383.5, -60.9],
  [1386.6, -98],
  [1387, -110.8],
  [1386.6, -126.7],
  [1386.4, -133.5],
  [1384.3, -153.7],
  [1381.4, -175.6],
  [1379.7, -187.6],
  [1375.9, -238.6],
  [1374.1, -247.8],
  [1370.5, -256.5],
  [1364.3, -266.9],
  [1361.8, -269.7],
]
/** Metres from Norfolk Street and to the right of the mapped line, which is the east side. */
export const on = wayFrame(axis)
const reach = (from: number, to: number) =>
  axis.slice(from + 1, to + 1).reduce((sum, b, i) => {
    const a = axis[from + i]
    return sum + Math.hypot(b[0] - a[0], b[1] - a[1])
  }, 0)
/** The mapped ways with their first and last points on the line. */
const parts = {
  w1577199161: [0, 3],
  w1577199379: [3, 5],
  w1577199380: [5, 6],
  w54624701: [6, 12],
} satisfies Record<string, [number, number]>
export type Way = keyof typeof parts
export const ways = Object.keys(parts) as Way[]
/** Where each way begins and ends, in metres from Norfolk Street. */
export const spans = Object.fromEntries(
  ways.map((id) => [id, [reach(0, parts[id][0]), reach(0, parts[id][1])]])
) as Record<Way, Vec2>

export const west: Edge = [
  [0, 2.95, 4.43],
  [4, 2.95, 4.43],
  [14, 3.4, 4.9],
  [44, 3.5, 5],
  [60, 4.4, 5.9],
  [96, 4.4, 5.9],
  [110, 3.9, 5.4],
  [158, 3.9, 5.4],
  [178, 3.6, 5.1],
  [190, 2.95, 4.43],
  [213.3, 2.95, 4.43],
]
export const east: Edge = [
  [0, 2.95, 4.43],
  [4, 2.95, 4.43],
  [7.5, 3, 5.95],
  [12, 3.05, 6.15],
  [20, 3.05, 6.4],
  [25.6, 3.05, 6.5],
  [26, 3.05, 5.8],
  [32, 3.05, 5.45],
  [38, 3.05, 5.05],
  [46, 3.05, 4.9],
  [50, 3.05, 4.55],
  [93.2, 2.95, 4.4],
  [104, 2.95, 4.85],
  [107.4, 2.95, 4.9],
  [108.4, 2.95, 4.43],
  [115.1, 2.95, 4.2],
  [120, 2.95, 4.5],
  [124.6, 2.95, 4.62],
  [126, 2.95, 4.43],
  [213.3, 2.95, 4.43],
]
/** Part of a table along one way, counted from the start of that way. */
const share = (edge: Edge, [from, to]: Vec2): Edge => [
  [0, kerbAt(edge, from), backAt(edge, from)],
  ...edge
    .filter(([s]) => s > from + 0.05 && s < to - 0.05)
    .map(([s, kerb, back]): Edge[number] => [s - from, kerb, back]),
  [to - from, kerbAt(edge, to), backAt(edge, to)],
]
export const kerbs = Object.fromEntries(
  ways.map((id) => [id, { [-1]: share(west, spans[id]), 1: share(east, spans[id]) }])
) as Record<Way, Record<-1 | 1, Edge>>
/** Stretches of a list which lie on one way, counted from its start. */
export const within = <T extends [side: -1 | 1, from: number, to: number]>(list: T[], id: Way) => {
  const [from, to] = spans[id]
  return list
    .filter(([, a, b]) => b > from + 0.1 && a < to - 0.1)
    .map(([side, a, b]) => [side, Math.max(a, from) - from, Math.min(b, to) - from] as T)
}
type Stretch = [side: -1 | 1, from: number, to: number]
export const mouths: Stretch[] = [
  // Norfolk Street, the garages and the lane between them.
  [-1, 0, 4],
  [-1, 34.4, 40.6],
  [-1, 60.6, 67],
  // Norfolk Street, Edward Street and Vicarage Terrace.
  [1, 0, 4],
  [1, 45.6, 54.4],
  [1, 87, 95],
  // St Matthew's Court is part of Petworth Street.
  [1, 174, 183],
]
export const lines: Stretch[] = [
  [1, 5, 44.6],
  [1, 55, 86],
  [-1, 5, 33.6],
  [-1, 41.4, 60],
  [-1, 67.6, 73],
]
export const bays: Stretch[] = [
  [1, 107, 153],
  [-1, 75, 95],
  [-1, 150, 176],
]
/**
 * Cars by Carlow and before the church and its hall, as in photographs of 2018 and 2020 and in the
 * 2019 height survey. Those by Inveran are from the survey alone. Paints are illustrative.
 */
export const cars = kerbCars(on, { [-1]: west, 1: east }, [
  [-1, 78, 4],
  [-1, 84.2, 0],
  [-1, 91.6, 3],
  [1, 110.6, 0],
  [1, 126.8, 1],
  [1, 132.6, 6],
  [1, 138.6, 2],
  [1, 144.2, 0],
  [1, 150, 5],
  [-1, 158.4, 1],
  [-1, 164.6, 6],
  [-1, 171.4, 3],
])
/** The first is read from the photograph at Carlow, the second stands at the porch of the church. */
export const lamps: [side: -1 | 1, s: number, r: number][] = [
  [-1, 89.4, 5.78],
  [1, 117.6, 3.2],
  [-1, 24, 4.75],
  [-1, 143.4, 5.25],
]
/** Low hump with white triangles before the lane to Vicarage Terrace. */
export const table: Vec2 = [69.2, 73]

/** The day centre behind paving, with ivy round the tree at the corner of Vicarage Terrace. */
export const forecourt: Vec2[] = [
  [1391.3, -114.2],
  [1398.15, -115.35],
  [1398.1, -143.3],
  [1394.6, -143.5],
  [1390.3, -143.9],
  [1390.95, -134],
  [1391.1, -126.7],
]
export const ivy = { at: [1393.6, -145.9] as Vec2, height: 6.4, crown: 6.6 }

/** From the corner of the church to the gap before the hedge of the hall, as in 2020. */
export const churchHedge: Vec2[] = [
  [1384.35, -187],
  [1384.35, -191.5],
  [1384.7, -195.2],
]

const post = ([x, z]: Vec2, r: number): [Vec2, Vec2, Vec2, Vec2] => [
  [x - r, z - r],
  [x + r, z - r],
  [x + r, z + r],
  [x - r, z + r],
]
export default {
  bounds: [1323, -274, 1399, -60],
  ways,
  kerbs,
  // Places and heights are from the 2019 height survey. Those north of the church are in
  // https://www.geograph.org.uk/photo/6540839.
  trees: [
    [1386, -193.6, 12, 8.5],
    [1387.6, -198.4, 11, 7],
    [1372.6, -205.3, 8, 4],
    [1379.7, -106.4, 7.5, 4.5],
    [1379.4, -101.3, 6.5, 3.6],
    [1377.1, -86, 6, 3.4],
    [...ivy.at, ivy.height, ivy.crown],
  ],
  walls: [['church-hedge', churchHedge, 0.75, 1.75]],
  solids: [
    ...carSolids(cars),
    ...lamps.map(([side, s, r], i): [string, [Vec2, Vec2, Vec2, Vec2], number] => [
      'lamp-' + i,
      post(on(s, side * r).at, 0.08),
      5,
    ]),
    ['ivy', post(ivy.at, 0.4), 2.5],
  ],
} satisfies PlacePlan
