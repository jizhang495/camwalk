import type { Vec2 } from '../../geo'
import { street } from './bridgeWestPlan'
import { boxAt } from './laidStreet'

// The open quay beside Magdalene Bridge and the square of 1989 behind it.
// Figures only: the place plan and the painter read them. Read from
// https://www.geograph.org.uk/photo/6024715 (12 January 2019), quay and punts from the far bank
// https://www.geograph.org.uk/photo/744001 (22 March 2008), quay from the bridge
// https://www.geograph.org.uk/photo/3854449 (27 October 2013), brick and stone of the square
// https://www.geograph.org.uk/photo/2329635 (24 March 2011), cycles and trees with guards
// https://www.geograph.org.uk/photo/5224718 (18 June 2016), kiosk beside the archway
// https://commons.wikimedia.org/wiki/File:Quayside,_Cambridge,_England_-_DSCF2205.JPG (25 June 2011), railing by the bridge
// The three trees follow the 2022 lidar surface. Places of the cycles, seats,
// tables and boats are estimates.

/** Mapped edge of the river: metres from the bridge, then metres inland. */
const start: Vec2 = [-56.6, -649.4],
  turn: Vec2 = [-33.1, -674.9],
  end: Vec2 = [-21.6, -686.8]
const first = Math.hypot(turn[0] - start[0], turn[1] - start[1])
export function quay(s: number, d: number): Vec2 {
  const [a, b, t] = s < first ? [start, turn, s] : [turn, end, s - first],
    l = Math.hypot(b[0] - a[0], b[1] - a[1]),
    [u, v] = [(b[0] - a[0]) / l, (b[1] - a[1]) / l]
  return [a[0] + u * t - v * d, a[1] + v * t + u * d]
}
/** Local X along the river, away from the bridge. Local -Z looks inland. */
export const along = Math.atan2(-(turn[1] - start[1]), turn[0] - start[0])
/** Line of the river wall, and the part of it with a railing. */
export const wall: Vec2[] = [quay(1.4, 0.2), quay(first, 0.2), quay(45.6, 0.2)]
export const rail: Vec2[] = [quay(1.6, 0.25), quay(8.6, 0.25)]
export const stepRail: Vec2[] = [quay(37.2, 0.25), quay(41.4, 0.25)]

/** Front of the square, where the two sides of the archway stand: from its left end as one looks at it. */
const [far, near]: Vec2[] = [
  [-3.6, -680.4],
  [-8.3, -664.6],
]
const wide = Math.hypot(near[0] - far[0], near[1] - far[1]),
  [fu, fv] = [(near[0] - far[0]) / wide, (near[1] - far[1]) / wide]
/** Metres from the left end of that front, then out into the square. */
export const square = (s: number, out: number): Vec2 => [
  far[0] + fu * s - fv * out,
  far[1] + fv * s + fu * out,
]
export const squareYaw = Math.atan2(-fv, fu)

/** Everything that is paved, up to the pavement of Bridge Street. */
export const ground: Vec2[] = [
  [-54.4, -648.2],
  start,
  turn,
  end,
  far,
  near,
  [-23.2, -668.6],
  [-44.8, -647.8],
  [-37, -639.5],
  [-32.3, -634.3],
  street.at(15.2, -4.85),
  street.at(0.2, -4.6),
]
/** Dark setts along the river. */
export const setts: Vec2[] = [quay(9, 0.4), quay(first, 0.4), quay(45.5, 0.4), quay(45.5, 4.3), quay(first, 4.3), quay(9, 4.3)]
/** Brick along the fronts, from the white corner to the square. */
export const brickWalk: Vec2[] = [quay(9.6, 4.7), quay(first - 1.5, 4.7), quay(first - 1.5, 11), quay(9.6, 9.6)]
/** Convex outline that the brick panels of the square fill. */
export const panels: Vec2[] = [
  [-8.75, -665],
  [-4.2, -680.1],
  [-17.4, -684.7],
  quay(first + 0.2, 4.7),
  [-24.2, -668.9],
]

// ---- Furniture
export const trees: [x: number, z: number, height: number, crown: number][] = [
  [...quay(12.2, 3.3), 8, 5.6],
  [...quay(20.4, 2.3), 6.2, 4.2],
  [...quay(27.4, 3.2), 5.6, 3.8],
]
/** Hoops square to the river, with their bicycles. */
export const hoops = [5.4, 7.2, 9, 14.3, 23, 24.8, 30, 31.8].map((s, i) => ({
  at: quay(s, 1.75),
  yaw: along + Math.PI / 2,
  bikes: [2, 1, 2, 2, 1, 2, 2, 1][i],
}))
/** Stone blocks for a rest, black bins, and the map of the city. */
export const seats: Vec2[] = [quay(34.4, 2.6), quay(37.6, 2.6)]
export const bins: Vec2[] = [quay(10.6, 3.9), quay(25.9, 3.9), square(1.2, 13)]
export const totem = { at: quay(7.4, 4.3), yaw: along + 0.5 }
export const kiosk = { at: [-40, -638.9] as Vec2, yaw: street.yaw(12) }
/** Ribbed posts between the quay and the pavement of the street. */
export const posts: Vec2[] = [
  [-49.7, -643.4],
  [-48.1, -641.8],
  [-46.5, -640.2],
]
/** Tables of the restaurants, clear of the mapped paths. */
export const tables: { at: Vec2; yaw: number; open: boolean }[] = [
  ...[2.2, 5, 9.8].map((t, i) => ({ at: beside([-23.2, -668.6], near, t + 1, 2), yaw: i, open: i === 1 })),
  ...[3.6, 8.4].map((t, i) => ({ at: beside([-23.2, -668.6], near, t + 1, 4.5), yaw: i + 2, open: false })),
  ...[4, 7, 10.4].map((t, i) => ({ at: beside([-21, -686.5], far, t + 2.6, 2.1), yaw: i + 1, open: i === 2 })),
]
/** Metres along a wall and out from it, towards the middle of the square. */
function beside([x, z]: Vec2, [X, Z]: Vec2, t: number, out: number): Vec2 {
  const l = Math.hypot(X - x, Z - z),
    [u, v] = [(X - x) / l, (Z - z) / l]
  const [mx, mz] = [-17, -675.5],
    s = Math.sign(-v * (mx - x) + u * (mz - z))
  return [x + u * t - v * out * s, z + v * t + u * out * s]
}

/** Landing stage below the wall, and the hut of the punt hire on it. */
export const stage = { from: 5, to: 36, level: 0.34, deep: 1.5 }
export const hut = { s: 32.6, w: 3.4, d: 1.45 }
/** Moored punts: middle, turn from the line of the river. */
export const punts: { at: Vec2; yaw: number; tint: number }[] = [
  ...Array.from({ length: 13 }, (_, i) => ({
    at: quay(7.2 + i * 1.14, -5.75 - ((i * 7) % 5) * 0.12),
    yaw: along + Math.PI / 2 + (((i * 5) % 7) - 3) * 0.008,
    tint: i,
  })),
  ...[0, 1, 2].map((i) => ({ at: quay(27.6 + i * 0.5, -2.3 - i * 1.12), yaw: along + 0.015 * i, tint: i + 4 })),
]
export const post = (p: Vec2, size: number) => boxAt(p, 0, size, size)
