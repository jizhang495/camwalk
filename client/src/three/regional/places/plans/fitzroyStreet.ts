import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'

/** Foot of the fronts on both sides, from Fair Street to City Road. */
export const north: Vec2[] = [
  [806.4, -301.4],
  [811.4, -305.2],
  [813.1, -310.4],
  [816, -311.6],
  [817.4, -309.8],
  [818.6, -308.2],
  [820.6, -307.1],
  [822.8, -306.9],
  [832.8, -308.4],
  [847.4, -309.7],
  [877.7, -311],
  [896, -311.3],
  [931.2, -313.1],
  [957.6, -315.5],
]
export const south: Vec2[] = [
  [806.4, -297],
  [813, -293.2],
  [818.8, -289.2],
  [820.6, -290],
  [824, -290.6],
  [833.1, -292.6],
  [868.2, -294.8],
  [876.7, -298.3],
  [903.8, -296.9],
  [907, -296.6],
  [910.2, -299],
  [934.1, -300.1],
  [942.1, -300.6],
  [953.8, -299.2],
  [957.6, -301],
]
/** Footway along the west wall of the chapel. */
export const footway: Vec2[] = [
  [812.6, -310.2],
  [816.4, -311.6],
  [814.4, -338.4],
  [809.4, -338.6],
]
/** Between the backs of the shops and the car park: X, then the south and the north edge. */
export const yard: [x: number, south: number, north: number][] = [
  [831.7, -340, -343.6],
  [834.8, -337.6, -344],
  [835.1, -333.7, -344.2],
  [846, -334.4, -346],
  [846.2, -329.1, -346],
  [855.2, -329.6, -351.7],
  [870, -330.4, -352.3],
  [870.2, -338.7, -352.3],
  [894.5, -339.4, -353.2],
  [929.5, -341.9, -354.5],
  [929.9, -335, -354.5],
  [930.3, -328.5, -354.5],
  [940.3, -329.6, -354.9],
  [940.4, -333.5, -354.9],
  [947, -334, -355.2],
  [947.3, -330.3, -355.2],
  [956, -331, -355.6],
]
/** Rows of cycle stands, in the gaps between the doors: both ends, how many, and the bicycles in them. */
export const stands: [name: string, a: Vec2, b: Vec2, count: number, pattern: number[]][] = [
  ['stands-chapel', [828.2, -305], [836.2, -305.6], 9, [1, 1, 0, 2, 1]],
  ['stands-west', [847, -306.6], [851.9, -306.8], 6, [1, 2, 0, 1]],
  ['stands-middle', [861, -307.2], [865.4, -307.4], 6, [2, 1, 1, 0, 1]],
  ['stands-store', [868.4, -307.5], [871.9, -307.6], 5, [0, 1, 2]],
  ['stands-east', [904, -308.5], [912, -308.9], 10, [1, 0, 1, 2, 0]],
  ['stands-far', [915.2, -309.1], [921.4, -309.4], 8, [0, 1, 1, 0, 2]],
]
export const lamps: Vec2[] = [
  [839.4, -306.4],
  [858.8, -307.2],
  [875.2, -307.7],
  [899.5, -308.5],
  [928.2, -309.9],
  [948.6, -311.4],
]
export const bollards: Vec2[] = Array.from({ length: 10 }, (_, i): Vec2 => [904.3 + i * 2.6, -306.26 - i * 0.12])
export const benches: [Vec2, number][] = [
  [[881.4, -307.4], 0.02],
  [[892.2, -307.6], 0.02],
  [[933.6, -310], 0.05],
  [[938, -310.3], 0.05],
]
export const bins: Vec2[] = [
  [879, -307.3],
  [941.6, -310.6],
  [844.6, -306.5],
]

type Solid = NonNullable<PlacePlan['solids']>[number]
const box = (name: string, a: Vec2, b: Vec2, deep: number, height: number): Solid => {
  const l = Math.hypot(b[0] - a[0], b[1] - a[1]),
    [u, v] = [(b[0] - a[0]) / l, (b[1] - a[1]) / l],
    at = (s: number, d: number): Vec2 => [a[0] + u * s - v * d, a[1] + v * s + u * d]
  return [name, [at(-0.12, -deep), at(l + 0.12, -deep), at(l + 0.12, deep), at(-0.12, deep)], height]
}
const post = (name: string, [x, z]: Vec2, r: number, height: number): Solid =>
  box(name, [x - r + 0.12, z], [x + r - 0.12, z], r, height)

export default {
  bounds: [806, -356, 958, -289],
  ways: ['w134757109'],
  solids: [
    ...stands.map(([name, a, b]) => box(name, a, b, 0.5, 0.8)),
    ...lamps.map((p, i) => post('lamp-' + i, p, 0.13, 3)),
    ...bollards.map((p, i) => post('bollard-' + i, p, 0.125, 1)),
    ...benches.map(([[x, z], yaw], i) => box('bench-' + i, [x - 0.85 * Math.cos(yaw), z + 0.85 * Math.sin(yaw)], [x + 0.85 * Math.cos(yaw), z - 0.85 * Math.sin(yaw)], 0.27, 0.8)),
    ...bins.map((p, i) => post('bin-' + i, p, 0.5, 1.2)),
  ],
} satisfies PlacePlan
