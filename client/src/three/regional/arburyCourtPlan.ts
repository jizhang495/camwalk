import type { Vec2 } from '../../geo'

// Origin at the court end of w1044450255. U runs across the pavement
// towards the eastern shops, V along it towards the bakery. Each tuple
// specifies a ground-floor corner in metres, clockwise from outside.
export const yaw = -0.3
const c = Math.cos(yaw),
  s = Math.sin(yaw)
export const at = (u: number, v: number): Vec2 => [711 + c * u + s * v, -2307.9 - s * u + c * v]

export const slab = 3.107
export const upper = 11.895
export const south = 8.936
export const westLine = -1.454
export const eastLine = 23.681
export const endLine = 20.046

// The flats bridge the routes from the car park and service yards.
// Use these same rings for the shops, including the returns beside the
// passages. The three gaps correspond to the footways in the 2026 survey.
export const westShop: Vec2[] = [
  [-13.53, -10.57],
  [-13.54, -5.55],
  [-10.29, -5.51],
  [-10.29, -4.268],
  [westLine, -4.268],
  [westLine, -10.53],
]
export const westRow: Vec2[] = [
  [-10.31, 6.037],
  [-15.107, 5.986],
  [-15.122, 12.22],
  [-13.49, 12.23],
  [-13.5, 21.34],
  [-10.46, 21.34],
  [-10.46, 32.46],
  [-2.41, 32.46],
  [-2.41, endLine],
  [westLine, endLine],
  [westLine, 4.24],
  [-10.31, 4.24],
]
export const southRow: Vec2[] = [
  [-2.41, endLine],
  [-2.42, 35.5],
  [26.75, 35.38],
  [26.71, 28.48],
  [26.927, 28.48],
  [26.927, endLine],
]
export const eastRow: Vec2[] = [
  [eastLine, -25.18],
  [eastLine, 2.871],
  [32.96, 2.99],
  [44.63, 2.84],
  [44.45, -25.16],
]
export const eastShop: Vec2[] = [
  [eastLine, 5.527],
  [eastLine, 16.591],
  [29.251, 16.591],
  [29.251, 28.48],
  [38.85, 28.49],
  [38.85, 27.13],
  [46.19, 27.16],
  [46.16, 5.08],
  [32.97, 5.4],
]

export const posts: Vec2[] = [
  ...[-10.341, -4.517, -1.028, 4.243, 10.59, 16.413].map((v): Vec2 => [-0.173, v]),
  [-9.73, -1.028],
  ...[-0.071, 4.188, 10.252, 16.372, 21.887].map((u): Vec2 => [u, 18.924]),
  ...[-24.998, -19.424, -13.797, -8.006, -2.339, 2.753].map((v): Vec2 => [22.549, v]),
  [23.093, 5.711],
  [23.093, 11.025],
  [23.093, 16.32],
]

const map = (outline: Vec2[]) => outline.flatMap(([x, z]) => at(x, z))
const roof = (l: number, r: number, a: number, b: number) =>
  map([
    [l, a],
    [l, b],
    [r, b],
    [r, a],
  ])

// Limits of the upper storeys. The outer ends of the two long wings
// stand a storey higher than the southern return.
export const bars: [left: number, right: number, back: number, front: number, top: number][] = [
  [-10.35, -0.04, -10.53, 18.63, upper],
  [-10.35, 22.899, 18.63, 28.48, south],
  [22.31, 32.96, -25.18, 5.461, upper],
  [22.899, 32.96, 5.461, 28.48, south],
]

export const arburyCourtWalls = {
  corners: 29,
  parts: [westShop, westRow, southRow, eastRow, eastShop].map(map),
  columns: [0.253, ...map(posts)],
  above: bars.map(([l, r, a, b, h]): [number, number, number[]] => [slab, h, roof(l, r, a, b)]),
}
