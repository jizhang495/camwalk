import { frontGuards } from '../../lichfieldFrontsPlan'
import type { PlacePlan } from '../../places'
import type { Yard } from '../../yardPlan'

// Hedges, fences and two flat-roofed garden buildings between the long gardens of Lichfield
// Road, Cowper Road and the end of Coniston Road. All of them come from the Environment Agency
// survey of 11 December 2019, which shows their lines and heights. The map has none of them and no
// photograph shows this ground, so what the walls and fences are made of, the kinds of the hedges
// and what the buildings are used for are estimates.
export const yard: Yard = {
  edges: [
    // The hedge behind 9a, 9 and 8b goes on as a low fence and then as tall bushes.
    {
      kind: 'board',
      line: [
        [2036.6, 1649.5],
        [2053.4, 1654.5],
      ],
      height: 1.45,
      tint: '#8a7a64',
    },
    {
      kind: 'leaves',
      line: [
        [2055.4, 1655.1],
        [2063, 1657.2],
        [2070.4, 1660.8],
      ],
      height: 4,
      tint: '#4f6e39',
      depth: 2.2,
    },
    // Between the gardens of Lichfield Road, from the west
    {
      kind: 'hedge',
      line: [
        [2047.9, 1643],
        [2050.4, 1647],
        [2053.8, 1652.8],
      ],
      height: 2.9,
      tint: '#56743a',
      depth: 1.5,
    },
    {
      kind: 'leaves',
      line: [
        [2056, 1628.4],
        [2061.4, 1632.8],
      ],
      height: 2.3,
      tint: '#6f8a45',
      depth: 2.2,
    },
    {
      kind: 'board',
      line: [
        [2062, 1633.4],
        [2065.6, 1637.6],
        [2074.4, 1647.2],
      ],
      height: 1.5,
      tint: '#7d6c56',
    },
    {
      kind: 'board',
      line: [
        [2063.8, 1623.2],
        [2075, 1635],
      ],
      height: 1.5,
      tint: '#917d64',
    },
    // Overgrown strips at the ends of the gardens of 8a and Cowper Road
    {
      kind: 'leaves',
      line: [
        [2059, 1670.9],
        [2063, 1671.9],
        [2068.4, 1671.4],
      ],
      height: 3.9,
      tint: '#4f6e39',
      depth: 3,
    },
    {
      kind: 'leaves',
      line: [
        [2067.8, 1674.8],
        [2067.3, 1685],
      ],
      height: 3.5,
      tint: '#5d7f45',
      depth: 3,
    },
  ],
  shrubs: [
    [2054.3, 1654.8, 2.6, '#4f6e39'],
    [2065.2, 1689.6, 2.2, '#5d7f45'],
    [2065.2, 1693.8, 3, '#4f7038'],
    [2055.8, 1641, 2.6, '#6f8a45'],
    [2083.9, 1674.2, 2.6, '#6f8a45'],
  ],
}

/** Flat-roofed garden buildings: middle, turn, width, depth, height and walls. Local +Z has the door. */
export const huts: {
  at: [x: number, z: number]
  yaw: number
  wide: number
  deep: number
  high: number
  walls: string
}[] = [
  // At the ends of the gardens of 58 and 60 Cowper Road
  { at: [2076.2, 1665.9], yaw: 1.309, wide: 11.2, deep: 8.6, high: 2.85, walls: 'gault:#a08d72' },
  // Behind 10 and 12 Lichfield Road
  { at: [2043.5, 1638.4], yaw: -2.535, wide: 7.6, deep: 7.8, high: 2.5, walls: 'brick:#94664f' },
]

const { walls, solids } = frontGuards(yard)

export default {
  bounds: [2035, 1622, 2086, 1697],
  walls,
  solids: [
    ...solids,
    ...huts.map(({ at: [x, z], yaw, wide, deep, high }, i): NonNullable<PlacePlan['solids']>[number] => {
      const [c, s] = [Math.cos(yaw), Math.sin(yaw)]
      const at = (u: number, v: number): [number, number] => [x + u * c + v * s, z - u * s + v * c]
      return [
        'hut-' + i,
        [at(-wide / 2, -deep / 2), at(wide / 2, -deep / 2), at(wide / 2, deep / 2), at(-wide / 2, deep / 2)],
        high,
      ]
    }),
  ],
} satisfies PlacePlan
