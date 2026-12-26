import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'

// The yard behind 181 to 193 Cherry Hinton Road, reached by two narrow ways. The map
// still has a block of garages across it. In June 2011 there were eighteen disused lock-ups
// and a concrete yard with ice cream vans. Two pairs of houses of three storeys were
// allowed on appeal in their place and were being built in October 2017. Part of
// one old building was kept as a garage for the house in the yard. Committee reports of
// Cambridge City Council, with the drawings of 2008 and an aerial view of 2010:
// https://democracy.cambridge.gov.uk/documents/s8383/11-0664-EXP%20187%20Cherry%20Hinton%20Rd.pdf
// https://democracy.cambridge.gov.uk/documents/s40009/170963S73%20-%20Report.pdf
//
// The Environment Agency survey of 11 December 2019 shows both pairs, 10 m wide and
// flat at 8.1 m, a flat garage at 2.9 m and open ground where the map has the garages. Its
// picture lies 2.1 m east and 2.2 m south of the map and was moved back. It also gives
// the trees. Their kinds, the paving and the fences are estimates.

type Plot = { a: Vec2; b: Vec2 }
/** U runs from A towards B and V to the left of it, both in metres. */
export const spot = ({ a: [x, z], b: [p, q] }: Plot, u: number, v: number): Vec2 => {
  const d = Math.hypot(p - x, q - z)
  const [c, s] = [(p - x) / d, (q - z) / d]
  return [x + c * u + s * v, z + s * u - c * v]
}
/** The way in front of the new houses, from its west end. */
export const lane: Plot = { a: [1940.6, 1714.7], b: [1967.9, 1720.9] }
/** Front corner of each pair in metres along and behind that line. They are not on the map. */
export const pairs: Vec2[] = [
  [-0.9, 5.1],
  [13.2, 4.45],
]
/** Width, depth of the three storeys and of the low rooms behind them, and height. */
export const pair = { wide: 10, deep: 8.9, low: 10.1, high: 8.08 }

/** Garage which was kept, inside the old outline: its south-west corner, width and depth. */
const old: Plot = { a: [1942.4, 1724.2], b: [1964.6, 1729.2] }
export const garage = { u: 10.9, v: -9.5, wide: 5.2, deep: 4.5, high: 2.9 }
export const garageAt = (u: number, v: number) => spot(old, garage.u + u, garage.v + v)
/** The house in the yard. The map cuts off its south-east corner, which the survey shows. */
export const cottage: Plot = {
  a: [1948.9 - (13 * 1.8) / 7.519, 1738.3 + (13 * 7.3) / 7.519],
  b: [1956.2 - (13 * 1.8) / 7.519, 1740.1 + (13 * 7.3) / 7.519],
}
export const yardRings: [id: string, ring: Vec2[]][] = [
  [
    'w346505419',
    [garageAt(0, 0), garageAt(garage.wide, 0), garageAt(garage.wide, garage.deep), garageAt(0, garage.deep)],
  ],
  [
    'w172294604',
    (
      [
        [0, 0],
        [7.3, 0],
        [7.3, 3.75],
        [12.2, 3.75],
        [12.2, 9.2],
        [7.3, 9.2],
        [7.3, 13],
        [0, 13],
      ] satisfies Vec2[]
    ).map(([u, v]) => spot(cottage, u, v)),
  ],
]

const [west, east] = pairs
/** Boarded fences with side gates between the back gardens and the yard. */
export const fences: Vec2[][] = [
  [spot(lane, west[0] - 3.2, west[1] + 1.2), spot(lane, west[0], west[1] + 1.2)],
  [spot(lane, west[0] + pair.wide, west[1] + 1.2), spot(lane, east[0], west[1] + 1.2)],
  [spot(lane, east[0] + pair.wide, east[1] + 1.2), spot(lane, east[0] + pair.wide + 3.4, east[1] + 1.2)],
]

export default {
  bounds: [1937, 1697, 1969, 1759],
  trees: [
    [1939.2, 1705.4, 8, 4.6],
    [1973.3, 1719.7, 10.9, 4.8],
    [1978.2, 1724.4, 14.2, 6],
    [1972, 1731.5, 9.9, 5],
  ],
  walls: fences.map((line, i) => ['fence-' + i, line, 0.12, 1.8]),
  solids: pairs.map(([u, v], i) => [
    'houses-' + i,
    [
      spot(lane, u, v),
      spot(lane, u + pair.wide, v),
      spot(lane, u + pair.wide, v + pair.low),
      spot(lane, u, v + pair.low),
    ],
    pair.high,
  ]),
} satisfies PlacePlan
