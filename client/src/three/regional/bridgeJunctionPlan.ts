import type { Vec2 } from '../../geo'
import { behind, boxAt, corner, edge, ruler, type Offsets, type Pavement } from './laidStreet'

// Bridge Street from Portugal Place to the Round Church, and the setts at the
// mouth of St John's Street. Figures only: the place plan and the painter read
// them. Fronts and walls are measured, the kerbs are read from photographs.

export const bridge = ruler([
  [27.1, -550.3],
  [44, -526.7],
  [67.1, -496.7],
])
const church = ruler([
  [67.1, -496.7],
  [70.6, -499.6],
  [77.1, -503.8],
  [85.2, -509.8],
])
/** Bridge Street beyond the junction, which the centre draws. */
const south = ruler([
  [69.8, -490.9],
  [73.4, -487.9],
  [78.3, -482.7],
])
const flat = (d: number): Offsets => [
  [0, d],
  [200, d],
]

/** Metres to the right of the mapped line, which runs from Portugal Place to the church. */
export const kerbs = {
  shops: [
    [0, -2.95],
    [6, -2.75],
    [12, -2.6],
    [80, -2.6],
  ],
  college: [
    [0, 2.95],
    [6, 3.4],
    [14, 4.6],
    [20, 4.9],
    [80, 4.9],
  ],
} satisfies Record<string, Offsets>
const fronts: Offsets = [
  [0, -5.2],
  [27, -5.4],
  [27.3, -6.5],
  [36.7, -7],
  [42.5, -6.7],
  [52.4, -6.5],
  [62.1, -6.5],
]
/** Low stone wall of the college, which the pavement meets. */
export const wedge: Offsets = [
  [20.7, 9.6],
  [45.9, 8.95],
]

const north = corner(
  { street: bridge, line: kerbs.shops, s: 58, towards: 1 },
  { street: church, line: flat(-2.95), s: 6.8, towards: -1 },
  1.6
)
const tip = corner(
  { street: church, line: flat(2.95), s: 5.6, towards: -1 },
  { street: south, line: flat(-3.15), s: 2.6, towards: -1 },
  1.6
)
/** Kerb in front of the college gate, from the drive to Bridge Street. */
const gateKerb: Vec2[] = [
  [58.9, -481.2],
  [60.2, -484.2],
  [61.3, -487.6],
  [62, -491.2],
]
const yaw = bridge.yaw(40)
/** Round the low walls on both sides of the gate. */
export const northWall: Vec2[] = [
  [50.45, -485.75],
  [54.6, -484.05],
  [55.9, -483.85],
  [57, -484.4],
  [57.9, -485.75],
  [58.8, -488.1],
  [59.3, -490.4],
  [59.2, -492.1],
  [58.6, -493.6],
  [51.25, -502.8],
]
export const southWall: Vec2[] = [
  [47.05, -479.25],
  [50.9, -477.25],
  [51.8, -476.75],
  [52.3, -475.95],
]
/** In front of the low range, then to the gable of the east range. */
export const longWall: Vec2[] = [bridge.at(45.4, 9.05), bridge.at(20.9, 9.75), [27.7, -533.9], [23.35, -539.15]]
export const pavements: Pavement[] = [
  {
    kerb: [...edge(bridge, kerbs.shops, 0, 58), ...north.slice(1)],
    back: [...edge(bridge, fronts, 0, 62.1), church.at(7, -4.7)],
    yaw,
    drops: [bridge.at(14.6, -2.6), bridge.at(29, -2.6), north[Math.floor(north.length / 2)]],
  },
  {
    kerb: [...gateKerb, ...edge(bridge, kerbs.college, 64.5, 0)],
    back: [
      [49.3, -484.9],
      [50.5, -485.5],
      ...northWall.slice(1),
      [51.2, -503],
      ...edge(bridge, wedge, 45.9, 20.9),
      [27.9, -533.7],
      [23.6, -539],
      bridge.at(0, 10.4),
    ],
    yaw,
    drops: [gateKerb[0]],
  },
  {
    kerb: tip,
    back: [
      [74.9, -496.5],
      [74, -495.7],
      [73.95, -494.6],
      [74.7, -493.2],
    ],
    yaw: south.yaw(1),
    drops: [tip[Math.floor(tip.length / 2)]],
  },
]
/** Flags between the drive and the low wall. The pavement of St John's Street lies over their far side. */
export const gateFlags: Vec2[] = [
  [46.95, -480.7],
  [47.1, -479.5],
  [51.1, -477.5],
  [52.4, -476.2],
  [55.3, -478.3],
  [55.3, -479.2],
]
export const apron: Vec2[] = [
  [46.95, -480.9],
  [49.1, -484.8],
  [58.9, -481.2],
  [58, -478.3],
]

/** Edge of the asphalt across St John's Street, from the triangle to the college. */
const lip: Vec2[] = [
  [67.75, -488.75],
  [66.3, -490.2],
  [64.7, -492.1],
  [63.3, -494],
]
export const asphalt: Vec2[] = [
  ...edge(bridge, kerbs.shops, 0, 58),
  ...north.slice(1),
  church.at(10, -2.95),
  church.at(10, 2.95),
  ...tip,
  south.at(0, -3.15),
  ...lip,
  ...edge(bridge, kerbs.college, 64.5, 0),
]
export const setts: Vec2[] = [
  ...lip,
  bridge.at(64.5, 4.9),
  ...gateKerb.slice().reverse(),
  [57.2, -477.8],
  [62.5, -475.3],
  [63.5, -479],
  [65.3, -482.6],
  [67.1, -485.6],
  [68.8, -486.6],
  [69, -487.5],
]
export { lip }

// ---- Furniture
const at = (side: 'shops' | 'college', s: number, back: number) => behind(bridge, kerbs[side], s, back)
export const bollards: Vec2[] = [
  ...[62.5, 57.5, 53, 41, 33, 25.5, 17, 8.5].map((s) => at('college', s, 0.42)),
  ...[5, 19.5, 24.5, 34, 39.5, 45].map((s) => at('shops', s, 0.4)),
  [59.25, -482.9],
  [60.85, -487.7],
  [61.55, -491],
]
/** Lamps beside the kerb, and the direction of their arms over the road. */
export const lamps = [
  { at: at('college', 50.4, 0.42), yaw: yaw + Math.PI },
  { at: at('college', 21.5, 0.42), yaw: yaw + Math.PI },
  { at: at('shops', 36.4, 0.42), yaw },
  { at: at('shops', 8.4, 0.42), yaw },
]
export const cornerPost: Vec2 = [73, -494.9]
export const zoneSign = { at: [60.15, -488.9] as Vec2, yaw: Math.atan2(20, -6) }
export const totem = { at: [50.35, -483.75] as Vec2, yaw: Math.atan2(0.874, 0.486) }
/** Cycle hoops along the wall of the college and in front of the shops. */
export const hoops = [
  ...[23.4, 25.6, 27.8, 30, 32.2, 34.4, 36.6, 38.8, 41].map((s, i) => ({
    at: bridge.at(s, 8.35),
    yaw,
    bikes: [2, 1, 2, 2, 0, 1, 2, 2, 1][i],
  })),
  ...[47.4, 49.6, 51.8].map((s, i) => ({ at: bridge.at(s, -3.5), yaw, bikes: [2, 1, 2][i] })),
]
export const hedgeLine: Vec2[] = [bridge.at(39, 9.95), bridge.at(21.3, 10.75), [27, -534.6], [23.1, -539.1]]
export const post = (p: Vec2, size: number) => boxAt(p, 0, size, size)
