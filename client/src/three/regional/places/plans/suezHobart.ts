import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { plot } from '../../yardPlan'

// Garden trees behind and before the council rows of Hobart Road and the south end of Suez
// Road, a pillar box and two street names. The homes are in streets/w4196804.ts.
//
// The Environment Agency 1 m height survey flown on 11 December 2019 gives the places,
// heights and crowns of the trees. They were moved with the roofs around them, which the map
// draws up to 5 m away. No source names the species, except for the purple plum.

/** Before the white wall of the last house on Coleridge Road. */
export const pillarBox: Vec2 = [2035.15, 1085.17]

/** Street names on two posts beside 108 Suez Road: middle, turn of the front and width. */
export const names: [name: string, at: Vec2, yaw: number, wide: number][] = [
  ['SUEZ ROAD', [2206.2, 1143.5], Math.PI / 2, 1.05],
  ['HOBART ROAD', [2193.8, 1132.9], 2.923, 1.25],
]

const [x, z] = pillarBox
export default {
  bounds: [2033, 1083, 2208, 1145],
  trees: [
    // Purple plum behind the boards on the corner of Coleridge Road, then one behind its neighbour.
    [2056.3, 1090.1, 5, 4.2, 'Prunus'],
    [2065.8, 1085.5, 8.2, 4],
    // Front gardens of 142 and 140 Hobart Road and of 111 Suez Road.
    [2100.5, 1100.5, 4.9, 2.8],
    [2104.3, 1101.1, 4.2, 2.6],
    [2215.7, 1156.6, 4.2, 3.2, 'Malus'],
    // Behind the north side.
    [2105.7, 1067.2, 12.5, 8],
    [2118.5, 1069.5, 14, 8],
    [2132.9, 1076.2, 7.5, 3.5],
    // Behind the south side and beside 108 Suez Road.
    [2126.5, 1150.9, 8.1, 8],
    [2132, 1147.9, 8, 3.5],
    [2142.5, 1152.3, 5.7, 3.6],
    [2181.4, 1139.1, 7, 3.5],
    [2176.2, 1135.9, 6.6, 4.5],
    // Behind 125 Suez Road and 127 Hobart Road.
    // EA peak 10.28 m. Taxus selects the conical evergreen form, species uncertain.
    // Verbcatcher, 26 Nov 2021, https://commons.wikimedia.org/wiki/File:St_Martin%27s_Church_Cambridge.jpg
    [2227.5, 1197.4, 10.3, 6.5, 'Taxus'],
    [2261, 1176.5, 7.4, 3.5],
    [2257.2, 1178.3, 9, 3.5],
  ],
  walls: [
    // The side garden of 106 Suez Road, along the pavement. The same survey shows this hedge.
    [
      'hedge-106',
      [
        [2184.2, 1119.75],
        [2203.2, 1123.95],
      ],
      0.8,
      1.8,
    ],
  ],
  solids: [
    [
      'pillar-box',
      [
        [x - 0.22, z - 0.22],
        [x + 0.22, z - 0.22],
        [x + 0.22, z + 0.22],
        [x - 0.22, z + 0.22],
      ],
      1.4,
    ],
    ...names.map(([name, at, yaw, wide]): [string, ReturnType<typeof plot>, number] => [
      name.toLowerCase().replace(' ', '-'),
      plot(at, yaw, wide, 0.1),
      0.88,
    ]),
  ],
} satisfies PlacePlan
