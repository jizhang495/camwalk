import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { plot, type Quad } from '../../yardPlan'

// A terrace overhangs each of the glazed halls. These are the two short
// returns and the front of glazedHall in mathsCentreParts, including 0.1 m
// for the metal frame. The rest of the mapped outline stays solid.
export const glassHalls: { id: string; first: number; roof: Vec2[]; wall: Vec2[] }[] = [
  {
    id: 'w12861665',
    first: 2,
    roof: [
      [-1027.7, -691.3],
      [-1028.6, -687.7],
      [-1019.3, -685.3],
      [-1018.4, -689.1],
    ],
    wall: [
      [-1027, -691.13],
      [-1027.7, -688.05],
      [-1019.9, -686.25],
      [-1019.2, -689.29],
    ],
  },
  {
    id: 'w12861717',
    first: 8,
    roof: [
      [-1029.9, -653.1],
      [-1028.1, -657.5],
      [-1037, -660.9],
      [-1038.7, -656.4],
    ],
    wall: [
      [-1030.59, -653.37],
      [-1029.13, -657.05],
      [-1036.51, -659.98],
      [-1038.03, -656.15],
    ],
  },
]

// The private walks pass below the landings of the brick stairs. Keep
// both ends of each way. The bends and the narrow cobbled margins are
// estimates fitted between the glazed hall and the outside stair.
// https://commons.wikimedia.org/wiki/File:Centre_for_mathematical_sciences_cambridge_panorama.jpg (16 August 2008)
export const hallWalks: {
  way: string
  spur: string
  bends: Vec2[]
  cobbles: Vec2[]
  foot: Vec2[]
}[] = [
  {
    way: 'w37686744',
    spur: 'w135774042',
    bends: [
      [-1015.9, -686.6],
      [-1019.09, -684.88],
      [-1029.03, -687.17],
      [-1031.34, -690.07],
    ],
    cobbles: [
      [-1027.66, -688.21],
      [-1019.87, -686.42],
      [-1020.15, -685.17],
      [-1021.54, -684.84],
      [-1021.8, -683.71],
      [-1028.34, -685.26],
    ],
    foot: [
      [-1021.78, -684.9],
      [-1020.2, -684.53],
      [-1020.58, -682.87],
      [-1021.98, -683.04],
      [-1021.9, -684.41],
    ],
  },
  {
    way: 'w37686743',
    spur: 'w135774052',
    bends: [
      [-1024.39, -655.35],
      [-1027.56, -657.67],
      [-1037.23, -661.51],
      [-1041.13, -661.97],
    ],
    cobbles: [
      [-1029.16, -656.89],
      [-1036.6, -659.84],
      [-1035.44, -662.76],
      [-1029.19, -660.3],
      [-1029.65, -659.14],
      [-1028.69, -658.09],
    ],
    foot: [
      [-1029.91, -659.24],
      [-1028.38, -658.63],
      [-1027.74, -660.26],
      [-1028.99, -660.96],
      [-1029.69, -659.79],
    ],
  },
]

/** Low brick walls at the east end of the two lawns, open where the middle path runs through. */
export const lawnWalls: Vec2[][] = [
  [
    [-1008.4, -653.2],
    [-1004.9, -658.2],
    [-1002.9, -662.9],
  ],
  [
    [-1000.6, -668.2],
    [-1000.1, -671.6],
    [-999.8, -680.2],
  ],
]
/** Curved benches on the cobbles beside the common room, then the way they open. */
export const benches: [x: number, z: number, turn: number][] = [
  [-1042.6, -688.7, 1.7],
  [-1048.7, -667.6, 0.9],
]
// Only the seats are solid. Leave the open side and the space inside each arc clear.
export const seatAngles = [-2, -1, 0, 1, 2].map((i) => i * 0.86 + Math.PI)
const seats = benches.flatMap(([x, z, turn], i) =>
  seatAngles.map((angle, j): [string, Vec2[], number, number] => {
    const c = Math.cos(turn + angle),
      s = Math.sin(turn + angle)
    const end = (u: number): Vec2 => [x + u * c + 1.45 * s, z - u * s + 1.45 * c]
    return ['bench-' + i + '-' + j, [end(-0.56), end(0.56)], 0.42, 0.455]
  })
)
export const lights: Vec2[] = [
  [-1012, -666.4],
  [-1021.5, -669.4],
  [-1031, -672.4],
  [-1009.4, -670],
  [-1019, -673],
  [-1028.6, -676],
  [-1036, -670.8],
  [-1033.8, -686.6],
  [-993.6, -662.6],
  [-990, -671.6],
  [-985.6, -660],
]
/** Handrail above the sunk garden beside Pavilion E. */
export const pitRail: Vec2[] = [
  [-1000.6, -687.2],
  [-1000.9, -711],
]
/** Steel fence from the library to the gatehouse. */
export const palisade: Vec2[] = [
  [-967.4, -676.6],
  [-971.6, -664.4],
]
/** Shrubs between Clarkson Road and the walk behind them. */
export const belt: Vec2[] = [
  [-1134, -650.4],
  [-1112, -641.6],
  [-1075, -627.4],
  [-1038, -613.2],
  [-1023.1, -607.24],
]

// Newton Institute w12861842. John Sutton, 2 January 2022, CC BY-SA 2.0.
// https://www.geograph.org.uk/photo/7058758
// Metres along the south wall and out towards the road in the building's frame.
// EA last returns at (-1012.4,-606) and (-1011.4,-605.98) below the canopy
// support the plinth position. Estimate its size and the screen from the photo.
export const newtonYaw = -0.3424
export const institute = frameAt([-996, -625.2], newtonYaw)
export const sculpture = institute(-8.65, 23.7)
export const screen: Vec2[] = [
  [-14.3, 14.4],
  [-14.3, 16.7],
  [-7.86, 16.7],
  [-7.86, 14.4],
]
export const stands = [-15.73, -14.84, -12.8, -11.71, -10.88, -9.96, -9.07]
// EA ground dips either side of the crossing at 26–27 m. The west parapet
// starts beyond w37611022. Keep the posts off the axis of w37617246.
export const parapets: Vec2[] = [
  [-5.42, 22.24],
  [-1.68, 19.46],
  [0.06, 19.46],
]
export const bridgeEnd = 27.76
export const posts = [
  ...[-4.96, -2.55, -1.28].map((u) => institute(u, bridgeEnd + 0.06)),
  institute(-13.05, 22.94),
]
/**
 * Outside stairs to the terraces of Pavilions E and F, from the foot to the top, then
 * the edge of the terrace. They stand clear of the walk in front of each hall.
 */
export const stairs: { line: Vec2[]; edge: Vec2 }[] = [
  {
    line: [
      [-1021.8, -683.7],
      [-1025.1, -684.1],
      [-1028.2, -685.3],
    ],
    edge: [-1027.65, -687.45],
  },
  {
    line: [
      [-1029.2, -660.3],
      [-1032.1, -661.9],
      [-1035.4, -662.7],
    ],
    edge: [-1036.2, -660.6],
  },
]
/** Concrete drums at both sides of the doors of the common room. */
const drums: Vec2[] = [
  [-1047.8, -686.8],
  [-1051.85, -673.2],
]
const box = ([x, z]: Vec2, r: number): [Vec2, Vec2, Vec2, Vec2] => [
  [x - r, z - r],
  [x + r, z - r],
  [x + r, z + r],
  [x - r, z + r],
]

// Trees stand where the Environment Agency 1 m survey of December 2019 shows
// their tops. Their kinds are not known, and crowns are estimated.
export default {
  bounds: [-1136, -745, -965, -594],
  homes: ['w135773999', 'w135774098', 'w157567650'],
  ways: [
    'w135774062',
    'w135774064',
    'w135774026',
    'w135774030',
    ...hallWalks.flatMap(({ way, spur }) => [way, spur]),
  ],
  closed: ['w135774026', 'w135774030'],
  walls: [
    ...seats,
    ...lawnWalls.map((line, i): [string, Vec2[], number, number] => ['lawn-' + i, line, 0.36, 0.5]),
    ['pit-rail', pitRail, 0.1, 1.1],
    ['palisade', palisade, 0.12, 2],
    ['belt', belt, 2.6, 1.6],
    ['newton-screen', screen.map(([u, v]) => institute(u, v)), 0.24, 1.94],
    ...parapets.map(([u, from], i): [string, Vec2[], number, number] => [
      'newton-bridge-' + i,
      [institute(u, from), institute(u, bridgeEnd)],
      0.23,
      0.78,
    ]),
  ],
  solids: [
    ...lights.map((p, i): [string, [Vec2, Vec2, Vec2, Vec2], number] => ['light-' + i, box(p, 0.09), 0.98]),
    ['sculpture', plot(sculpture, newtonYaw, 1.24, 1.02), 1.12],
    ...posts.map((p, i): [string, Quad, number] => ['newton-post-' + i, box(p, 0.08), 0.83]),
    ...stands.map((u, i): [string, Quad, number] => [
      'newton-stand-' + i,
      plot(institute(u, 19.5), newtonYaw, 0.06, 0.75),
      0.74,
    ]),
    ...drums.map((p, i): [string, [Vec2, Vec2, Vec2, Vec2], number] => ['drum-' + i, box(p, 2.1), 3]),
    [
      'stair-e',
      [
        [-1021.7, -684.4],
        [-1021.5, -683.1],
        [-1029, -684.4],
        [-1028.5, -686.05],
      ],
      3,
    ],
    [
      'stair-f',
      [
        [-1029.4, -659.7],
        [-1035.5, -661.95],
        [-1035.6, -663.4],
        [-1028.6, -661.1],
      ],
      3,
    ],
  ],
  trees: [
    // Belt along Clarkson Road
    [-1144, -660.5, 8.9, 5],
    [-1147.5, -655.5, 13.5, 7],
    [-1124, -643.5, 9.2, 4.6],
    [-1107, -640.4, 8.2, 4.4],
    [-1096, -636.4, 8.8, 4.6],
    [-1086.5, -633.6, 7.6, 4.2],
    [-1076, -629, 7.7, 4.4],
    [-1065, -624.8, 8, 4.4],
    [-1056.5, -621.6, 7.2, 4],
    [-1047, -617.6, 7.8, 4.2],
    [-1036, -613.4, 8.5, 4.4],
    [-1027, -609.6, 7.7, 4],
    [-1018, -606.2, 8.7, 4.4],
    [-998, -599.4, 9.6, 5],
    [-989, -598.6, 10.4, 5],
    [-981.4, -594.6, 9.4, 4.6],
    // Between the pavilions and the belt
    [-1119, -664.5, 8, 4.4],
    [-1091, -649.2, 5.7, 3.6],
    [-1068.6, -638.6, 5.9, 3.6],
    [-1057.6, -633.6, 5.9, 3.4],
    [-1031, -623.6, 6.3, 3.8],
    [-1012.4, -638, 5.4, 3.4],
    // Beside the cycle way
    [-952.4, -686, 8.6, 4.4],
    [-956, -676, 7.4, 4.2],
    [-950, -666, 9.4, 4.6],
    [-952, -650, 8.7, 4.6],
    [-967.6, -628.6, 5.4, 3.2],
    // Library and the northern lane
    [-973, -717, 7.6, 4.6],
    [-961, -712.4, 6.8, 4.2],
    [-984, -720.6, 6.8, 4.2],
    [-1031.4, -720.6, 8.7, 4.4],
    [-988, -742, 17.5, 9],
    [-977.6, -741.4, 18.5, 9.5],
    [-962.6, -738.4, 11.6, 6],
    [-1005.6, -746.6, 10.1, 5.4],
    [-1029, -752, 9.1, 5],
    [-1060, -756.4, 7.2, 4.4],
    // Gardens across the road
    [-1063.6, -603.6, 15, 6.5],
    [-1148, -631.4, 12, 7],
    [-1163, -613, 14, 8],
  ],
} satisfies PlacePlan
