import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { guards, type Shed, type Yard } from '../../yardPlan'

// Fairfax Road Allotments, on both sides of the grass track w1442161498. Sheds, bushes and small
// trees stand where the Environment Agency 1 m height survey flown on 11 December 2019 has
// something 1.2 m high or more, in the size that it shows. Which of them is a shed, a glasshouse
// or a bush, their boards, felt and doors, the plots and the bean poles are estimates in the
// manner of two photographs:
// https://www.geograph.org.uk/photo/650044 (6 January 2008)
// https://www.geograph.org.uk/photo/7101363 (25 August 2021)
const south: Vec2 = [2179.8, 206.9],
  north: Vec2 = [2287, -46.7]
export const long = Math.hypot(north[0] - south[0], north[1] - south[1])
const dx = (north[0] - south[0]) / long,
  dz = (north[1] - south[1]) / long
/** Metres along the track from Fairfax Road, then to its right, which is east. */
export const onTrack = (s: number, r: number): Vec2 => [
  south[0] + dx * s - dz * r,
  south[1] + dz * s + dx * r,
]
/** From the track to the far end of the plots: short beside 29 and at the railing, narrower to the north-east. */
export const reach = (s: number, side: -1 | 1) =>
  side < 0 ? Math.min(35, 13 + s * 0.587) : Math.min(36 - s * 0.107, (s * 0.921 - 14) / 0.389)

const looks = [
  { walls: 'matte:#7a6a56', roof: '#55585a', door: '#6b5b48' },
  { walls: 'matte:#5f6f5c', roof: '#5c5a55', door: '#50604e' },
  { walls: 'matte:#8a6b4c', roof: '#4e5052', door: '#77593c' },
  { walls: 'matte:#9a958a', roof: 'metal:#8d918f', door: '#6f7f8a' },
  { walls: 'matte:#4e6478', roof: '#55585a', door: '#43586b' },
]
type Row = [x: number, z: number, wide: number, deep: number, high: number, look: number]
// `wide` runs along the track. Look 9 is a glasshouse.
const survey: Row[] = [
  [2166.9, 172, 3, 2.2, 2, 0],
  [2174, 181.8, 1.9, 2.4, 2, 9],
  [2200.1, 172.7, 2.2, 1.6, 2.1, 2],
  [2239.7, 151.9, 3.2, 1.9, 2.6, 3],
  [2164.5, 150.8, 2.6, 2.3, 2.7, 1],
  [2184.8, 145.8, 1.7, 2.1, 2, 4],
  [2245.2, 133.8, 3, 1.5, 2.2, 0],
  [2190.9, 126.6, 2.4, 1.6, 1.9, 3],
  [2216.6, 112.4, 1.6, 1.3, 2, 2],
  [2241.5, 109.1, 2.2, 1.5, 1.9, 1],
  [2204.6, 98, 1.8, 2.4, 2, 9],
  [2257.6, 82.8, 2.1, 1.6, 2, 0],
  [2239.6, 76.6, 2.2, 1.8, 2.2, 2],
  [2261, 75.1, 3.4, 2, 2.6, 0],
  [2247.9, 67, 2.4, 1.8, 2.4, 3],
  [2244.9, 61.7, 2, 2, 2.4, 1],
  [2230.4, 60.9, 4.2, 2.2, 2.1, 0],
  [2246.9, 55.2, 1.6, 1.3, 1.9, 4],
  [2227, 25, 1.9, 2.4, 2, 9],
  [2221.6, 9.9, 3.4, 1.8, 2.2, 2],
  [2283.4, 2, 1.6, 2.4, 2, 1],
  [2235, -5.8, 2.1, 1.6, 2.3, 3],
  [2273.6, -7.6, 2, 3.2, 2, 0],
]
/** Every shed turns its door to the track. */
const east = Math.atan2(-dz, dx)
const sheds = survey.map(([x, z, wide, deep, high, look]): Shed => {
  const right = (x - south[0]) * -dz + (z - south[1]) * dx > 0
  return {
    at: [x, z],
    yaw: right ? east + Math.PI : east,
    size: [wide, deep, high - 0.35, high],
    ...(look === 9 ? { walls: 'brick:#8d6351', roof: '#93a6a8', glass: true } : looks[look]),
  }
})
const bush = (line: Vec2[], height: number, depth = 1.7, tint = '#5f7b3c') => ({
  kind: 'leaves' as const,
  line,
  height,
  depth,
  tint,
})
export const yard: Yard = {
  sheds,
  edges: [
    // Behind the railing of Fairfax Road
    bush([[2194, 195], [2204.6, 194.6]], 1.9),
    // Beside the lane behind Brampton Road
    bush([[2231.6, -14.5], [2229.6, -7.4]], 1.9),
    bush([[2228.4, -1.2], [2226, 4.6]], 2.1, 2),
    bush([[2210.6, 34.4], [2208.4, 39.6]], 1.6, 1.3),
    bush([[2203.6, 53.2], [2200.4, 59]], 2),
    // On the side of Ross Street
    bush([[2265.4, 62], [2263.4, 68.6]], 2.3),
    bush([[2258.8, 66.4], [2255.6, 73.4]], 2.2, 2.2, '#66833f'),
    bush([[2252.4, 69.4], [2249.6, 72.8]], 1.8),
    bush([[2235.8, 166], [2233.4, 174.4]], 2.4, 2.2),
    bush([[2290.2, -26.4], [2287.4, -21]], 2.6, 2.2),
  ],
}
/** Rows of bean poles tied at the top: along the track, to its right and their length. */
export const poles = (
  [
    [24, -9, 3.4],
    [33, 12, 4],
    [52, -22, 3],
    [61, 7.6, 3.6],
    [79, -12.5, 4.2],
    [88, 21, 3],
    [104, -7, 3.4],
    [116, 11, 3.8],
    [139, -26, 3.6],
    [152, -9.6, 3],
    [181, 8.2, 3.4],
    [198, -15, 4],
    [225, -8.4, 3.2],
  ] as const
).map(([s, r, size]) => [onTrack(s, r - size / 2), onTrack(s, r + size / 2)] as [Vec2, Vec2])

const { walls, solids } = guards(yard)
/** The leaves of a bush hang over both ends of its line, so walkers stop that much earlier. */
const over = 0.8
const around = walls.map(([id, line, ...size]): (typeof walls)[number] => {
  const [a, b] = [line[0], line[line.length - 1]],
    d = Math.hypot(b[0] - a[0], b[1] - a[1])
  const [u, v] = [((b[0] - a[0]) / d) * over, ((b[1] - a[1]) / d) * over]
  return [id, [[a[0] - u, a[1] - v], ...line.slice(1, -1), [b[0] + u, b[1] + v]], ...size]
})
export default {
  ways: ['w1442161498'],
  bounds: [2162, -51, 2293, 198],
  trees: [
    [2164.2, 163.6, 5.6, 4.8],
    [2234.4, 178.6, 5.8, 4.4],
    [2214.2, 117.4, 3.8, 2.6],
    [2201.2, 62.4, 4.9, 3.4],
    [2276.4, 36.4, 9, 6.2],
    [2224.4, 11.4, 5.4, 3.6],
    [2233.2, -18.4, 4.8, 3.4],
  ],
  walls: [...around, ...poles.map((line, i): (typeof walls)[number] => ['poles-' + i, line, 0.8, 1.9])],
  solids,
} satisfies PlacePlan
