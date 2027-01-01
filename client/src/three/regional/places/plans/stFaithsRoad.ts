import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { guards, parked, plot, type Yard } from '../../yardPlan'

// St Faith's school site plan, page 8. The four entrances are on separate
// mapped drives. Their centre lines remain clear, as does w1113730543.
// https://www.stfaiths.co.uk/wp-content/uploads/2025/06/Activities-Booklet-2024-2025-Summer-Update.pdf
export const houseYaw = Math.atan2(-15.4, -2.8)
export const house = frameAt([359.1, 1601.1], houseYaw)
export const prepYaw = Math.atan2(-20.4, -5.6)
export const prep = frameAt([314.7, 1778.6], prepYaw)
const h = house

// The ornamental gates stand beyond the last node of w151769620.
// The short gate on the right turns in, leaving a pedestrian opening.
export const scrolls: Vec2[][] = [
  [h(4.18, 21.18), h(6.66, 18.38)],
  [h(6.66, 18.38), h(8.22, 18.38)],
  [h(8.22, 18.38), h(10.23, 18.38)],
  [h(10.23, 18.38), h(12.24, 18.38)],
  [h(13.96, 17.09), h(13.96, 18.38)],
  [h(13.96, 18.38), h(16.66, 21.23)],
]
export const notices = [h(6.64, 21.68), h(13.71, 21.75)]
export const mapSign = h(18.47, 1.96)
const head = frameAt([298, 1678.6], Math.atan2(-41, -14.3))
const fir = frameAt([279, 1725.9], Math.atan2(-12.6, -4.3))
const south = frameAt([262.9, 1763.4], Math.atan2(-44.2, -15.9))
export const drives = [
  { at: head, depth: 12.58, yaw: Math.atan2(-41, -14.3) },
  { at: fir, depth: 13.2, yaw: Math.atan2(-12.6, -4.3) },
  { at: south, depth: 14.45, yaw: Math.atan2(-44.2, -15.9) },
]
// Both iron leaves fold inside each drive. Keep over 2.6 m clear.
export const leaves: Vec2[][] = drives.flatMap(({ at, depth }) =>
  [-1, 1].map((s) => [at(1.9 * s, -depth), at(1.45 * s, -depth - 1.76)])
)
export const field: Vec2[] = [h(17.28, 24.45), head(-10.61, -8.1)]
const board = '#9c9e99'
export const grounds: Yard = {
  edges: [
    {
      kind: 'palings',
      line: [h(-6.74, -3.54), h(-6.74, 22.74), h(4.18, 24.28), h(4.18, 21.18)],
      height: 1.86,
      tint: '#494c4d',
    },
    { kind: 'palings', line: [h(16.66, 21.23), field[0]], height: 1.88, tint: '#48484b' },
    { kind: 'hedge', line: field, height: 1.33, depth: 1.01, tint: '#4b6638' },
    { kind: 'palings', line: [field[1], head(-1.96, -8.1), head(-1.96, -12.58)], height: 1.85, tint: board },
    {
      kind: 'palings',
      line: [head(1.96, -12.58), head(1.96, -8.1), head(16, -8.1), fir(-1.96, -8.1), fir(-1.96, -13.2)],
      height: 1.85,
      tint: board,
    },
    {
      kind: 'palings',
      line: [fir(1.96, -13.2), fir(1.96, -8.1), south(-10.81, -8.1)],
      height: 1.85,
      tint: board,
    },
    { kind: 'palings', line: [south(-10.81, -8.1), south(-1.96, -8.1)], height: 1.96, tint: '#bc965b' },
    { kind: 'palings', line: [south(-1.96, -8.1), south(-1.96, -14.45)], height: 1.88, tint: board },
    {
      kind: 'palings',
      line: [south(1.96, -14.45), south(1.96, -8.1), south(26.47, -8.1)],
      height: 1.96,
      tint: board,
    },
    { kind: 'hedge', line: [h(-5.71, 1.73), h(-5.71, 20.53)], height: 2.41, depth: 1.17, tint: '#384e2f' },
    { kind: 'hedge', line: [h(15.26, 4.71), h(14.38, 15.25)], height: 0.79, depth: 0.58, tint: '#4e6c3a' },
    {
      kind: 'hedge',
      line: [head(-9.15, -6.92), head(-3.7, -6.84)],
      height: 0.86,
      depth: 0.77,
      tint: '#476337',
    },
    {
      kind: 'hedge',
      line: [head(5.78, -6.75), head(14.38, -6.72)],
      height: 0.82,
      depth: 0.83,
      tint: '#435d36',
    },
  ],
  shrubs: [
    [...h(5.64, 22.19), 1.19, '#456338'],
    [...h(6.45, 20.12), 1.03, '#5e782e'],
    [...h(14.53, 20.3), 1.253, '#5f7c36'],
    [...h(4.6, 23.19), 0.76, '#577436'],
    [...h(3.59, 23.54), 0.88, '#597938'],
    [...h(3.1, 23.22), 0.82, '#475d38'],
    [...h(15.38, 20.93), 0.81, '#73843d'],
    [...h(16.48, 22.89), 0.89, '#4a752e'],
    [...h(17.22, 1.26), 0.84, '#4d6333'],
    [...h(18.38, 1.05), 0.75, '#809541'],
    [...h(19.38, 1.16), 0.69, '#576535'],
    [...head(-2.88, -15.84), 2.68, '#547744'],
    [...head(3.47, -16.48), 2.43, '#36502c'],
    [...head(2.74, -7.47), 1.86, '#446542'],
    [...head(3.49, -7.31), 1.13, '#65804d'],
    [...fir(-3.81, -6.91), 0.87, '#617535'],
    [...south(6.95, -7.1), 0.88, '#486133'],
  ],
  cars: [parked(h(1.21, 2.91), h(3.94, 3.12), 6)],
}
const { walls, solids } = guards(grounds)
export default {
  bounds: [260, 1588, 365, 1798],
  homes: ['w151769611', 'w135510564'],
  walls: [
    ...walls,
    ...scrolls.map((line, i): NonNullable<PlacePlan['walls']>[number] => ['iron-' + i, line, 0.124, 2.42]),
    ...leaves.map((line, i): NonNullable<PlacePlan['walls']>[number] => ['leaf-' + i, line, 0.107, 2.13]),
  ],
  solids: [
    ...solids,
    ['bay', plot(h(15.961, -2.4), houseYaw, 0.631, 2.98), 6.74],
    ['gate-sign', plot(notices[0], houseYaw, 0.7, 0.113), 1.62],
    ['side-sign', plot(notices[1], houseYaw, 0.7, 0.113), 1.62],
    ['directory', plot(mapSign, houseYaw, 0.71, 0.125), 1.84],
    ['board', plot(head(2.04, -5.96), 0, 0.41, 0.35), 1.11],
  ],
  trees: [
    [...h(-3.53, 1.39), 10.8, 6.83],
    [...h(-3.84, 10.39), 15.82, 10.83],
    [...h(-1.65, 21.83), 14.8, 11.56],
    [...h(4.47, 18.39), 13.21, 10.15],
    [...h(14.73, 14.98), 12.73, 10.47],
    [...h(20.6, 2.3), 9.51, 7.84],
    [...h(25.68, 18.5), 11.81, 9.46],
    [...h(22.19, 24.21), 9.41, 6.82],
    [...h(41.82, 27.33), 11.97, 8.83],
    [...h(56.81, 30.64), 9.6, 7.54],
    [...h(68.45, 32.61), 14.49, 11.64],
    [...head(-3.9, -6.91), 13.94, 10.63],
    [...head(-3.48, -14.81), 10.91, 8.27],
    [...head(3.67, -10.21), 13.17, 8.91],
    [...head(6.78, -24.98), 14.7, 12.78],
    [...head(-5.62, -31.31), 11.84, 9.74],
    [...head(12.42, -10.2), 14.22, 11.41],
    [...head(21.16, -10.61), 11.94, 9.46],
    [...fir(-11.48, -10.4), 11.55, 9.54],
    [...fir(-4.88, -10.76), 14.12, 10.43],
    [...fir(7.81, -9.44), 12.49, 9.52],
    [...fir(19.2, -9.53), 12.31, 9.79],
    [...south(-8.22, -12.84), 11.7, 9.36],
    [...south(-4.46, -15.32), 12.93, 10.51],
    [...south(3.79, -7.18), 14.78, 10.64],
    [...south(8.95, -13.51), 13.84, 10.96],
    [...south(19.6, -9.83), 15.22, 13.15],
    [...south(-5.66, -39.13), 12.59, 9.35],
    [...south(15.26, -43.19), 10.83, 8.06],
  ],
} satisfies PlacePlan
