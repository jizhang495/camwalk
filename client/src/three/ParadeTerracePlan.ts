import type { Vec2 } from '../geo'

// The public door numbered 4 is in the white range south of the blind.
// Keep the shoppers turning by the narrow window clear of the first chair.
const wall = Math.atan2(-8.6, -0.82)
const north = Math.atan2(1, 2.76 / 15.31)
const south = Math.atan2(1, 1.1 / 20.34)

function offset([x, z]: Vec2, yaw: number, u: number, v: number): Vec2 {
  return [x + u * Math.cos(yaw) + v * Math.sin(yaw), z - u * Math.sin(yaw) + v * Math.cos(yaw)]
}

export const kettleTerrace = [5.9, 7.38].flatMap((u, i) =>
  [-1, 0, 1].map((side) => ({
    pos: offset([10.33, -16.1], wall, u + side * 0.495, 0.665),
    yaw: wall + side * (i ? 0.042 : -0.079),
    side,
  }))
)

// n578793698 lands just inside No. 5. Use the setts below the east kerb
// of w3993048. Along the narrowed carriageway turn the stands lengthwise,
// outside the 1.6 m bend in the southbound cycle route.
export const paradeStands: { pos: Vec2; yaw: number; seed: number; pair: boolean }[] = [
  { pos: [8.5, -19.37], yaw: north, seed: 4, pair: false },
  { pos: [8.12, -17.27], yaw: north, seed: 3, pair: true },
  { pos: [7.71, -15.17], yaw: north, seed: 16, pair: false },
  // Leave a crossing to the shops at the second King’s Parade arrival.
  { pos: [7.27, -11.55], yaw: south, seed: 11, pair: false },
]

export const paradeTerraceFurniture = [
  ...kettleTerrace.map(({ pos, side }) => ({
    pos,
    r: side ? 0.235 : 0.265,
    h: side ? 0.84 : 0.74,
    routePad: 0.4,
  })),
  ...paradeStands.flatMap(({ pos, yaw, pair }) =>
    [-0.615, -0.205, 0.205, 0.615].map((u) => ({
      pos: offset(pos, yaw, u, pair ? 0 : 0.1),
      r: pair ? 0.33 : 0.24,
      h: 1.01,
      routePad: 0.4,
    }))
  ),
]
