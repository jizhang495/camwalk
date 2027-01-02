import type { Vec2 } from '../../../../geo'
import { solids } from '../../laidStreet'
import type { PlacePlan } from '../../places'

// +X along the lodge, into Cambridge Business Park. +Z towards Byron House.
export const yaw = -Math.atan2(13, 16.5)
export const at = (x: number, z: number): Vec2 => [
  2203.8 + x * Math.cos(yaw) + z * Math.sin(yaw),
  -2924.6 - x * Math.sin(yaw) + z * Math.cos(yaw),
]
// Byron's long elevation is turned slightly relative to the entrance road.
// Its south corner is the origin, +X along the short end beside the guideway.
export const byronYaw = Math.atan2(35.6, -49.9)
export const end = (x: number, z: number): Vec2 => [
  2176.8 + x * Math.cos(byronYaw) + z * Math.sin(byronYaw),
  -2832.2 - x * Math.sin(byronYaw) + z * Math.cos(byronYaw),
]

export const stone = [at(-1.2, -1.9), at(-6.22, 4.59), at(-8.46, 8), at(-9.65, 11.93)]
export const height = [3.3, 3.3, 2.65, 2.1]
export const robinson = [at(-9.8, -61.5), at(-9.7, -55), at(-9.5, -46.6), at(-9.4, -36.86)]
export const bank = [end(-20, -5.8), end(-12, -6.6), end(-4, -6.7), end(7, -7.8), end(15, -8.7), end(23, -9.1)]
export const lowWall = [at(-4.8, -24.1), at(-8.5, -28.7), at(-11.4, -34.7)]
export const turn = at(-17.6, -22.6)
export const board = [at(-16.92, -22.88), at(-18.28, -22.32)]
export const signals: [Vec2, number][] = [
  [at(-8.4, -21.5), yaw - Math.PI + 0.63],
  [at(-16.6, -19.85), yaw - Math.PI + 0.53],
  [at(-17.6, -18.5), yaw - Math.PI + 0.16],
  [at(-9.5, -0.95), yaw + Math.PI / 2],
  [at(-13.7, 6.5), yaw + Math.PI],
  [at(-4.1, -18.96), yaw + Math.PI / 2],
]
export const lamps: [Vec2, number, number][] = [
  [at(-12.57, -27.4), yaw - Math.PI / 2, 6.2],
  [at(-4.2, -8.9), yaw + Math.PI, 6.55],
  [at(18.1, -8.27), yaw + Math.PI, 6.3],
  [at(19.85, -18.18), yaw, 6.3],
  [end(-8.2, 5.5), byronYaw - Math.PI / 2, 7.15],
]
export const markers = [at(-17.91, -23.32), at(-16.97, -16.93)]
export const screen = [-5.11, -2.2, 3.71, 9.49, 12.55]
export const forecourt = [at(47.8, -1.28), at(47.8, 0.43)]
export const directory = at(47.5, -3.21)
export const verge = [at(-3.92, -24.52), at(3.3, -23.14), at(12.75, -22.84), at(23.2, -22.4), at(30.6, -22.5)]
export const cars = [
  { at: at(24, 1.75), yaw: yaw - Math.PI / 2, paint: 2 },
  { at: at(29.2, 1.75), yaw: yaw + Math.PI / 2, paint: 3 },
]
// The signal island and toucan crossing share a flush approach across
// the slip road and both arms of the Cambridge Park entrance.
const approaches = ['w993676860', 'w366933816', 'w993676858']

export default {
  bounds: [2126, -2981, 2245, -2804],
  ways: approaches,
  unraised: approaches,
  homes: ['w70520874', 'w62319111', 'w62319117', 'w62319106'],
  trees: [
    [...at(-7.5, -65.43), 8.7, 6.4],
    [...at(3.28, -69.74), 8.8, 6.1],
    [...at(13.22, -69.49), 7.7, 5.7],
    [...at(-8.7, -36.4), 6.95, 4.12, 'Betula'],
    [...at(-8.53, -58.81), 8.65, 4.42, 'Betula'],
    [...at(-7.1, -32.6), 5.8, 4.8],
    [...at(-1.2, -26.8), 7.7, 5.0],
    [...at(4.5, -24), 7.5, 5.7],
    [...at(14.3, -24.7), 6.1, 4.9],
    [...at(23.5, -25.4), 8.4, 6.2],
    // The avenue behind the paths continues past the two service drives.
    // North East Cambridge Townscape Strategy (2021), p. 54.
    [...at(30.1, -20.59), 9.7, 6.2],
    [...at(35.5, -19.18), 9.64, 5.2],
    [...at(46.8, -20.54), 10.1, 6.4],
    [...at(54.32, -21.03), 8.97, 5.9],
    [...at(61.74, -19.23), 10.65, 6.4],
    [...at(69.1, -19.4), 10.71, 6.6],
    [...at(77.2, -19.7), 9.95, 6.7],
    [...at(85.5, -18.9), 10.2, 6.8],
    [...at(94.2, -18.34), 9.9, 6.7],
    [...at(103.58, -17.51), 10.1, 6.8],
    [...at(112.81, -16.7), 9.58, 6.2],
    [...at(73.14, -3.15), 10.3, 6.8],
    [...at(81.65, -3.36), 9.8, 6.3],
    [...at(90.4, -2.89), 10.24, 6.48],
    [...at(99.33, -2.73), 10.05, 6.76],
    [...at(-4.6, 13.7), 10.7, 6.85],
    [...at(-5.3, 20.1), 8.1, 5.7],
    [...at(1.5, 12.1), 8.7, 6.2],
    [...at(21, 2.7), 7.4, 5.5],
    [...at(35.77, -1.71), 9.46, 5.93],
    [...at(39.58, -5.65), 7.68, 4.5],
    [...end(-17.7, -2.1), 9.65, 7.3],
    [...end(14.5, -3.4), 8.65, 6.3],
    [...end(21.9, -3.6), 10.35, 7.0],
  ],
  walls: [
    ...stone
      .slice(1)
      .map((p, i): [string, Vec2[], number, number] => [
        'wall-' + i,
        [stone[i], p],
        0.52,
        (height[i] + height[i + 1]) / 2,
      ]),
    ['wall-north', lowWall, 0.34, 1.12],
    ['robinson', robinson, 1.68, 1.86],
    ['forecourt', forecourt, 1.26, 1.41],
    ['avenue', verge, 1.69, 1.21],
    ['byron', bank, 1.47, 1.55],
  ],
  solids: [
    ...solids.cars(cars),
    ...solids.posts('screen', [...screen.map((z) => at(48.24, z)), at(51.17, screen[0])], 0.15, 8.61),
    ...solids.posts('directory', [directory], 0.93, 1.95),
    ...solids.posts(
      'signal',
      signals.map(([p]) => p),
      0.12,
      3.8
    ),
    ...solids.posts(
      'lamp',
      lamps.map(([p]) => p),
      0.16,
      7.15
    ),
    ...solids.posts('turn', board, 0.1, 3.25),
    ...solids.posts('marker', markers, 0.31, 1.09),
  ],
} satisfies PlacePlan
