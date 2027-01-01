import type { Vec2 } from '../../../../geo'
import { boxAt } from '../../laidStreet'
import type { PlacePlan } from '../../places'

// Garden of the Cambridge Union between the Round Church and Pearce Hostel, and the
// yard behind it. Read from:
//   https://commons.wikimedia.org/wiki/File:The_Orator_garden_-_geograph.org.uk_-_8164116.jpg
//     (10 May 2025), path, fountain, chairs, pergola and signs
//   https://commons.wikimedia.org/wiki/File:The_Cambridge_Union_Building.jpg (22 August 2015),
//     lawns, rope-top edging, gravel along the church and the path along the front
//   https://www.geograph.org.uk/photo/4421164, tiles of the path and the wall of the hostel
//   https://www.geograph.org.uk/photo/6950195 and 7865646 (1 September 2021 and 28 July 2023), the yard
//   https://cambsedition.co.uk/food-drink/cambridge-food-news-september26/
//     Bartlomiej Fajer, 14 May 2025, the sign, lights and pots. The accompanying
//     report describes bench backs added in the subsequent garden refit.
// Distances are scaled from the two gables. The chairs were moved about, so their places are estimates.

/** Metres along the path from its bend towards the door, then to its right. */
const start: Vec2 = [116, -492],
  u = -0.6452,
  w = 0.764
export const walk = (along: number, right: number): Vec2 => [
  start[0] - u * along + w * right,
  start[1] - w * along - u * right,
]
export const walkYaw = Math.atan2(w, -u)
export const wide = { middle: 0.68, edge: 1.42, end: 16.4 }
/** The path along the front to the door in the corner of the wing. */
export const frontPath: Vec2[] = [
  [124.55, -504.9],
  [114.6, -507.05],
  [106.9, -508.2],
]
/** Gravel beside the east wall of the church. */
export const gravel: Vec2[] = [
  [114.5, -491.85],
  [105.5, -508.6],
  [107.5, -508.9],
  [115.3, -494.2],
]
export const wallLine: Vec2[] = [
  [107.6, -476.15],
  [131.9, -495.05],
  [134.9, -497.4],
]
export const pergola = { at: walk(5.1, 4), long: 4.6, wide: 3.1, high: 2.42 }
export const terrace: Vec2[] = [walk(1.3, 1.95), walk(8.2, 1.95), walk(8.2, 5.75), walk(1.3, 5.75)]
export const fountain = walk(10.8, -6)
export const pole = walk(3.6, -2.35)
export const farPole = walk(9.6, -9.2)
export const urns: Vec2[] = [walk(0.75, 2.35), walk(0.6, 5.9), walk(-0.55, 6.1), walk(-0.5, -2.3)]
/** Glass tables with four deep wicker chairs each. */
export const sets = [
  { at: walk(5.8, -4.7), yaw: walkYaw + 0.2 },
  { at: walk(9.3, -3.5), yaw: walkYaw - 0.12 },
  { at: walk(8.4, -7.5), yaw: walkYaw + 0.5 },
]
/** Timber table with benches. */
export const picnic = [{ at: walk(5.5, -8.5), yaw: 0.35 }]
export const shrubs: [x: number, z: number, size: number][] = [
  [...walk(9.6, 6.6), 1.5],
  [...walk(11.4, 6.2), 1.9],
  [...walk(13, 5.5), 1.4],
  [...walk(2.6, 7.4), 1.3],
  [...walk(-1.6, 7), 1.6],
  [...walk(-3.6, 6.2), 1.2],
  [...walk(-5.2, 7.6), 1.7],
]

// ---- The yard towards Park Street
export const yard: Vec2[] = [
  [161.85, -530.95],
  [149.95, -522.65],
  [147.75, -526.3],
  [144, -526.6],
  [136.7, -521.8],
  [133.6, -526.35],
  [131.7, -528.3],
  [154.3, -544.75],
  [156.2, -542.4],
  [161.3, -542.75],
  [163.7, -542.6],
  [170.3, -532],
  [167.6, -530.5],
]
/** Paving before the low house, up to the pavement of Park Street. */
export const yardFlags: Vec2[] = [
  [162.1, -530.7],
  [168.9, -518.95],
  [174.6, -521.6],
  [170.35, -532],
  [167.6, -530.6],
]
/** Four cars with their noses to the house. */
export const cars = [0, 1, 2, 3].map((i) => ({
  at: [153.5 + i * 2.32, -528.25 - i * 1.62] as Vec2,
  yaw: Math.atan2(-0.82, 0.572),
  paint: [3, 0, 1, 1][i],
}))

export const barrier: Vec2[] = [
  [150.4, -524.5],
  [148.5, -527.1],
]

type Solid = NonNullable<PlacePlan['solids']>[number]
const box = (name: string, at: Vec2, yaw: number, long: number, deep: number, high: number): Solid => [
  name,
  boxAt(at, yaw, long, deep),
  high,
]
const inside = ([x, z]: Vec2, yaw: number, p: number, q: number): Vec2 => [
  x + p * Math.cos(yaw) + q * Math.sin(yaw),
  z - p * Math.sin(yaw) + q * Math.cos(yaw),
]
export const posts = [-1, 1].flatMap((s) =>
  [-1, 0, 1].map((t) => inside(pergola.at, walkYaw, (t * pergola.long) / 2, (s * pergola.wide) / 2))
)
export default {
  bounds: [102, -546, 176, -474],
  walls: [
    ['hostel', wallLine, 0.34, 1.75],
    ['barrier', barrier, 0.08, 1.02],
  ],
  solids: [
    ...posts.map((p, i) => box('post-' + i, p, walkYaw, 0.16, 0.16, 2.4)),
    box('table', pergola.at, walkYaw, 3.6, 2, 0.9),
    box('board', inside(pergola.at, walkYaw, -pergola.long / 2 - 0.06, 0.2), walkYaw, 0.1, 1.34, 2.4),
    box('fountain', fountain, 0, 1.5, 1.5, 1.6),
    box('pole', pole, 0, 0.12, 0.12, 3.6),
    box('far-pole', farPole, 0, 0.12, 0.12, 3.6),
    ...urns.map((p, i) => box('urn-' + i, p, walkYaw, 0.6, 0.6, 1.2)),
    ...sets.map(({ at, yaw }, i) => box('set-' + i, at, yaw, 2.5, 2, 0.95)),
    ...picnic.map(({ at, yaw }, i) => box('picnic-' + i, at, yaw, 1.8, 1.5, 0.9)),
    ...shrubs.map(([x, z, size], i) => box('shrub-' + i, [x, z], 0, size * 0.8, size * 0.8, size * 0.9)),
    ...cars.map(({ at, yaw }, i) => box('car-' + i, at, yaw, 4.3, 1.8, 1.45)),
  ],
} satisfies PlacePlan
