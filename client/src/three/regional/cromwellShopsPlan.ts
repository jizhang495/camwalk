import type { Vec2 } from '../../geo'
import { parked, plot, type Quad, type Yard } from './yardPlan'

// Plan of 23 to 33 Cromwell Road and its forecourt, see cromwellShops.ts for the sources. U runs
// north along the front from the corner of 23, V away from the road.
const [x, z]: Vec2 = [1986.1, 252.2],
  d = Math.hypot(9, 22.5),
  [dx, dz]: Vec2 = [9 / d, -22.5 / d]
export const onFront = (u: number, out: number): Vec2 => [x + u * dx - out * dz, z + u * dz + out * dx]
export const frontYaw = Math.atan2(-dz, dx)
/** Flat rooms behind the shops, in metres from the front. The survey shows them reach farther to the west. */
export const rearRooms = [
  { from: 0.6, to: 10.6, out: 12.4 },
  { from: 13.4, to: 22.6, out: 13.4 },
]
const stand = (u: number, out: number, w: number, deep: number): Quad => plot(onFront(u, out), frontYaw, w, deep)
/** Furniture of the forecourt: middle along the front, metres before it, width and depth. */
export const things = {
  cabinet: [1.6, 3.2, 1.25, 0.75, 1.75],
  charity: [3.1, 3.1, 0.75, 0.75, 1.1],
  letters: [5.35, 3.4, 0.5, 0.5, 1.5],
  bin: [12.9, 1.7, 0.6, 0.7, 1.1],
  lamp: [15.2, 3.4, 0.16, 0.16, 6],
  table: [25, 3.4, 1.9, 1.6, 0.8],
} satisfies Record<string, [number, number, number, number, number]>
/** Hoops for cycles stand at right angles to the front. */
export const hoops: [u: number, out: number][] = [
  [27.4, 4.6],
  [28.3, 4.6],
]
const bend: Vec2 = [1995.1, 229.7]
/** Brick wall between number 31 and the forecourt. */
export const gardenWall: Vec2[] = [bend, [bend[0] + 3.9, bend[1] + 1.35]]
export const forecourtSolids: [string, Quad, number][] = [
  ...Object.entries(things).map(([id, [u, out, w, deep, high]]): [string, Quad, number] => [id, stand(u, out, w, deep), high]),
  ...hoops.map(([u, out], i): [string, Quad, number] => ['hoop-' + i, stand(u, out, 0.12, 0.85), 0.8]),
  ...rearRooms.map(({ from, to, out }, i): [string, Quad, number] => [
    'rear-' + i,
    [onFront(from, -8), onFront(to, -8), onFront(to, -out), onFront(from, -out)],
    2.8,
  ]),
]
/** The two low bays of 31 and 33. */
export const houseAt = (u: number, out: number): Vec2 => {
  const w = Math.hypot(2.9, 11.4),
    [a, b] = [2.9 / w, -11.4 / w]
  return [bend[0] + u * a - out * b, bend[1] + u * b + out * a]
}
/** Walls of the shops and of the houses, 8 m deep. The map draws them up to 1.3 m deeper. */
export const shopRings: [string, Vec2[]][] = [
  ['w132620052', [onFront(0, 0), onFront(24.23, 0), onFront(23.11, -8), onFront(0, -8)]],
  ['w132620060', [houseAt(0, 0), houseAt(11.76, 0), houseAt(11.76, -8), houseAt(0, -8)]],
]
export const bayUnits: [string, Quad, number][] = [2.25, 9.51].map((u, i) => [
  'bay-' + i,
  [houseAt(u - 1.4, 0), houseAt(u - 1.4, 0.68), houseAt(u + 1.4, 0.68), houseAt(u + 1.4, 0)],
  2.4,
])
/** Weeping tree by the road at the north corner of the forecourt. */
export const willow = onFront(27.6, 8.2)
const nose = (u: number, out: number, paint: number, scale: number) => parked(onFront(u, out), onFront(u - 5, out), paint, scale)
export const forecourt: Yard = {
  edges: [
    { kind: 'leaves', line: [houseAt(0.6, 4.4), houseAt(3.7, 4.4)], height: 1.1, depth: 0.9, tint: '#4f6b3c' },
    { kind: 'hedge', line: [houseAt(6.6, 4.6), houseAt(11.4, 4.6)], height: 1.2, depth: 0.6, tint: '#55723f' },
  ],
  cars: [nose(7.6, 7.35, 2, 1.05), nose(19.6, 7.35, 6, 1.02)],
}
