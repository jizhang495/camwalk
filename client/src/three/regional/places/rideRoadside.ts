import type { Vec2 } from '../../../geo'
import { terrain, type Kit } from '../../kit'
import { arrow, board, busStop, column, cycle, signal } from '../madingleyFurniture'
import {
  bend,
  blisters,
  dropped,
  kerb,
  landing,
  lip,
  low,
  pairs,
  patch,
  road,
  seg,
  strip,
  stripe,
} from '../madingleyRoad'
import type { Place } from '../placePainters'
import { along, pave } from '../placeParts'
import { thicket, tuft } from '../ruralParts'
import { paintYard } from '../yardParts'
import plan, {
  bays,
  buttons,
  cars,
  gateway,
  lamps,
  noses,
  rails,
  signs,
  signals,
  stops,
} from './plans/rideRoadside'

// Madingley Road at the Park & Ride and Eddington Avenue. Geograph 3561137
// (13 July 2013) shows the fork and entrance signs, before the signal works.
// Use the later junctions in the West Cambridge Section 106 agreement (Stantec
// note of 14 September 2022, §3.2), Geograph 7525029 (25 June 2023) and the
// September 2025 North West Cambridge Transport Assessment, pp. 35, 39 and 48.
// WSP July 2025, CPPF alternative engineering assessment, §2.10, records
// both cycle reservoirs, flags and the bus stop cage on the south side.
// Fit the kerbs to the mapped crossings, paths and the EA 1 m survey. Kerb
// radii, islands, posts, paint, gateway lettering and parked cars are estimates.
const tar = 'asphalt:#aaa9a3',
  path = 'asphalt:#baa89d',
  turf = 'grass:#899f55',
  white = 'marking:#dfddd2',
  faded = 'marking:#c3bfb3'

// Run both edges from west to east. The north edge follows the two forks
// to their single-carriageway ends. The western fork is the car park loop.
const west = bend([
  -2470.19, -1088.92, 0, -2441, -1077.83, 0, -2426.9, -1073.2, 0, -2408, -1069.92, 0, -2392, -1067.42, 0,
  -2376.7, -1066.02, 7.1, -2376.13, -1082.5, 0, -2376.54, -1093.78, 5, -2383.63, -1105.48, 0,
])
const fork = bend([
  -2380.67, -1107.52, 0, -2373.64, -1097.24, 1.12, -2373.84, -1103.25, 0, -2373.11, -1110.85, 0, -2369.36,
  -1121.45, 0, -2364.12, -1129.66, 0,
])
const middle = bend([
  -2358.58, -1126.51, 0, -2362.98, -1118.69, 0, -2365.62, -1109.56, 0, -2366.12, -1103.2, 0, -2365.99, -1093.24,
  8, -2362.87, -1082.78, 6.4, -2362.48, -1065.07, 6.3, -2338.72, -1063.39, 0, -2317.8, -1062.95, 0, -2291.2,
  -1062.26, 0, -2280.35, -1062.32, 0, -2268.97, -1062.84, 8.4, -2256.06, -1074.2, 2.5, -2249.04, -1083.75, 0,
  -2242.66, -1093.17, 0, -2217.04, -1124.81, 0, -2201.3, -1142.86, 0,
])
const east = bend([
  -2196.3, -1139.74, 0, -2209.13, -1115.82, 0, -2228.46, -1083.43, 0, -2240.95, -1063.09, 10.6, -2218.52,
  -1063.47, 0, -2202.13, -1063.53, 0, -2172, -1060.19, 0, -2143.01, -1056.29, 0,
])
const southWest = bend([
  -2472.79, -1075.11, 0, -2444.22, -1064.17, 0, -2426.9, -1058.55, 0, -2421, -1057.34, 0, -2394.91, -1051.59, 0,
  -2370.2, -1048.47, 0, -2351.5, -1046.61, 0, -2320, -1045.61, 0, -2287.2, -1045.99, 0, -2273.18, -1046.21, 8.1,
  -2273.72, -1039.45, 0, -2274.83, -974.57, 0,
])
const southEast = bend([
  -2268.97, -973.83, 0, -2255.49, -1033.56, 0, -2253.59, -1045.96, 8.2, -2231.36, -1046.32, 0, -2222.1,
  -1047.21, 0, -2201, -1047.95, 0, -2172, -1048.72, 0, -2153, -1049.1, 0, -2143.59, -1048.31, 0,
])

// Keep the through route above the separately mapped path surfaces. The
// cycleway and footpath meet a flush blister strip at each crossing.
function* surfaces(k: Kit) {
  // The mapped cycleway cuts inside the carriageway as the approach widens.
  // Carry the path around the back of the signal to the entrance landing.
  pave(
    k,
    pairs([
      -2420.13, -1075.39, -2414.17, -1073.78, -2407.5, -1072.56, -2399, -1071.58, -2392, -1070.59, -2387.14,
      -1070.04, -2383, -1071.61, -2378.6, -1074.55, -2378.6, -1071.65, -2383.57, -1068.6, -2386.1, -1067.42,
      -2392, -1067.96, -2408, -1070.47, -2420.87, -1072.58,
    ]),
    -0.008,
    'asphalt:#c6c1b7'
  )
  pave(k, [...west, ...fork, ...middle, ...east, ...[...southWest, ...southEast].reverse()], road, tar)
  yield
  for (const [edge, side, spots, w, finish] of [
    [west, -1, [[-2376.43, -1073.02]], 0.68, turf],
    [fork, -1, [], 0.46, turf],
    [
      middle,
      -1,
      [
        [-2362.57, -1072.44],
        [-2280.3, -1062.32],
        [-2249.04, -1083.75],
      ],
      1.58,
      path,
    ],
    [
      east,
      -1,
      [
        [-2230.72, -1079.76],
        [-2218.51, -1063.47],
        [-2145.2, -1057],
      ],
      0.75,
      path,
    ],
    [
      southWest,
      1,
      [
        [-2348.4, -1046.5],
        [-2286.98, -1045.99],
        [-2273.71, -1039.23],
      ],
      1.33,
      path,
    ],
    [
      southEast,
      1,
      [
        [-2255.42, -1034.36],
        [-2231.54, -1046.32],
      ],
      1.52,
      path,
    ],
  ] as [Vec2[], 1 | -1, Vec2[], number, string][]) {
    const curb = dropped(edge, spots, 1.85)
    terrain(k, () => {
      kerb(k, low(curb, 0.54), side)
      lip(k, low(curb, 0.32), side, w, -0.012, finish)
      for (const spot of spots) if (spot[0] < -2150) landing(k, edge, spot, side * 1.2)
    })
    yield
  }
  // Waiting areas behind the dropped edges. None of these redirects a mapped path.
  terrain(k, () => {
    for (const [a, b, w] of [
      [[-2376.26, -1076.37], [-2376.57, -1069.62], 2.79],
      [[-2362.33, -1075.58], [-2362.14, -1069.22], -3.71],
      [[-2283.4, -1062.61], [-2277.66, -1062.7], -3.14],
      [[-2221.35, -1063.72], [-2216.12, -1063.8], -2.75],
      [[-2234.2, -1046.04], [-2228.8, -1046.12], 3.1],
      [[-2254.79, -1036.92], [-2255.54, -1032.23], -2.64],
    ] as [Vec2, Vec2, number][])
      strip(k, [a, b], Math.min(0, w), Math.max(0, w), 0.001, 0.001, path)
  })
  yield
}

// Follow the stagger of each pair of crossings. The lowered parts are on
// opposite sides of a refuge, leaving the connecting footway open.
const islands: [Vec2[], Vec2[]][] = [
  [
    bend(
      [
        -2414.63, -1064.61, 0.54, -2393.8, -1060.98, 0, -2385.23, -1059.22, 0.7, -2385.48, -1056.63, 0.67,
        -2394.63, -1057.96, 0, -2414.77, -1063.45, 0.54,
      ],
      true
    ),
    [],
  ],
  [
    bend(
      [-2372.38, -1067.09, 0.7, -2371.52, -1077.43, 0.71, -2369.38, -1077.23, 0.72, -2369.96, -1067.01, 0.72],
      true
    ),
    seg(-2371.92, -1072.81, -2369.66, -1072.62),
  ],
  [
    bend(
      [
        -2355.1, -1057.13, 0.58, -2338.2, -1056.3, 0, -2294, -1055.98, 0, -2276.29, -1056.19, 0.67, -2276.35,
        -1053.31, 0.66, -2294, -1053.04, 0, -2336.8, -1053.36, 0, -2355.17, -1054.14, 0.61,
      ],
      true
    ),
    seg(-2280.18, -1056.13, -2287.11, -1053.16),
  ],
  [
    bend(
      [-2235.65, -1057.61, 0.7, -2214.46, -1057.97, 0.68, -2214.43, -1054.4, 0.71, -2235.62, -1053.99, 0.68],
      true
    ),
    seg(-2218.31, -1057.89, -2231.69, -1054.07),
  ],
  [
    bend(
      [
        -2247.96, -1076.51, 0.74, -2241.06, -1087, 0, -2225.52, -1103.47, 0.56, -2224.4, -1102.64, 0.5,
        -2236.02, -1084.47, 0, -2245.32, -1075.03, 0.73,
      ],
      true
    ),
    seg(-2245.21, -1080.69, -2236.55, -1083.93),
  ],
  [
    bend(
      [
        -2269.52, -1001.5, 0.44, -2266.74, -1034.16, 0, -2265.93, -1043.19, 0.64, -2262.04, -1043.11, 0.75,
        -2262.46, -1034, 0, -2268.59, -1001.39, 0.42,
      ],
      true
    ),
    seg(-2266.25, -1039.34, -2262.45, -1034.42),
  ],
]
function* refuges(k: Kit) {
  for (const [ring, spots] of islands) {
    pave(k, ring, 0.002, 'asphalt:#a69e8f')
    const edge = dropped(ring, spots, 1.87)
    terrain(k, () => {
      kerb(k, low(edge, 0.59), 1, true)
      for (const spot of spots) {
        // The east return has a broader, ten-slab pad across the island.
        if (spot[0] > -2220) blisters(k, [-2220.33, -1057.69], [-2216.33, -1057.76], 0.86, 'tactile:#ca8a7b')
        else landing(k, ring, spot, 0.81, 'tactile:#ca8a7b')
      }
    })
    yield
  }
}

// Square studs bound each crossing. Keep the asphalt between them clear.
function* markings(k: Kit) {
  terrain(k, () => {
    for (const [x, z, u, v] of [
      [-2376.27, -1072.99, -2371.94, -1072.78],
      [-2369.69, -1072.64, -2362.61, -1072.38],
      [-2280.29, -1062.26, -2280.12, -1056.23],
      [-2287.13, -1053.05, -2286.98, -1046.09],
      [-2218.53, -1063.38, -2218.32, -1057.98],
      [-2231.66, -1053.99, -2231.51, -1046.39],
      [-2248.93, -1083.7, -2245.29, -1080.79],
      [-2236.45, -1083.88, -2230.8, -1079.8],
      [-2273.62, -1039.26, -2266.34, -1039.32],
      [-2262.4, -1034.27, -2255.49, -1034.37],
    ])
      for (const r of [-1.82, 1.82]) stripe(k, seg(x, z, u, v), r, 0.11, faded, 0.17, 0.49)

    // Stop bars and the worn red cycle lane east of the crossing.
    for (const [x, z, u, v] of [
      [-2392.09, -1067.21, -2393.02, -1061.06],
      [-2369.42, -1075.23, -2363.12, -1074.87],
      [-2349.58, -1053.71, -2350.13, -1046.7],
      [-2283.68, -1062.19, -2283.51, -1056.21],
      [-2227.88, -1054.02, -2227.75, -1046.9],
      [-2236.58, -1088.56, -2230.12, -1083.95],
      [-2273.57, -1036.58, -2266.69, -1036.54],
    ])
      stripe(k, seg(x, z, u, v), 0, 0.21, white)
    for (const [bar, depth, x, z, yaw] of [
      [seg(-2392.09, -1067.21, -2393.02, -1061.06), 4.3, -2394.71, -1064.44, -1.71],
      [seg(-2349.58, -1053.71, -2350.13, -1046.7), -4.3, -2347.71, -1050.05, 1.48],
    ] as [Vec2[], number, number, number, number][]) {
      strip(k, bar, Math.min(0, depth), Math.max(0, depth), patch, patch, 'asphalt:#b3786d')
      stripe(k, bar, depth, 0.21, white)
      cycle(k, x, z, yaw)
    }
    const red = pairs([-2215.92, -1063.18, -2202.23, -1063.31, -2186.17, -1061.72])
    strip(k, red, 0.05, 1.53, patch, patch, 'asphalt:#c07d6d')
    stripe(k, red, 1.56, 0.1, faded, 1.1, 1.35)
    cycle(k, -2213.85, -1062.37, -1.56)
    cycle(k, -2193.7, -1061.68, -1.67)
  })
  yield
  terrain(k, () => {
    for (const line of [
      pairs([-2471.49, -1082, -2444, -1071.49, -2425.5, -1065.98, -2415, -1064.16]),
      pairs([
        -2470.39, -1085.37, -2442.62, -1074.73, -2425.22, -1069.48, -2412.12, -1067.33, -2397.15, -1064.92,
      ]),
      pairs([
        -2472.59, -1078.63, -2445.41, -1068.21, -2427.14, -1062.3, -2415, -1059.98, -2395, -1054.8, -2386.1,
        -1053.98,
      ]),
      seg(-2351.21, -1060.11, -2283.74, -1059.09),
      seg(-2345.37, -1050.11, -2291.15, -1049.34),
      seg(-2227.37, -1050.85, -2188.3, -1050.79),
      pairs([-2214.18, -1056.43, -2202, -1056.86, -2174, -1054.6, -2143.31, -1052.26]),
      seg(-2233.6, -1086.62, -2222.6, -1102.45),
      seg(-2269.96, -1036.19, -2271.01, -1004.24),
      seg(-2269.01, -1001.17, -2271.92, -974.6),
      seg(-2224.4, -1103.72, -2198.99, -1140.79),
    ])
      stripe(k, line, 0, 0.12, white, 3.45, 2.58)
    // Lanes through the entrance, and the split between the car park loop
    // and the two-way bus access. Exit traffic fans out before the lights.
    for (const line of [
      seg(-2385.54, -1059.44, -2355.02, -1057.47),
      seg(-2385.7, -1056.5, -2355.07, -1053.98),
      seg(-2366.14, -1075, -2366.96, -1085.52),
      pairs([
        -2370.54, -1077.83, -2369.03, -1086.15, -2369.96, -1102.98, -2369.24, -1110.05, -2366.01, -1120.1,
      ]),
    ])
      stripe(k, line, 0, 0.11, white, 1.78, 1.12)
    stripe(k, bend([-2373.97, -1097.2, 0, -2370.28, -1090.01, 4.25, -2371.51, -1084.8, 0]), 0, 0.15, white)
    stripe(k, seg(-2371.39, -1085.11, -2369.46, -1085.14), 0, 0.16, white, 0.5, 0.26)
    for (const [x, z, yaw, turn] of [
      [-2400.2, -1066.41, -1.72, -1],
      [-2400.7, -1063.51, -1.72, 0],
      [-2338.48, -1051.87, 1.57, 1],
      [-2338.61, -1048.36, 1.57, 0],
      [-2292.41, -1057.57, -1.55, 1],
      [-2292.5, -1060.57, -1.55, 0],
      [-2218.52, -1052.56, 1.55, 1],
      [-2218.4, -1048.83, 1.55, 0],
      [-2230.77, -1095.04, 2.51, 1],
      [-2227.54, -1092.61, 2.53, 0],
    ] as [number, number, number, -1 | 0 | 1][])
      arrow(k, x, z, yaw, turn)
  })
  yield
  // Dark carriageway repairs and the tarred seams parallel to the traffic.
  terrain(k, () => {
    for (const [x, z, u, v, w] of [
      [-2430, -1068.3, -2411.8, -1064.33, 0.51],
      [-2363.81, -1076.96, -2364.44, -1082.57, 0.27],
      [-2335.54, -1061.84, -2302.21, -1061.08, 0.52],
      [-2320.2, -1048.03, -2287.72, -1048.4, 0.23],
      [-2252, -1050.4, -2229.04, -1051.16, 0.38],
      [-2226.4, -1059.1, -2210.9, -1059.39, 0.44],
      [-2230, -1053.26, -2215.7, -1053.51, 0.12],
      [-2192.06, -1058.21, -2173.66, -1056.19, 0.63],
    ])
      strip(k, seg(x, z, u, v), 0, w, patch, patch, 'asphalt:#999891')
  })
}

// Low one-sided keep-left globes. Looking back across Madingley Road, the
// nearest one is seen edge on, with a pale shell behind the yellow reflector.
function keepLeft(k: Kit, x: number, z: number, yaw: number) {
  k.at(x, 0, z, yaw, () => {
    const shell = 'enamel:#e4e0cf'
    k.box(0, 0.015, 0, 0.35, 0.075, 0.26, 'matte:#a5a296')
    k.box(0, 0.48, 0, 0.35, 0.93, 0.24, shell, 0.04)
    k.cyl(0, 0.9, 0, 0.177, 0.177, 0.237, shell, 16, Math.PI / 2)
    k.box(0, 0.46, 0.122, 0.28, 0.56, 0.012, 'enamel:#ecb925')
    k.box(0, 0.36, 0.131, 0.29, 0.09, 0.01, shell)
    k.cyl(0, 0.86, 0.131, 0.168, 0.168, 0.025, shell, 16, Math.PI / 2)
    k.cyl(0, 0.86, 0.146, 0.147, 0.147, 0.012, 'enamel:#265b99', 16, Math.PI / 2)
    k.box(0, 0.86, 0.154, 0.033, 0.187, 0.006, '#f9f7ed', 0, 0, -0.77)
    k.box(-0.067, 0.84, 0.154, 0.028, 0.105, 0.006, '#f9f7ed')
    k.box(-0.034, 0.802, 0.154, 0.094, 0.028, 0.006, '#f9f7ed')
  })
}

function button(k: Kit, x: number, z: number, yaw: number, h: number) {
  k.at(x, 0, z, yaw, () => {
    const dark = 'metal:#3e4142',
      yellow = 'enamel:#deb535'
    k.cyl(0, h / 2 - 0.05, 0, 0.051, 0.061, h + 0.1, dark, 9)
    k.cyl(0, h > 2 ? 1.9 : 1.35, 0, 0.058, 0.06, 0.19, '#dbd9cd', 9)
    k.box(0, 1.06, 0.087, 0.152, 0.27, 0.11, yellow)
    k.box(0, 1.07, 0.151, 0.132, 0.24, 0.026, '#232425')
    k.cyl(0, 1.03, 0.169, 0.041, 0.041, 0.018, 'metal:#bbb6a2', 10, Math.PI / 2)
    if (h > 2) {
      k.box(0, 1.43, 0.104, 0.176, 0.39, 0.12, '#202224')
      k.box(0, 1.43, 0.17, 0.154, 0.36, 0.017, yellow)
      k.box(0, 1.43, 0.182, 0.131, 0.331, 0.011, '#1e2020')
      k.box(0, 1.5, 0.191, 0.054, 0.071, 0.008, '!#bf382d')
    }
  })
}

function signsAtFork(k: Kit) {
  const [park, gate] = signs
  board(
    k,
    [park[0], park[1]],
    park[2],
    {
      w: 1.63,
      h: 0.93,
      foot: 0.85,
      back: '#eeece3',
      lines: [
        ['Park & Ride', 0.37],
        ['←  Car park', 0.35],
      ],
    },
    '#202532'
  )
  board(
    k,
    [gate[0], gate[1]],
    gate[2],
    {
      w: 1.63,
      h: 0.91,
      foot: 0.88,
      back: '#eeece3',
      lines: [
        ['Buses  →', 0.36],
        ['←  Parking', 0.34],
      ],
    },
    '#202532'
  )
}

// The tall orange and plum marker behind the timber fence, without the
// temporary sales banners seen tied to the rails in June 2023.
function marker(k: Kit) {
  const [x, z, yaw] = gateway
  k.at(x, 0, z, yaw, () => {
    const amber = '#d69039',
      plum = '#743c59'
    k.box(0, 2.5, 0, 1.84, 5.36, 0.42, 'brick:#935f42')
    k.box(0, 2.66, 0.222, 1.79, 4.99, 0.036, amber)
    for (const y of [2.78, 3.97]) k.box(0, y, 0.25, 1.77, 0.97, 0.028, plum)
    k.sign(0, 4.81, 0.249, 1.49, 0.36, 'EDDINGTON', amber, '#f7f1de', 0, { height: 0.63, border: false })
    k.sign(0, 3.98, 0.273, 1.42, 0.48, '←', plum, '#f7f1de', 0, { height: 0.82, border: false })
  })
}

function* landscape(k: Kit) {
  for (const [name, line, depth, height] of plan.walls) {
    if (name === 'rail') continue
    if (name === 'entrance' || name === 'brambles')
      thicket(k, line, depth, height, { sprays: 7.2, rough: 0.29, size: 1.06 })
    else thicket(k, line, depth, height, { sprays: 3.6, size: 0.84 })
    yield
  }
  along(k, rails, 2.06, (size, _, last) => {
    const wood = 'matte:#88745a'
    for (const y of [0.36, 0.73, 1.11]) k.box(0, y, 0.053, size + 0.014, 0.113, 0.061, wood)
    for (const x of last ? [-size / 2, size / 2] : [-size / 2]) {
      k.box(x, 0.58, -0.041, 0.13, 1.54, 0.131, 'matte:#78634c')
      k.box(x, 1.35, -0.041, 0.129, 0.032, 0.129, 'matte:#a49272')
    }
  })
  // Coarser grass at the fence and narrow noses of the two reservations.
  for (const [x, z, u, v, n] of [
    [-2220.62, -1067.51, -2203.05, -1067.6, 73],
    [-2227.72, -1064.02, -2222.99, -1064.33, 36],
    [-2358.7, -1088.25, -2357.37, -1075.29, 49],
    [-2353.61, -1068.12, -2341.3, -1067.8, 45],
    [-2346.63, -1055.27, -2292.97, -1054.43, 78],
    [-2266.38, -1010.3, -2264.57, -1032.27, 42],
  ])
    for (let i = 0; i < n; i++) {
      const t = i / n
      tuft(
        k,
        x + (u - x) * t,
        z + (v - z) * t + ((i % 5) - 2) * 0.11,
        0.19 + ((i * 7) % 9) * 0.027,
        ['#9d9957', '#938656', '#829043'][i % 3]
      )
    }
  yield
}

const place: Place = {
  *paint(k) {
    yield* surfaces(k)
    terrain(k, () => {
      // Waiting pads, with a short spur back to the north cycleway.
      const north = pairs([-2479.7, -1091.82, -2470.19, -1088.92, -2464.1, -1086.61])
      const south = pairs([-2480.3, -1077.6, -2472.79, -1075.11, -2467.9, -1073.25])
      strip(k, north, -2.41, -0.15, 0.001, 0.001, path)
      strip(k, south, 0.15, 2.38, 0.001, 0.001, path)
      strip(k, seg(-2473.4, -1091.88, -2472.09, -1095.52), -1.1, 1.1, -0.008, -0.008, path)
      strip(k, seg(-2476.15, -1074.2, -2476.9, -1070.7), -1, 1, -0.008, -0.008, path)
      const bay = pairs([-2478.45, -1077.18, -2472.79, -1075.27, -2459.55, -1070.2])
      const yellow = 'marking:#dac05b'
      stripe(k, bay, -0.14, 0.18, yellow)
      stripe(k, bay, -2.97, 0.115, yellow, 0.9, 0.84)
      for (const x of [0, 2]) {
        const [u, v] = bay[x]
        stripe(k, seg(u, v, u + 1.05, v - 2.78), 0, 0.12, yellow, 0.75, 0.42)
      }
      for (const p of stops) busStop(k, ...p)
    })
    yield
    yield* refuges(k)
    yield* markings(k)
    yield
    terrain(k, () => {
      for (const p of lamps) column(k, ...p)
      for (const p of signals) signal(k, ...p)
    })
    yield
    terrain(k, () => {
      for (const p of noses) keepLeft(k, ...p)
      for (const p of buttons) button(k, ...p)
      signsAtFork(k)
      marker(k)
    })
    yield
    yield* landscape(k)
    // Aisle joins the existing service way at the east end of this bay.
    pave(
      k,
      pairs([
        -2358.7, -1102.97, -2328.87, -1101.91, -2324.55, -1109.64, -2320.83, -1109.2, -2320.3, -1098.2,
        -2326.25, -1090.71, -2358.92, -1091.83,
      ]),
      -0.013,
      tar
    )
    // The bank behind the fork is parallel to the first diagonal aisle.
    const [[u, v], a, paints] = bays[1]
    k.at(u, 0, v, a, () => {
      const end = paints.length * 2.6 - 1.1
      pave(k, pairs([-1.46, -9.65, end, -9.65, end, 2.52, -1.46, 2.52]), -0.013, tar)
    })
    terrain(k, () => {
      for (const [[x, z], yaw, slots] of bays)
        k.at(x, 0, z, yaw, () => {
          for (let i = 0; i <= slots.length; i++) {
            const offset = i * 2.6 - 1.3
            stripe(k, seg(offset, 2.33, offset, -2.38), 0, 0.091, faded)
          }
        })
    })
    yield* paintYard(k, { cars })
  },
}
export default place
