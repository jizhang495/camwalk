import type { Vec2 } from '../../geo'
import { east, link, onMap, south, store, towers, west, winstanleySolids } from './winstanleyPlan'
import { depths, guards, merge, plot, post, type Quad, type Yard } from './yardPlan'

// The south lawn of Winstanley Court with its path, railings, hedges and birches, and the strips of
// grass before the outer faces. Path, railing, clipped hedges, lamp and curved bench are seen in
// https://www.rightmove.co.uk/properties/160221818 (October 2026) and
// https://www.rightmove.co.uk/properties/88292148 (September 2026). The survey of 2019 gives the row
// of birches along the drive and the low hedges to the south and east. Heights of plants, the second
// lamp and the places of the younger trees are estimates.
type Spot = [u: number, v: number]
export const ring = (u0: number, u1: number, v0: number, v1: number): Quad => [
  onMap([u0, v0]),
  onMap([u1, v0]),
  onMap([u1, v1]),
  onMap([u0, v1]),
]
const path = { near: 1.86, far: 3.55 }
/** Railing between the path and the lawn, open to the drive. */
export const railing: Vec2[] = ([
  [-1.05, -17],
  [-1.05, -3.7],
  [36.2, -3.7],
  [36.2, -17],
] satisfies Spot[]).map(onMap)
export const lawns: Quad[] = [
  ring(-1.05, 36.2, -4.9, -3.65),
  ring(-1.05, 0, -17, -4.9),
  ring(33.5, 36.2, -17, -4.9),
]
export const outerLawns: Quad[] = [ring(1, 36, south.deep, 19.4), ring(-19.4, east.far, -14, 16.5)]
const [t19, t23, t17] = [17.5 + towers.court19.at, towers.court23.at, east.north + towers.court17.at]
/** Bark and paving between the walls and the path, with the way to each door. */
export const beds: Quad[] = [
  ring(0, 36.6, -path.near, 0),
  ring(east.near, -1.25, east.north, link.from - 3.4),
  ring(38.3, west.near, west.north, 2.2),
]
export const paths: Quad[] = [
  ring(-2.9, 38.3, -path.far, -path.near),
  ring(-2.9, -1.25, -20, -path.far),
  ring(36.4, 38.3, -20, -path.far),
  ring(36.6, west.near, -path.near, south.notch),
  ring(east.near, 0, -path.near, link.from),
  ...[t19, t23].map((u) => ring(u - 0.6, u + 1.1, -path.near - 0.05, -1.7)),
  ring(east.near + 1.4, -2.6, t17 - 1.1, t17 + 0.6),
]
const green = '#4c6a3a'
const line = (...spots: Spot[]) => spots.map(onMap)
const clipped = (depth: number, height: number, ...spots: Spot[]) => ({
  kind: 'hedge' as const,
  line: line(...spots),
  depth,
  height,
  tint: green,
})
const yard: Yard = {
  edges: [
    clipped(0.8, 0.78, [0.5, -0.85], [t23 - 2, -0.85]),
    clipped(0.8, 0.78, [t23 + 2, -0.85], [t19 - 2, -0.85]),
    clipped(0.8, 0.78, [t19 + 2, -0.85], [36, -0.85]),
    clipped(0.6, 0.78, [east.near + 0.7, east.north + 0.4], [east.near + 0.7, t17 - 2]),
    clipped(0.6, 0.78, [east.near + 0.7, t17 + 2], [east.near + 0.7, -0.8]),
    clipped(0.6, 0.78, [west.near - 0.6, west.north + 0.2], [west.near - 0.6, 1.9]),
    clipped(0.8, 1.05, [4, 19.6], [35, 19.6]),
    clipped(0.8, 0.95, [-19.3, -13.5], [-19.3, 16.4]),
  ],
}
export const ground = merge(yard)
/** Birches along the lawn: place and height. */
export const birches: [Vec2, number][] = [
  [onMap([19.6, -9.6]), 10],
  [onMap([12.4, -11.4]), 8.6],
  [onMap([5.6, -10.4]), 9.2],
  [onMap([27.2, -10.8]), 9.4],
]
export const maple: Vec2 = onMap([31.6, -6.4])
export const lamps: Vec2[] = [onMap([35.6, -4.3]), onMap([-0.5, -4.4])]
export const bench = { at: onMap([24, -12]), yaw: Math.atan2(0.39417, -0.91905) }
export const shrubs: [Vec2, number][] = [
  [onMap([store.far - 0.7, store.north + 0.4]), 0.8],
  [onMap([1.4, 13]), 0.9],
  [onMap([20, 13]), 0.95],
  [onMap([33.6, 13]), 0.85],
  [onMap([-15.6, 10.7]), 0.85],
  [onMap([-15.5, -14.6]), 0.9],
]
const { walls, solids } = guards(ground)
export const courtGuards = {
  walls: [...walls, ['railing', railing, depths.board, 1.05]] as [string, Vec2[], number, number][],
  solids: [
    ...winstanleySolids,
    ...solids,
    ...birches.map(([at], i): [string, Quad, number] => ['birch-' + i, post(at, 0.26), 3]),
    ['maple', post(maple, 0.7), 1.6],
    ...lamps.map((at, i): [string, Quad, number] => ['lamp-' + i, post(at, 0.16), 4]),
    ['bench', plot(bench.at, bench.yaw, 2, 0.5), 0.5],
  ] as [string, Quad, number][],
}
