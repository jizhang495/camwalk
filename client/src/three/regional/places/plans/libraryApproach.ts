import type { Vec2 } from '../../../../geo'
import { frameAt } from '../../solidSpans'
import type { PlacePlan } from '../../places'

// The drive from West Road to the University Library, its parking bays, the car
// park south of the building and the planting on both sides. The mapped lawns
// give the kerbs. Hedges, crowns and heights are from the Environment Agency 1 m
// survey. The photographs stand with the drawings in ../libraryApproach.ts.
// The drive north of the forecourt belongs to another batch.

/** Asphalt in pieces, each a simple outline. */
export const asphalt: Vec2[][] = [
  // From West Road to the way in to the car park. The mapped line runs a metre west of the middle.
  [
    [-594.7, 131.6],
    [-590.5, 131.6],
    [-591.4, 100],
    [-592.3, 60],
    [-593.3, 30.5],
    [-598.4, 30.5],
    [-597.3, 34],
    [-596.75, 60],
    [-595.75, 100],
  ],
  // From the car park turn north to the front of the library.
  [
    [-593.3, 30.5],
    [-593.7, 9],
    [-592.6, 0],
    [-592.45, -9.6],
    [-592.5, -38.3],
    [-588.45, -39.6],
    [-588.6, -76],
    [-588.8, -110.4],
    [-592.6, -111.6],
    [-594.5, -113.2],
    [-594.6, -128.9],
    [-594, -131],
    [-589.4, -132.2],
    [-589.6, -141.6],
    [-594.8, -142.6],
    [-597, -146.4],
    [-600.6, -146.4],
    [-598.7, -143.6],
    [-597.45, -98.2],
    [-600.9, -98.2],
    [-601, -96.8],
    [-600.4, -70.8],
    [-602, -68.9],
    [-602.2, -63.7],
    [-600.9, -62.2],
    [-600.7, -54],
    [-601.9, -51.9],
    [-610.9, -51.5],
    [-610.8, -43.2],
    [-603.2, -42.2],
    [-601.3, -40.5],
    [-600.1, -36.3],
    [-600, -9.8],
    [-601.4, -6.9],
    [-604.3, -5.1],
    [-609.6, -4.9],
    [-609.4, -0.4],
    [-603.1, -0.1],
    [-599.9, 3.2],
    [-598.9, 22],
    [-598.4, 30.5],
  ],
  // The car park between the two lawns, with the way round the lodge.
  [
    [-627.4, -14.3],
    [-627.6, -39.7],
    [-635, -44.5],
    [-648.9, -44.4],
    [-653.8, -45.6],
    [-653.8, -51.3],
    [-610.9, -51.3],
    [-610.8, -41.8],
    [-612.7, -39.3],
    [-611.9, -9.2],
    [-610.5, -6.8],
    [-608.2, -5.2],
    [-608.2, -0.8],
    [-612.6, -1.1],
    [-617.6, -4.6],
    [-619.9, -9],
    [-620.3, -14.3],
  ],
]

/** More hard ground: the way in to Garden Hostel, the cycle yards and the path between them and the drive. */
export const yards: Vec2[][] = [
  [
    [-592.5, -5],
    [-592.5, 0.8],
    [-581.7, 0.6],
    [-581.7, -5.1],
  ],
  [
    [-602.1, -68.8],
    [-602.1, -63.65],
    [-618.5, -63.65],
    [-618.5, -98],
    [-612.6, -98],
    [-612, -68.7],
  ],
  [
    [-620.6, -172.6],
    [-620.4, -143.7],
    [-614.6, -143.7],
    [-614.9, -172.6],
  ],
]
/** Grass that the map leaves out, beside the front of the library and along the path to West Road. */
export const turf: Vec2[][] = [
  [
    [-618.55, -98],
    [-618.55, -71],
    [-623.3, -71],
    [-624, -98],
  ],
  [
    [-625.8, -166.6],
    [-625.2, -143.7],
    [-620.45, -143.7],
    [-620.65, -166.6],
  ],
  [
    [-593.4, 1.2],
    [-593.7, 9],
    [-593.3, 30.5],
    [-592.3, 60],
    [-591.4, 100],
    [-590.8, 128.6],
    [-583.4, 128.6],
    [-584.6, 88],
    [-586.6, 44],
    [-588.4, 41.8],
    [-588.7, 1.2],
  ],
  [
    [-598.4, 30.8],
    [-601.4, 38],
    [-599.4, 44],
    [-599.2, 62.4],
    [-598.4, 100],
    [-597.7, 128.6],
    [-594.8, 128.6],
    [-595.75, 100],
    [-596.75, 60],
    [-597.3, 34],
  ],
  // Both sides of the gate of Ashby Court. Its apron and the bays lie above the grass.
  [
    [-597, -133.4],
    [-588.4, -133.4],
    [-588.4, -108.4],
    [-597, -108.4],
  ],
  // By the south-east corner of the library.
  [
    [-624.6, -71.4],
    [-611.4, -71.4],
    [-611.4, -63.4],
    [-624.6, -63.4],
  ],
  // Verges of the drive north of the forecourt.
  [
    [-603.4, -190],
    [-588.2, -189],
    [-588.2, -141],
    [-596.4, -142.8],
    [-603.4, -143.4],
  ],
  // Lodge, 22 West Road and the road between them.
  [
    [-651, -7.4],
    [-631.8, -7.4],
    [-631.8, 20.4],
    [-651, 19.6],
  ],
  [
    [-646.4, 20.2],
    [-598.8, 20.2],
    [-599.2, 48.2],
    [-641, 50.8],
    [-641.4, 24],
  ],
  [
    [-630.6, 62],
    [-598.4, 61.4],
    [-598.4, 67],
    [-634, 69.4],
  ],
  [
    [-600.6, 66],
    [-597.6, 66],
    [-597, 129.2],
    [-600.2, 129.2],
  ],
  // Burrell's Walk to the library, round the north end and the west side of the bicycle sheds.
  [
    [-738, -184.2],
    [-659.4, -196.9],
    [-599.3, -191.7],
    [-583.6, -190.4],
    [-583.6, -174.4],
    [-626.4, -174.4],
    [-626.4, -186.6],
    [-680.2, -186.6],
    [-680.2, -176.6],
    [-693, -177],
    [-714.8, -175],
    [-722.6, -171.8],
    [-724, -166],
    [-738, -166],
  ],
  // Between the path south of the library and the playing field.
  [
    [-711, -57.4],
    [-678, -57.4],
    [-678, -50.6],
    [-655.4, -50.4],
    [-655.4, -48],
    [-711, -50.6],
  ],
]

/** Service yards of the library. The map has only the ways into them, so their asphalt is an estimate. */
export const service: Vec2[][] = [
  [
    [-723.8, -168],
    [-717, -167],
    [-716.6, -73.4],
    [-638.8, -73],
    [-638.8, -63.8],
    [-675.6, -63.8],
    [-675.6, -61.4],
    [-722.6, -61.6],
  ],
  [
    [-680.4, -176.4],
    [-641, -176.4],
    [-641, -166.4],
    [-717.6, -166.4],
    [-722.6, -169.6],
    [-714.4, -174.4],
    [-693, -176.4],
  ],
]

/** Head of the bays at a distance south or north, from the mapped verge. */
export const bayHead = (z: number) => -588.45 - ((-39.6 - z) * 0.35) / 70.8
const bayDepth = 4.8
type Bay = { from: Vec2; to: Vec2 }
/** Painted divisions of the bays under the trees, each from the kerb to the drive. */
const rows = [
  { from: -42.3, to: -108.4, n: 27 },
  { from: -133.4, to: -140.75, n: 3 },
]
export const divisions: Bay[] = rows.flatMap(({ from, to, n }) =>
  Array.from({ length: n + 1 }, (_, i) => {
    const z = from + ((to - from) * i) / n,
      x = bayHead(z)
    return { from: [x - 0.15, z] as Vec2, to: [x - bayDepth, z] as Vec2 }
  })
)
/** The long line across the mouths of the bays. */
export const mouthLines: Vec2[][] = rows.map(({ from, to }) =>
  [from, to].map((z): Vec2 => [bayHead(z) - bayDepth, z])
)

/** Stone kerbs of the lawns and of the verge under the planes. */
export const kerbs: Vec2[][] = [
  [
    [-602, -68.9],
    [-600.4, -70.8],
    [-601, -96.8],
    [-602.2, -98.15],
  ],
  [
    [-610.9, -51.7],
    [-601.9, -51.9],
    [-600.7, -54],
    [-600.9, -62.2],
    [-603, -63.6],
  ],
  [
    [-600, -9.8],
    [-600.1, -36.3],
    [-601.3, -40.5],
    [-603.2, -42.2],
    [-606.5, -43.2],
    [-610.8, -41.8],
    [-612.7, -39.3],
    [-611.9, -9.2],
    [-610.5, -6.8],
    [-608.2, -5.2],
    [-604.3, -5.1],
    [-601.4, -6.9],
    [-600, -9.8],
  ],
  [
    [-608.3, -0.6],
    [-603.1, 0],
    [-599.9, 3.2],
    [-598.9, 22],
    [-598.45, 27],
  ],
  [
    [-592.4, -5.2],
    [-592.45, -9.6],
    [-592.5, -38.3],
    [-588.4, -39.6],
    [-588.55, -76],
    [-588.75, -110.4],
    [-592.6, -111.5],
    [-594.4, -113.1],
  ],
  [
    [-594, -130.9],
    [-589.35, -132.2],
    [-589.55, -141.6],
    [-594.8, -142.6],
    [-597, -146.4],
  ],
  [
    [-593.7, 9],
    [-593.3, 30.5],
    [-592.3, 60],
    [-591.4, 100],
    [-590.75, 128.4],
  ],
  [
    [-627.4, -14.6],
    [-627.6, -39.7],
    [-635, -44.4],
    [-648.9, -44.3],
  ],
]
/** Double yellow lines at the edge of the asphalt, on the right of each line. */
export const yellow: Vec2[][] = [
  [
    [-593.3, 30.5],
    [-592.3, 60],
    [-591.4, 100],
    [-590.8, 127],
  ],
  [
    [-608.2, -5.2],
    [-604.3, -5.1],
    [-601.4, -6.9],
    [-600, -9.8],
    [-600.1, -13],
  ],
]
/** The West Road repair is located by the tree row in Sutton’s 2024 view. Keep the surveyed grade. */
export const tables: Vec2[] = [
  [107.7, 111.9],
  [-27.5, -23.5],
]

/** White line between the walkway below the library and the drive. */
export const walkwayLine: Vec2[] = [
  [-596.05, -50.8],
  [-597.4, -98.2],
  [-598.62, -143.4],
]

export type ParkedCar = { centre: Vec2; yaw: number; scale: number; height: number; paint: number }
const parked = (x: number, z: number, yaw: number, paint: number): ParkedCar => ({
  centre: [x, z],
  yaw,
  paint,
  scale: 1 - (paint % 3) * 0.058,
  height: paint % 2 ? 1.05 : 0.982,
})
const east = Math.PI / 2,
  west = -Math.PI / 2
// Which bays are taken, the paint of the cars and the way they face are illustrative.
export const cars: ParkedCar[] = [
  ...(
    [
      [0, 3, east],
      [1, 6, east],
      [3, 2, west],
      [4, 0, east],
      [7, 4, east],
      [8, 1, east],
      [11, 5, west],
      [12, 7, east],
      [15, 6, east],
      [16, 2, east],
      [19, 3, west],
      [22, 4, east],
      [23, 1, east],
      [25, 0, east],
    ] as const
  ).map(([i, paint, yaw]) => {
    const z = -42.3 - ((i + 0.5) * 66.1) / 27
    return parked(bayHead(z) - 2.55, z, yaw, paint)
  }),
  // Along the lawn with the clipped yew, as in the view of February 2008.
  parked(-598.95, -14.4, 0, 4),
  parked(-598.98, -20.1, 0, 2),
  // Car park, first the row at the lawn with the yew.
  ...(
    [
      [-37.6, 1, east],
      [-35.1, 4, east],
      [-30, 2, west],
      [-27.5, 5, east],
      [-22.5, 6, east],
    ] as const
  ).map(([z, paint, yaw]) => parked(-614.95, z, yaw, paint)),
  ...(
    [
      [-38.4, 7, west],
      [-35.9, 3, west],
      [-30.9, 0, east],
      [-25.9, 4, west],
      [-23.4, 1, west],
    ] as const
  ).map(([z, paint, yaw]) => parked(-625.05, z, yaw, paint)),
]
/** Divisions in the car park. Their pitch follows the cars and is an estimate. */
export const yardDivisions: Bay[] = [
  ...Array.from({ length: 11 }, (_, i): Bay => {
    const z = -16.25 - i * 2.5
    return { from: [-612.75, z], to: [-617.4, z] }
  }).filter(({ from }) => from[1] > -39.2),
  ...Array.from({ length: 9 }, (_, i): Bay => {
    const z = -19.65 - i * 2.5
    return { from: [-627.35, z], to: [-622.6, z] }
  }),
]

type Hedge = {
  name: string
  line: Vec2[]
  height: number
  depth: number
  kind: 'hornbeam' | 'beech' | 'garden'
}
export const hedges: Hedge[] = [
  // West Road to the drives, both in the view of August 2024.
  {
    name: 'west',
    line: [
      [-600.2, 38.6],
      [-598.6, 44],
      [-598.25, 60],
      [-597.75, 80],
      [-597.3, 100],
      [-596.75, 126.4],
    ],
    height: 2.84,
    depth: 1.6,
    kind: 'hornbeam',
  },
  {
    name: 'east',
    line: [
      [-586.9, 44.4],
      [-586.3, 70],
      [-585.8, 88],
      [-585.2, 104],
      [-584.7, 126.8],
    ],
    height: 2.64,
    depth: 1.5,
    kind: 'hornbeam',
  },
  // Young beech round the lawn with the yew. The view of January 2014 shows it from far away.
  {
    name: 'lawn-west',
    line: [
      [-611.5, -12.4],
      [-611.9, -27.6],
    ],
    height: 1.05,
    depth: 0.6,
    kind: 'beech',
  },
  {
    name: 'lawn-north',
    line: [
      [-611.6, -39.1],
      [-609.7, -41.1],
      [-606.5, -42.3],
      [-603.7, -41.7],
      [-601.9, -40],
      [-600.8, -36.2],
      [-600.75, -29.2],
    ],
    height: 0.95,
    depth: 0.6,
    kind: 'beech',
  },
  // Garden of the lodge, and the front of 22 West Road.
  {
    name: 'lodge',
    line: [
      [-631.6, 3.4],
      [-631.6, 14.6],
      [-634.4, 17.4],
      [-645.8, 20.4],
    ],
    height: 1.7,
    depth: 0.8,
    kind: 'garden',
  },
  {
    name: 'lodge-south',
    line: [
      [-630.4, 20.2],
      [-616.2, 20.4],
    ],
    height: 1.5,
    depth: 0.9,
    kind: 'garden',
  },
  {
    name: 'west-road-22',
    line: [
      [-661, 66.8],
      [-634.4, 65.2],
    ],
    height: 1.35,
    depth: 0.8,
    kind: 'garden',
  },
]

/** The great clipped yew. The view of February 2008 shows its smooth dome, the survey its size. */
export const topiary = { at: [-603, -24.9] as Vec2, height: 3.65, width: 5.5 }

/** Lamp standards like those of the library, by eye from views of 2008, 2014 and 2018, good to about 3 m. */
export const lamps: Vec2[] = [
  [-601, -12.2],
  [-585.3, -109.2],
  [-585.6, -52.4],
]
// The two slender lamps visible above the west hedge have short eastward arms.
// Positions estimated from the head heights and perspective of the August photograph.
export const vergeLamps: Vec2[] = [
  [-596.54, 84.8],
  [-597.35, 46.8],
]

/** Approximately two posts per tree interval in the foreground. Stay on the grass. */
export const postHeight = 0.69
export const posts: Vec2[] = Array.from({ length: 17 }, (_, i) => {
  const z = 36 + i * 5.7
  return [-592.95 + (z - 30) * 0.0275, z]
})

/** Steel hoops behind the screen walls, square to the front of the library. */
export const stands = [
  { from: [-614.6, -95.4], to: [-613.85, -73.2], n: 20 },
  { from: [-617.2, -169.8], to: [-616.7, -147.6], n: 20 },
] as { from: Vec2; to: Vec2; n: number }[]

// The December 2019 first returns form a broad dome below the tower.
export const lodgeTree: [number, number, number, number, string] = [-605, 15.2, 16.1, 18, 'Taxus']
export const vergeTrees = [33, 44, 55, 67, 78, 90, 101, 113, 123].map(
  (z, i): [number, number, number, number] => [
    -592.15 + (z - 36) * 0.0268,
    z,
    z === 113 ? 5.2 : 5.2 + ((i * 7) % 5) * 0.32,
    2.6 + ((i * 3) % 4) * 0.21,
  ]
)

const carBox = ({ centre, yaw, scale }: ParkedCar): [Vec2, Vec2, Vec2, Vec2] => {
  const at = frameAt(centre, yaw),
    [w, l] = [0.905, 2.2 * scale]
  return [at(-w, -l), at(w, -l), at(w, l), at(-w, l)]
}
const square = ([x, z]: Vec2, r: number): [Vec2, Vec2, Vec2, Vec2] => [
  [x - r, z - r],
  [x + r, z - r],
  [x + r, z + r],
  [x - r, z + r],
]

export default {
  bounds: [-738, -197, -581, 132],
  ways: ['w3997846', 'w133762365', 'w133762374', 'w26378155'],
  trees: [
    // Planes in front of Thirkill Court and the Ashby Court range. The winter survey gives
    // their stems and hardly any crown, so the spread is from views of 2008 and 2012.
    [-585.2, -98.4, 9.8, 6.2, 'Platanus'],
    [-585.2, -90.2, 10.6, 6.6, 'Platanus'],
    [-585.2, -80.7, 10.2, 6.4, 'Platanus'],
    [-584.8, -71.6, 9.6, 6.2, 'Platanus'],
    [-584.8, -62.6, 9, 5.8, 'Platanus'],
    [-585.2, -137.4, 9.8, 6, 'Platanus'],
    // Evergreen oaks and the pine south of them. They hide the drive from Garden Hostel.
    [-583.8, -31.8, 15.6, 14.6, 'Taxus'],
    [-583.4, -17, 13.7, 9.4, 'Pinus'],
    lodgeTree,
    [-583, 9.6, 12.1, 13, 'Taxus'],
    [-582.6, 24.9, 9.1, 4.6],
    // Four upright evergreens on the lawns below the library, where the map has plain trees.
    [-606.8, -164.3, 4.5, 2.7, 'Cupressus'],
    [-606.9, -151.2, 4, 2.7, 'Cupressus'],
    [-604.9, -90.5, 5.4, 3.4, 'Cupressus'],
    [-604.6, -76.9, 5.4, 3, 'Cupressus'],
    // The survey has nothing here yet, so this mapped tree must be young.
    [-603, -59.9, 3.8, 2],
    // Stands inside the clipped dome, in place of the mapped tree.
    [-602.7, -25.2, 2.5, 1.8, 'Taxus'],
    [-648.6, -4.6, 5, 3.6],
    // The west lawn, with the pair in front of the south door.
    [-628.8, -33.8, 13.3, 7],
    [-631.8, -37.6, 14, 7.4],
    [-645.1, -18.4, 4.6, 2.8],
    [-638.1, -18.6, 3.6, 2.2],
    [-633.1, -17.6, 5.1, 2.6],
    // Gardens of the lodge and of the two houses.
    [-627.1, 16.6, 6.7, 5.4],
    [-621.4, 17.6, 6.6, 5],
    [-644, 11.8, 14.2, 7],
    [-638.1, 38.9, 6.1, 4.4],
    // Young trees between the drive and the path from West Road, with the path in view from 2024.
    [-592.55, 8.4, 6.5, 3.4],
    ...vergeTrees,
  ],
  walls: hedges.map(({ name, line, height, depth }) => [name + '-hedge', line, depth, height]),
  solids: [
    ...cars.map((car, i): [string, [Vec2, Vec2, Vec2, Vec2], number] => ['car-' + i, carBox(car), 1.4]),
    ...lamps.map((at, i): [string, [Vec2, Vec2, Vec2, Vec2], number] => ['lamp-' + i, square(at, 0.2), 3]),
    ...vergeLamps.map((at, i): [string, [Vec2, Vec2, Vec2, Vec2], number] => [
      'verge-lamp-' + i,
      square(at, 0.07),
      4.7,
    ]),
    ...posts.map((at, i): [string, [Vec2, Vec2, Vec2, Vec2], number] => [
      'post-' + i,
      square(at, 0.065),
      postHeight,
    ]),
    [
      'yew',
      [
        [-605.2, -27.1],
        [-600.9, -27.1],
        [-600.9, -22.7],
        [-605.2, -22.7],
      ],
      3.4,
    ],
    ...stands.map(({ from, to }, i): [string, [Vec2, Vec2, Vec2, Vec2], number] => {
      // The row stands square to the map, half way between both ends.
      const w = 0.85,
        x = (from[0] + to[0]) / 2
      return [
        'stands-' + i,
        [
          [x - w, from[1] - 0.3],
          [x + w, from[1] - 0.3],
          [x + w, to[1] + 0.3],
          [x - w, to[1] + 0.3],
        ],
        1,
      ]
    }),
  ],
} satisfies PlacePlan
