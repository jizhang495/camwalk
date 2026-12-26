import type { Vec2 } from '../../geo'
import type { PlacePlan } from './places'
import { frameAt, type Frame } from './solidSpans'

// The villas of Doll's Close, 2 to 20 Maids' Causeway, in the frame of each mapped
// front: metres from its east end, then metres out to the street. This file holds no
// drawing code, because the route planner reads the walls and fences below.
// Fronts follow the map. Depths, wings and the walls between the villas follow the
// 2022 height survey of the Environment Agency, about 0.3 m either way.

export type Villa = {
  id: string
  /** Number of the front edge of the outline, and its two ends from the east. */
  edge: number
  a: Vec2
  b: Vec2
  w: number
  /** Depth of the front range. */
  deep: number
  /** Metres to the villa on the east, joined by a brick wall of this height with a low room behind it. */
  link?: { w: number; high: number; deep: number; door?: string }
}
const villa = (
  id: string,
  edge: number,
  a: Vec2,
  b: Vec2,
  deep: number,
  link?: Villa['link']
): Villa => ({ id, edge, a, b, w: Math.hypot(b[0] - a[0], b[1] - a[1]), deep, link })
export const villas = {
  four: villa('w137027734', 2, [694.5, -401.5], [683.2, -400.8], 10.9, { w: 3.11, high: 4.1, deep: 5 }),
  eight: villa('w137027738', 2, [708.8, -402.3], [697.6, -401.3], 5.6, { w: 2.4, high: 3.9, deep: 4.4, door: '#26352f' }),
  ten: villa('w137027731', 4, [722.7, -403.3], [711.2, -402.4], 5.6, { w: 2.5, high: 3.6, deep: 8.6 }),
  twelve: villa('w137027730', 2, [736.7, -403.6], [725.2, -402.8], 5.6, { w: 2.55, high: 3.6, deep: 8.6 }),
  fourteen: villa('w137027735', 6, [750.7, -405], [739.2, -404.1], 5.6, { w: 2.65, high: 3.6, deep: 2, door: '#2c3942' }),
  sixteen: villa('w137027724', 6, [764.8, -406.4], [753.3, -405.5], 5.5, { w: 3.11, high: 3.9, deep: 2.4, door: '#1f2b3a' }),
  eighteen: villa('w137027722', 2, [780, -407.3], [767.9, -406.2], 11.2),
}
/** Metres from the front of Nos 4 and 6 to the two chimney breasts on the west wall. */
export const breasts = [2.05, 8.1]
/** The wall between two villas stands back from their fronts. */
export const linkBack = 0.75
/** Front doors: half the width of the steps, their depth, and the floor above the ground at the door. */
export const doorSteps = { half: 0.96, out: 0.74, high: 0.6 }
export const frameOfFront = ({ a, b }: { a: Vec2; b: Vec2 }): Frame =>
  frameAt(a, Math.atan2(a[1] - b[1], b[0] - a[0]))

/** Causeway House, No 2. Its bay stands before the wall, and its garden lies behind dark timber rails. */
export const causeway = {
  id: 'w172310002',
  edge: 2,
  a: [680.6, -407.9] as Vec2,
  b: [673.2, -407.2] as Vec2,
  w: 7.43,
  deep: 7.25,
  bay: { x: 1.1, half: 0.84, front: 0.46, out: 0.58 },
  door: 4.72,
  rails: [
    [
      [-0.35, -0.4],
      [-0.35, 1.55],
      [3.7, 1.55],
    ],
    [
      [5.75, 0.02],
      [5.75, 1.5],
      [7.4, 1.5],
    ],
  ] as Vec2[][],
}
export const coach = { id: 'w137027725', edge: 0, a: [753.2, -381.3] as Vec2, b: [768, -382.4] as Vec2, deep: 7.05 }

/** The raised footway, w1558096022. Positions beside it are metres to the south of the mapped line. */
const [from, to]: Vec2[] = [
  [664.3, -410.7],
  [798.8, -420.9],
]
export const besideWay = (x: number, south: number): Vec2 => {
  const [dx, dz] = [to[0] - from[0], to[1] - from[1]],
    d = Math.hypot(dx, dz)
  return [x - (dz / d) * south, from[1] + ((x - from[0]) * dz) / dx + (dx / d) * south]
}
/** The gardens end at this distance behind the footway, and the railings stand on its road side. */
export const fenceLine = 1.95,
  railLine = -1.4
const doorOf = (v: Villa) => frameOfFront(v)(v.w / 2, 0)
export const all = Object.values(villas)
/** Gates stand open opposite the front doors. */
export const gardenGates = all.map((v) => besideWay(doorOf(v)[0] + 0.7, fenceLine))
export const gateHalf = 0.62
/** Lattice fences between the gates. Each piece ends at a post. */
export const lattice: Vec2[][] = (() => {
  const xs = [682.2, ...gardenGates.flatMap(([x]) => [x - gateHalf, x + gateHalf]), 787.6],
    south = besideWay(0, fenceLine)[0]
  return Array.from({ length: xs.length / 2 }, (_, i) => [
    besideWay(xs[2 * i] - south, fenceLine),
    besideWay(xs[2 * i + 1] - south, fenceLine),
  ])
})()
export const latticeHigh = 1.02
/** Cast-iron railings beside the road, with gaps where people cross. */
export const ironRails: Vec2[][] = [
  [679.5, 693.6],
  [699.4, 744.5],
  [748, 789.5],
].map(([a, b]) => [besideWay(a, railLine), besideWay(b, railLine)])
export const railHigh = 1.12

/** Low hedges between the front gardens, from the fence to the wall behind. */
export const hedges: Vec2[][] = all.slice(0, -1).map((v) => {
  const at = frameOfFront(v),
    [x, z] = at(-v.link!.w / 2, 0.6)
  return [besideWay(x + 0.5, fenceLine + 0.6), [x, z]]
})
/** Straight remains of the wall between No 20 and Fair Street, and the wall beside No 4. */
export const screens: { line: [Vec2, Vec2]; high: number }[] = [
  { line: [[780.3, -404.6], [788.5, -405.2]], high: 2.6 },
  { line: [[681, -401.4], [683.3, -401.6]], high: 2.6 },
]
/** Garden walls behind the villas. */
export const gardenWalls: { line: Vec2[]; high: number }[] = [
  { line: [[696.6, -396.3], [698.1, -378.8]], high: 1.9 },
  { line: [[710, -397.6], [710.9, -379.6]], high: 2.3 },
  { line: [[724.6, -393], [725.4, -380.6]], high: 1.8 },
  { line: [[738.3, -394.6], [738.9, -381.4]], high: 2.6 },
  { line: [[752, -402.4], [752.5, -388.4]], high: 2.3 },
  { line: [[766.6, -403.6], [767.6, -389.6]], high: 1.8 },
  { line: [[780.9, -396.2], [781.7, -384.2]], high: 2.5 },
]
/** Loose shrubs of the front gardens: map X, metres behind the fence, size and tint. */
export const shrubs: [x: number, back: number, size: number, tint: string][] = [
  [684.2, 1.1, 0.9, '#4f7038'],
  [686, 1.3, 0.75, '#6f8a45'],
  [691.6, 1.2, 0.85, '#5d7f45'],
  [693.8, 1.1, 0.7, '#7f9061'],
  [699.2, 1.1, 0.8, '#5d7f45'],
  [707.6, 1.2, 1.15, '#4f7038'],
  [709.2, 3.4, 1.1, '#5d7f45'],
  [712.6, 1.2, 1.25, '#6f8a45'],
  [714.2, 1.1, 0.8, '#8c9a55'],
  [721.6, 1.2, 0.9, '#5d7f45'],
  [726.6, 1.1, 1, '#4f7038'],
  [728.4, 1.0, 0.6, '#8d7fa8'],
  [734, 1.0, 0.6, '#8d7fa8'],
  [735.6, 1.2, 1, '#5d7f45'],
  [741, 1.1, 1.05, '#6f8a45'],
  [742.6, 1.2, 0.9, '#4f7038'],
  [748.6, 1.1, 0.85, '#5d7f45'],
  [755.4, 1.2, 0.8, '#7f9061'],
  [762.4, 1.1, 0.95, '#4f7038'],
  [769.6, 1.1, 0.7, '#6f8a45'],
  [777.8, 1.1, 0.85, '#5d7f45'],
  [785.8, 1.4, 1.1, '#4f7038'],
]
export const shrubAt = ([x, back]: readonly [number, number, ...unknown[]]) => besideWay(x, fenceLine + back)

const quad = (at: Frame, l: number, r: number, near: number, far: number): [Vec2, Vec2, Vec2, Vec2] => [
  at(l, near),
  at(r, near),
  at(r, far),
  at(l, far),
]
const house = frameOfFront(causeway),
  { x, half, front, out } = causeway.bay
export const walls: NonNullable<PlacePlan['walls']> = [
  ...lattice.map((line, i): [string, Vec2[], number, number] => ['lattice-' + i, line, 0.14, latticeHigh]),
  ...ironRails.map((line, i): [string, Vec2[], number, number] => ['rail-' + i, line, 0.12, railHigh]),
  ...hedges.map((line, i): [string, Vec2[], number, number] => ['hedge-' + i, line, 0.6, 1.25]),
  ...screens.map(({ line, high }, i): [string, Vec2[], number, number] => ['screen-' + i, line, 0.28, high]),
  ...gardenWalls.map(({ line, high }, i): [string, Vec2[], number, number] => ['garden-' + i, line, 0.24, high]),
  ...causeway.rails.map((line, i): [string, Vec2[], number, number] => [
    'timber-' + i,
    line.map(([u, v]) => house(u, v)),
    0.14,
    1.05,
  ]),
]
export const solids: NonNullable<PlacePlan['solids']> = [
  ...all.flatMap((v, i): NonNullable<PlacePlan['solids']> => {
    const at = frameOfFront(v),
      c = v.w / 2,
      { half, out, high } = doorSteps
    return [
      ['steps-' + i, quad(at, c - half, c + half, out, -0.05), high],
      ...(v.link
        ? [['link-' + i, quad(at, -v.link.w, 0, -linkBack, -linkBack - v.link.deep), v.link.high]]
        : []),
    ] as NonNullable<PlacePlan['solids']>
  }),
  ...breasts.map((d, i): NonNullable<PlacePlan['solids']>[number] => {
    const at = frameOfFront(villas.four)
    return ['breast-' + i, quad(at, villas.four.w - 0.05, villas.four.w + 0.39, 0.79 - d, -0.79 - d), 11]
  }),
  ['bay', [house(x - half, 0), house(x - front, out), house(x + front, out), house(x + half, 0)], 5.8],
  ...shrubs
    .filter(([, , size]) => size > 0.94)
    .map((s, i): NonNullable<PlacePlan['solids']>[number] => {
      const [u, v] = shrubAt(s),
        r = 0.42 * s[2]
      return ['shrub-' + i, [[u - r, v - r], [u + r, v - r], [u + r, v + r], [u - r, v + r]], 0.95 * s[2]]
    }),
]
