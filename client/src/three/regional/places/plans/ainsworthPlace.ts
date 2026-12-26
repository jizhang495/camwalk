import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'

// The paved lane between the town houses of Ainsworth Place, with its drives, beds and the
// hedge across its north end. ../ainsworthPlace.ts draws them and names the sources. The
// houses are in ../../streets/w3987062.ts and the flats in ../../../blocks/w37652071.ts.

type Quad = [Vec2, Vec2, Vec2, Vec2]
/** Metres from a towards b, then out from a front whose left end is a. */
const beside = (a: Vec2, b: Vec2) => {
  const d = Math.hypot(b[0] - a[0], b[1] - a[1]),
    u = (b[0] - a[0]) / d,
    v = (b[1] - a[1]) / d
  return (s: number, out: number): Vec2 => [a[0] + u * s - v * out, a[1] + v * s + u * out]
}
const west = beside([1739, 201.2], [1743.7, 159.4])
const back = beside([1736, 211.5], [1737.2, 201])
const east = beside([1760.1, 168.6], [1759.1, 179.5])

/** Ground from wall to wall under the lane. */
export const paving: Vec2[][] = [
  [
    [1743.7, 159.5],
    [1752, 160.4],
    [1748.5, 194.3],
    [1741.6, 212.6],
    [1736, 211.6],
    [1737.2, 201.1],
    [1739, 201.3],
  ],
  [
    [1751, 162],
    [1763.6, 163.3],
    [1763.2, 168.9],
    [1760.1, 168.7],
    [1759.1, 179.5],
    [1757.5, 181],
    [1757.4, 182.9],
    [1752.8, 182.4],
    [1750.5, 202.9],
    [1747.3, 203],
    [1747, 194],
  ],
]
/** Narrow planted strips between two front doors. */
export const strips: Quad[] = [
  ...[2, 4, 6].map((i): Quad => {
    const s = i * 5.26 - 5.26
    return [west(s - 0.24, 0.25), west(s + 0.24, 0.25), west(s + 0.24, 3.4), west(s - 0.24, 3.4)]
  }),
  [back(5.06, -1.5), back(5.54, -1.5), back(5.54, 2.2), back(5.06, 2.2)],
  [east(5.21, 0.25), east(5.69, 0.25), east(5.69, 3), east(5.21, 3)],
]
/** Larger beds: south of the west row, and inside the bend of the lane. */
export const beds: Vec2[][] = [
  [
    [1724.6, 212.2],
    [1735.6, 213.5],
    [1734.8, 215.6],
    [1724.3, 214.4],
  ],
  [
    [1734.6, 222.9],
    [1740.2, 220.4],
    [1741.6, 222.4],
    [1741.2, 225.2],
    [1734.2, 225.4],
  ],
]
/** Evergreens: middle, width and height. */
export const shrubs: [at: Vec2, wide: number, high: number][] = [
  [[1726, 213.3], 2, 1.9],
  [[1728.3, 213.6], 2.3, 2.2],
  [[1730.6, 213.9], 2.2, 2.5],
  [[1732.8, 214.2], 2.1, 2.2],
  [[1734.4, 214.5], 1.6, 1.5],
  [[1735.6, 224.1], 2, 1.8],
  [[1737.8, 223.2], 2.3, 2.3],
  [[1739.9, 222.4], 2, 1.9],
  [[1740.1, 224.2], 1.9, 1.5],
]
export const hedge: Vec2[] = [
  [1744.4, 158.5],
  [1756.2, 159.6],
  [1763.4, 161.1],
]
/** Boards round the gardens behind both long rows, then between every second pair of houses. */
const [westBack, eastBack] = [beside([1734.3, 158.1], [1729.2, 200.2]), beside([1758.5, 204], [1761.3, 183.3])]
const plots = (at: typeof west, long: number, deep: number, count: number): Vec2[][] => [
  [at(0, 0.1), at(0, deep), at(long, deep), at(long, 0.1)],
  ...Array.from({ length: count - 1 }, (_, i): Vec2[] => {
    const s = ((i + 1) * long) / count
    return [at(s, 0.1), at(s, deep - 0.08)]
  }),
]
export const gardens: Vec2[][] = [...plots(westBack, 42.2, 5.2, 8), ...plots(eastBack, 20.7, 6.2, 4)]
/** Cars on the drives: middle, front of the house and paint. */
const west1 = (i: number): Vec2 => west(i * 5.26 + (i % 2 ? 3.63 : 1.63), 2.75)
const parked: [at: Vec2, east: boolean, paint: number][] = [
  [west1(1), false, 1],
  [west1(4), false, 6],
  [west1(5), false, 2],
  [west1(7), false, 7],
  [east(9.2, 2.75), true, 3],
]
export const cars = parked.map(([centre, right, paint]) => ({
  centre,
  // Noses to the houses
  yaw: (right ? 1 : -1) * (Math.PI / 2) - 0.11,
  scale: 1 - (paint % 3) * 0.058,
  height: paint % 2 ? 1.05 : 0.982,
  paint,
}))
const carSolid = ({ centre: [x, z], yaw, scale }: (typeof cars)[number]): Quad => {
  const [s, c] = [Math.sin(yaw), Math.cos(yaw)]
  const at = (u: number, v: number): Vec2 => [x + u * c + v * s, z - u * s + v * c]
  const long = 2.2 * scale
  return [at(-0.9, -long), at(0.9, -long), at(0.9, long), at(-0.9, long)]
}

export default {
  bounds: [1723, 157, 1768, 226],
  ways: ['w3987062'],
  unraised: ['w3987062'],
  walls: [
    ['hedge', hedge, 0.8, 2],
    ...gardens.map((line, i): [string, Vec2[], number, number] => ['garden-' + i, line, 0.12, 1.8]),
  ],
  solids: [
    ...cars.map((car, i): [string, Quad, number] => ['car-' + i, carSolid(car), 1.4]),
    ['shrubs-west', [[1725, 212.5], [1735.2, 213.7], [1734.7, 215.2], [1724.7, 214.1]], 1.6], // prettier-ignore
    [
      'shrubs-bend',
      [
        [1735.1, 223.1],
        [1740, 221.2],
        [1741, 224.8],
        [1734.9, 225],
      ],
      1.6,
    ],
  ],
} satisfies PlacePlan
