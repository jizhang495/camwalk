import type { Vec2 } from '../../geo'
import { behind, boxAt, corner, edge, ruler, type Offsets, type Pavement } from './laidStreet'

// Bridge Street from Magdalene Bridge to Portugal Place. Figures only: the place
// plan and the painter read them. Fronts and walls are measured from the map. The
// map puts its line 3 m from the shops, so the kerbs are read from photographs:
// https://www.geograph.org.uk/photo/7061834 (5 June 2021)
// https://www.geograph.org.uk/photo/6958084 (5 October 2020)
// https://www.geograph.org.uk/photo/6939656 (3 October 2020)
// https://www.geograph.org.uk/photo/7807463 (16 July 2023)
// They are estimates within about half a metre.

/** From the end of the bridge deck to Portugal Place, where bridgeJunctionPlan.ts goes on. */
export const street = ruler([
  [-52.15, -637.65],
  [-44.8, -629],
  [3.8, -578.7],
  [15.5, -565.2],
  [24, -554.8],
  [27.1, -550.3],
])
const lane = ruler([
  [3.8, -578.7],
  [8.2, -584.2],
  [28.7, -635.9],
])
export const long = 118.05

/** Metres to the right of the mapped line: the shops stand on its left, St John's on its right. */
export const kerbs = {
  shops: [
    [0, -2.98],
    [6, -2.6],
    [15, -1.35],
    [24, -0.75],
    [34, -0.95],
    [44, -1.75],
    [55, -1.35],
    [66, -1.95],
    [76, -2.8],
    [84, -2.95],
    [200, -2.95],
  ],
  college: [
    [0, 2.98],
    [6, 3.5],
    [15, 4.7],
    [24, 5.45],
    [36, 5.2],
    [50, 4.75],
    [62, 4.2],
    [76, 3.3],
    [84, 2.95],
    [200, 2.95],
  ],
} satisfies Record<string, Offsets>
/** Back of each pavement: shop fronts and railings, then the wall and the lawns of St John's. */
export const backs = {
  shops: [
    [0, -4.62],
    [15.2, -4.9],
    [22, -4.7],
    [22.1, -3.3],
    [31.8, -3],
    [35.3, -3.5],
    [42.9, -4.6],
    [55.3, -5.6],
    [55.4, -3.4],
    [66.5, -4.1],
    [76.4, -5.3],
  ],
  church: [
    [84.4, -9.3],
    [96, -6.3],
    [113.5, -4.2],
    [118.05, -5.3],
  ],
  college: [
    [0, 4.6],
    [1.5, 9.5],
    [26, 8.35],
    [62.4, 6.95],
    [66, 6.3],
    [74, 5.35],
    [104, 5.3],
    [112, 6.2],
    [118.05, 10.4],
  ],
} satisfies Record<string, Offsets>

const west = corner(
  { street, line: kerbs.shops, s: 77, towards: 1 },
  {
    street: lane,
    line: [
      [0, -2.35],
      [50, -2.35],
    ],
    s: 5.4,
    towards: -1,
  },
  1.1
)
const east = corner(
  {
    street: lane,
    line: [
      [0, 2.35],
      [50, 2.35],
    ],
    s: 5.4,
    towards: -1,
  },
  { street, line: kerbs.shops, s: 86, towards: -1 },
  1.1
)
const middle = (line: Vec2[]) => line[Math.floor(line.length / 2)]
const kerbLine = (from: number, to: number) => edge(street, kerbs.shops, from, to)
export const pavements: Pavement[] = [
  {
    kerb: [...kerbLine(0, 76), ...west],
    back: [...edge(street, backs.shops, 0, 76.4), [-0.2, -587.2]],
    yaw: street.yaw(40),
    drops: [street.at(12.5, -1.7), middle(west)],
  },
  {
    kerb: [...east, ...kerbLine(87, long)],
    back: [[8.6, -584.6], [9.4, -583.6], ...edge(street, backs.church, 85.5, long)],
    yaw: street.yaw(95),
    drops: [middle(east)],
  },
  {
    kerb: edge(street, kerbs.college, long, 0),
    back: edge(street, backs.college, long, 0),
    yaw: street.yaw(40),
    drops: [street.at(81, 3.1)],
  },
]
/** Asphalt from kerb to kerb. The setts at the mouth of the lane begin at its edge. */
export const asphalt: Vec2[] = [...edge(street, kerbs.shops, 0, long), ...edge(street, kerbs.college, long, 0)]
/** Middle of the carriageway, for its broken line. */
export const middleLine = Array.from({ length: 36 }, (_, i): Vec2 => {
  const s = 1.5 + i * 3.2
  const at = (line: Offsets) => behind(street, line, s, 0)
  const [[a, b], [c, d]] = [at(kerbs.shops), at(kerbs.college)]
  return [(a + c) / 2, (b + d) / 2]
})
/** Ground between the end of the bridge, the shops and 33 Bridge Street. */
export const corner33: Vec2[] = [
  street.at(0, 4.5),
  [-58.08, -638.05],
  [-61.3, -641.1],
  [-67.7, -636.4],
  [-62.1, -631],
  [-61, -628.4],
  street.at(1.5, 9.6),
]
/** Marked bay before the bus shelter. */
export const busBay: Vec2[] = edge(street, kerbs.college, 60, 36)

// ---- Furniture
const at = (side: 'shops' | 'college', s: number, back: number) => behind(street, kerbs[side], s, back)
export const bollards: Vec2[] = [
  ...[3.4, 8.4, 17, 23.6, 30, 37, 44.5, 52.5, 60.5, 68.5, 75].map((s) => at('shops', s, 0.42)),
  ...[88.5, 95, 101.5, 108, 114.5].map((s) => at('shops', s, 0.4)),
  ...[4.6, 11, 17.4, 23.8, 30.2, 65, 71.5, 88, 95, 102, 109, 115].map((s) => at('college', s, 0.42)),
]
const over = street.yaw(40)
/** Black lamp columns and the direction of their arms over the road. */
export const lamps = [
  { at: at('college', 1.6, 0.5), yaw: over + Math.PI },
  { at: at('shops', 14.2, 0.5), yaw: over },
  { at: at('college', 33.5, 0.45), yaw: over + Math.PI },
  { at: at('shops', 48.5, 0.45), yaw: over },
  { at: at('college', 68, 0.45), yaw: over + Math.PI },
  { at: at('shops', 91.5, 0.45), yaw: over },
]
/** Open shelter against the wall of the Lodge, from its left end as seen from the street, and the kiosk beyond it. */
export const shelter: [Vec2, Vec2] = [street.at(45.2, 7.25), street.at(40.6, 7.4)]
export const kiosk = { at: street.at(49.6, 6.75), yaw: over + Math.PI }
/** Hoops in front of the half-timbered corner. */
export const hoops = [16.6, 18.8, 21].map((s, i) => ({
  at: behind(street, kerbs.shops, s, 1.35),
  yaw: street.yaw(s),
  bikes: [2, 1, 2][i],
}))
export const post = (p: Vec2, size: number) => boxAt(p, 0, size, size)
