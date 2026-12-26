import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { guards, type Yard } from '../../yardPlan'

// Slabs and timber sheds in the back gardens of Leah Manning Close. The homes and their fences
// are in streets/w860620811.ts, the gardens of nos 1 and 2 in leahCorners.ts.
//
// The photograph of the garden of no. 2, offered in July 2024, shows pale slabs behind the
// house, a lawn and a shed of new boards against the fence. The other gardens follow it.
// The places of the sheds, their number and the depth of the slabs are estimates.
// The hedge and the trees beyond the east side of the estate are measured in the Environment
// Agency 1 m height survey of 11 December 2019.

type Row = {
  /** Direction along the fronts from left to right, seen from the street, in degrees on the map. */
  turn: number
  /** Width of a home, back of the house, depth of the slabs and end of the garden, in metres. */
  wide: number
  rear: number
  slabs?: number
  foot: number
  /** Left end of each front, and the side of the shed. */
  homes: [x: number, z: number, shed?: 'left' | 'right'][]
}
const rows: Row[] = [
  // 22 to 4
  {
    turn: 13.7,
    wide: 5.7,
    rear: 10.85,
    foot: 17,
    homes: [
      [1838.7, 259.1, 'right'],
      [1844.2, 260.5, 'right'],
      [1850.8, 262.1],
      [1856.3, 263.5, 'right'],
      [1862.8, 265.1, 'left'],
      [1868.4, 266.4, 'right'],
      [1874.8, 268, 'right'],
      [1880.4, 269.4],
      [1886.7, 271, 'left'],
      [1892.3, 272.3, 'left'],
    ],
  },
  // 3 to 13
  {
    turn: 102.4,
    wide: 5.6,
    rear: 8.85,
    foot: 15.5,
    homes: [
      [1914.61, 259.41, 'right'],
      [1913.4, 265, 'left'],
      [1911.72, 272.32],
      [1910.5, 277.7, 'right'],
      [1908.32, 285.83, 'right'],
      [1907.1, 291.4, 'left'],
    ],
  },
  // 15 to 25
  {
    turn: -167.4,
    wide: 4.8,
    rear: 8.4,
    slabs: 1.7,
    foot: 13,
    homes: [
      [1920.5, 313.2, 'right'],
      [1915.6, 312.1],
      [1907.7, 310.5, 'right'],
      [1902.8, 309.4, 'left'],
      [1894.7, 307, 'right'],
      [1890.1, 306],
    ],
  },
  // 28, whose garden begins behind the path, then 26 and 24
  { turn: -167, wide: 8.3, rear: 5.8, foot: 12, homes: [[1877, 279.6, 'right']] },
  { turn: -166.8, wide: 10.1, rear: 5.8, foot: 12, homes: [[1868.8, 277.7, 'right']] },
  { turn: -166.7, wide: 17, rear: 8, foot: 12, homes: [[1858.73, 275.34, 'right']] },
  // 33 and 31
  {
    turn: -167.2,
    wide: 6.4,
    rear: 8,
    slabs: 1.5,
    foot: 11.4,
    homes: [
      [1882.1, 318.6, 'left'],
      [1875.7, 317.1, 'right'],
    ],
  },
]
const shed: [number, number, number, number] = [1.75, 1.2, 1.9, 2.12]

const yard: Yard = {
  paving: [],
  sheds: [],
  edges: [
    {
      kind: 'leaves',
      line: [
        [1931.6, 279.5],
        [1930.2, 290],
        [1927.4, 300.5],
        [1926, 304],
        [1925.6, 316.5],
      ],
      height: 1.9,
      tint: '#5d7f45',
      depth: 1,
    },
  ],
}
for (const { turn, wide, rear, slabs = 2.2, foot, homes } of rows) {
  const t = (turn * Math.PI) / 180,
    [c, s] = [Math.cos(t), Math.sin(t)]
  homes.forEach(([x, z, side], i) => {
    const at = (u: number, v: number): Vec2 => [
      +(x + c * u + s * v).toFixed(2),
      +(z + s * u - c * v).toFixed(2),
    ]
    const first = wide === 8.3 ? 2.6 : 0.12
    yard.paving!.push({
      ring: [
        at(first, rear + slabs),
        at(wide - 0.12, rear + slabs),
        at(wide - 0.12, rear),
        at(wide === 8.3 ? 1.6 : first, rear),
      ],
      finish: i % 3 === 1 ? 'flags:#cfc6b6' : 'flags:#dbd3c3',
    })
    if (side)
      yard.sheds!.push({
        at: at(side === 'left' ? 1.1 : wide - 1.1, foot - 0.85),
        // The doors look at the house.
        yaw: Math.atan2(-s, c),
        size: shed,
        walls: i % 2 ? 'matte:#b39168' : 'matte:#a98a63',
        roof: 'matte:#5c5a56',
        door: i % 2 ? '#a5845c' : '#9b7d58',
      })
  })
}
export { yard }

export default {
  bounds: [1838, 243, 1933, 332],
  trees: [
    [1933.6, 274.6, 7.2, 7.6],
    [1936.8, 319.4, 4.3, 3],
  ],
  ...guards(yard),
} satisfies PlacePlan
