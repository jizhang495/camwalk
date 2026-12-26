import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'

// The court of Kerridge Close: yards of brown pales with bin stores, block paving,
// beds, parked cars and a cherry tree. ../kerridgeClose.ts draws them and names the
// sources. The houses are in ../../streets/w3987059.ts.

type Quad = [Vec2, Vec2, Vec2, Vec2]
/** Metres from a towards b, then to the left of that, which is out from a front seen from the street. */
const beside = (a: Vec2, b: Vec2) => {
  const d = Math.hypot(b[0] - a[0], b[1] - a[1]),
    u = (b[0] - a[0]) / d,
    v = (b[1] - a[1]) / d
  return (s: number, out: number): Vec2 => [a[0] + u * s - v * out, a[1] + v * s + u * out]
}
/** Ends of the fronts from the left as seen from the street, the door of each, and the depth of the yards. */
const rows: [name: string, doors: string, deep: number, ends: Vec2[]][] = [
  ['east', 'LRLRLR', 3, [[1634.3, 194.1], [1633.9, 197.8], [1633.5, 201.3], [1633.2, 204.7], [1632.8, 208.1], [1632.5, 211.6], [1632.1, 215.1]]], // prettier-ignore
  [
    'east-end',
    'LR',
    3,
    [
      [1632.5, 215.1],
      [1632.2, 218.6],
      [1631.8, 222],
    ],
  ],
  ['west', 'RLRLRL', 3, [[1610.1, 212.6], [1610.5, 209.1], [1610.9, 205.6], [1611.3, 202], [1611.7, 198.5], [1612.1, 194.9], [1612.5, 191.4]]], // prettier-ignore
  ['north', 'RLRLRL', 3, [[1646.4, 233.6], [1642.6, 233.1], [1638.7, 232.6], [1634.9, 232.1], [1631, 231.5], [1627.2, 231], [1623.4, 230.5]]], // prettier-ignore
  ['south', 'RLRLRL', 2.1, [[1622.1, 240.3], [1625.9, 240.9], [1629.7, 241.4], [1633.6, 241.9], [1637.4, 242.4], [1641.3, 242.9], [1645.1, 243.4]]], // prettier-ignore
  [
    'terrace',
    'RLRL',
    3,
    [
      [1621.3, 229.1],
      [1617.8, 228.7],
      [1614.3, 228.2],
      [1610.8, 227.8],
      [1607.3, 227.3],
    ],
  ],
  ['terrace-end', 'RLRL', 3, [[1607.1, 228.8], [1603.3, 228.3], [1599.6, 227.8], [1595.8, 227.4], [1592.1, 226.9]]], // prettier-ignore
]
/** A bin store fills the front of a yard beside its gate. */
export const store = { deep: 0.78, high: 1.16, long: 2.12 }
/** The gate stands open beside the fence at the door. */
const gateway: Vec2 = [0.14, 1.27]
const middle = 0.06

export type Yard = {
  name: string
  /** Slabs from the wall to the front fence. */
  floor: Quad
  /** Bin store: left, right and the front line from the street. */
  store: Quad
  /** Pales beside the store, where the front is wider. */
  rest?: [Vec2, Vec2]
  gate: [Vec2, Vec2]
}
export const yards: Yard[] = []
/** Fences between two yards, from the wall outwards. */
export const parties: [name: string, from: Vec2, to: Vec2][] = []
for (const [name, doors, deep, ends] of rows) {
  const last = ends.length - 1
  ends.forEach((p, i) => {
    const at = i < last ? beside(p, ends[i + 1]) : beside(p, ends[i - 1])
    const s = i < last ? (i ? 0 : 0.05) : 0.05,
      out = i < last ? 1 : -1
    // The next row begins here with a fence of its own.
    if (!(name === 'east' && i === last)) parties.push([name + '-' + i, at(s, 0.12 * out), at(s, deep * out)])
  })
  for (let i = 0; i < last; i++) {
    const at = beside(ends[i], ends[i + 1]),
      w = Math.hypot(ends[i + 1][0] - ends[i][0], ends[i + 1][1] - ends[i][1])
    const right = doors[i] === 'R'
    const u = (s: number) => (right ? w - s : s)
    const span = (a: number, b: number) => (right ? [u(b), u(a)] : [a, b])
    const [l, r] = span(gateway[1], Math.min(w - 0.06, gateway[1] + store.long))
    const [fl, fr] = [at(l, deep + middle), at(r, deep + middle)]
    const over = w - 0.06 - gateway[1] - store.long
    const rest = over > 0.12 ? span(gateway[1] + store.long, w - 0.04) : undefined
    yards.push({
      name: name + '-' + i,
      floor: [at(0, 0.01), at(w, 0.01), at(w, deep), at(0, deep)],
      store: [fl, fr, at(r, deep + middle - store.deep), at(l, deep + middle - store.deep)],
      ...(rest && { rest: [at(rest[0], deep), at(rest[1], deep)] }),
      gate: [at(u(gateway[0]), deep), at(u(gateway[0] + 0.03), deep - 0.92)],
    })
  }
}

/** Block paving of the court and of the lane from Sturton Street, wall to wall. */
export const paving: Vec2[][] = [
  // Between the two long blocks
  [
    [1615.6, 190.4],
    [1631.2, 192.1],
    [1631.2, 194],
    [1629.1, 215.1],
    [1628.2, 222.6],
    [1622.9, 221.9],
    [1619.8, 221.6],
    [1612.7, 220.9],
    [1613.1, 212.9],
  ],
  // Bays before the west end of the terrace
  [
    [1590.6, 219.6],
    [1599.4, 220.5],
    [1599.6, 224.8],
    [1592.2, 223.9],
    [1590.1, 223.6],
  ],
]
/** Slabs: the path along the doors of 14 to 20, then those before the gates of 21 to 40. */
export const slabs: Vec2[][] = [
  [
    [1643, 223.1],
    [1645.1, 199],
    [1647.7, 199],
    [1645.3, 225],
  ],
  [
    [1622.6, 227.4],
    [1646.8, 230.6],
    [1647.9, 230.8],
    [1648.1, 229.3],
    [1622.7, 226],
  ],
  [
    [1621.8, 242.4],
    [1644.8, 245.5],
    [1644.8, 246.3],
    [1621.6, 243.6],
  ],
  [
    [1599.7, 224.8],
    [1607.4, 225.8],
    [1607.6, 224.3],
    [1622.6, 226.2],
    [1622.7, 224.6],
    [1607.7, 222.8],
    [1599.6, 222.8],
  ],
]
/** Beds with a kerb of bricks on edge. */
export const beds: Record<'cherry' | 'north' | 'laurel' | 'lane' | 'terrace', Vec2[]> = {
  cherry: [
    [1625.9, 211.75],
    [1629.4, 212.1],
    [1629.2, 213.85],
    [1625.7, 213.5],
  ],
  north: [
    [1627.2, 196.4],
    [1630.7, 196.8],
    [1630.4, 199.7],
    [1626.9, 199.3],
  ],
  laurel: [
    [1614.3, 203.5],
    [1618.8, 204],
    [1618.4, 207.5],
    [1613.9, 207],
  ],
  lane: [
    [1599.9, 212.9],
    [1612.7, 214.2],
    [1612.6, 215.7],
    [1599.7, 214.5],
  ],
  terrace: [
    [1599.5, 220.8],
    [1612.7, 222],
    [1620.4, 222.7],
    [1620.1, 224.4],
    [1607.7, 222.9],
    [1599.6, 222.9],
  ],
}
/** Cars across the bays: middle, the way it points in degrees from the north, and the paint. */
const parked: [x: number, z: number, turn: number, paint: number][] = [
  [1628, 204.6, 96, 6],
  [1627.5, 210.1, 96, 4],
  [1626.7, 217.9, 276, 2],
  [1617.7, 198.6, 96, 1],
  [1593.2, 221.8, 6, 3],
]
export const cars = parked.map(([x, z, turn, paint]) => ({
  centre: [x, z] as Vec2,
  yaw: Math.PI - (turn * Math.PI) / 180,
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

/** Close boards at the north end of the court. */
export const boards: Vec2[] = [
  [1616.4, 189.5],
  [1625.5, 190.6],
  [1634.4, 191.7],
]
/** Fences of the gardens behind the terrace: round them, then between two of them. */
export const gardens: Vec2[][] = [
  [
    [1591.1, 234.5],
    [1590.5, 239.3],
    [1605.5, 241.3],
    [1619.5, 242.9],
    [1620.1, 237.4],
  ],
  ...(
    [
      [1594.8, 234.9],
      [1598.6, 235.4],
      [1602.4, 235.9],
      [1606.1, 236.3],
      [1609.7, 235.9],
      [1613.2, 236.4],
      [1616.8, 236.8],
    ] as Vec2[]
  ).map(([x, z]): Vec2[] => [
    [x, z],
    [x - 0.6, 241.3 + (x - 1605.5) * 0.118 - 0.1],
  ]),
]
export const lamp: Vec2 = [1613.6, 216.9]
export const cherry: Vec2 = [1627.6, 212.8]

export default {
  bounds: [1589, 188, 1649, 247],
  ways: ['w3987059', 'w83378264', 'w134456058', 'w863628277'],
  unraised: ['w3987059'],
  trees: [
    [...cherry, 7.8, 9.5, 'Prunus'],
    // Before the terrace
    [1601.4, 221.9, 4.2, 2.8],
    [1605.9, 222.2, 6, 3.6],
    [1612.2, 222.7, 5.4, 3.8],
    [1617, 223.7, 5, 3.2],
  ],
  walls: [
    ...parties.map(([name, a, b]): [string, Vec2[], number, number] => ['party-' + name, [a, b], 0.1, 1.25]),
    ...yards.flatMap(({ name, rest }): [string, Vec2[], number, number][] =>
      rest ? [['pales-' + name, rest, 0.1, 1.15]] : []
    ),
    ['boards', boards, 0.12, 1.8],
    ...gardens.map((line, i): [string, Vec2[], number, number] => ['garden-' + i, line, 0.12, 1.7]),
  ],
  solids: [
    ...yards.map(({ name, store: ring }): [string, Quad, number] => ['store-' + name, ring, store.high]),
    ...cars.map((car, i): [string, Quad, number] => ['car-' + i, carSolid(car), 1.4]),
    [
      'laurel',
      [
        [1614.5, 203.8],
        [1618.2, 204.2],
        [1617.9, 207.2],
        [1614.2, 206.8],
      ],
      1.6,
    ],
    [
      'shrubs',
      [
        [1627.5, 196.8],
        [1630.3, 197.1],
        [1630.1, 199.3],
        [1627.2, 199],
      ],
      0.9,
    ],
    [
      'lane',
      [
        [1600.3, 213.2],
        [1612.4, 214.4],
        [1612.3, 215.3],
        [1600.2, 214.1],
      ],
      0.7,
    ],
    [
      'lamp',
      [
        [lamp[0] - 0.1, lamp[1] - 0.1],
        [lamp[0] + 0.1, lamp[1] - 0.1],
        [lamp[0] + 0.1, lamp[1] + 0.1],
        [lamp[0] - 0.1, lamp[1] + 0.1],
      ],
      4,
    ],
  ],
} satisfies PlacePlan
