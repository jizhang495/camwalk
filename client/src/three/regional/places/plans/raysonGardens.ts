import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import type { Edge } from '../../sturtonEdges'
import { bushes, guards, parked, plot, post, type Yard } from '../../yardPlan'

// D07. Distances follow each road axis, then turn to the right.
// Use the same frame to check pairs at opposite ends of the island.
// The coordinates for the two small name boards and black post are
// estimates from the nearest photographs.
function axis(x: number, z: number, dx: number, dz: number) {
  const yaw = Math.atan2(-dz, dx),
    c = Math.cos(yaw),
    s = Math.sin(yaw)
  return Object.assign((u: number, v: number): Vec2 => [x + c * u + s * v, z - s * u + c * v], { yaw })
}
export const north = axis(2974.9, -654.4, 99.6, -9.4)
const south = axis(3074.9, -648.9, -98.7, 9.5)
const turn = axis(3097.2, -601, -11.5, -17.2)
const close = axis(2967, -747.8, 101.4, -9)
export const upper = 'w3752181',
  lower = 'w3752183'

// The two estate roads flank w718122890. Set out the thin kerb
// around the lawn, leaving the connection w233687202 clear and
// meeting the short path across the grass at the west end.
// https://www.geograph.org.uk/photo/6054211
// https://www.geograph.org.uk/photo/6518559
export const outerNorth: Edge = [
  [0, 2.95, 4.43],
  [5.76, 2.95, 4.43],
  [9.97, 2.95, 6.34],
  [93.62, 2.95, 6.34],
  [99.41, 2.95, 4.43],
  [147.05, 2.95, 4.43],
]
export const outerSouth: Edge = [
  [0, 2.95, 4.43],
  [7.32, 2.95, 6.34],
  [89.24, 2.95, 6.34],
  [94.34, 2.95, 4.43],
  [99.16, 2.95, 4.43],
]
export const lawnNorth: Edge = [
  [0, 2.95, 4.43],
  [4.52, 2.95, 4.43],
  [6.18, 4.87, 5.14],
  [6.68, 3.93, 4.44],
  [7.77, 3.36, 4.43],
  [9.47, 3.23, 4.43],
  [84.84, 3.23, 4.43],
  [86.65, 3.36, 4.43],
  [87.84, 4.04, 4.59],
  [88.38, 4.89, 5.15],
  [90.52, 2.95, 4.43],
  [147.05, 2.95, 4.43],
]
export const lawnSouth: Edge = [
  [0, 2.95, 4.43],
  [8.87, 2.95, 4.43],
  [10.63, 4.91, 5.16],
  [11.19, 4.07, 4.49],
  [12.37, 3.37, 4.43],
  [14.09, 3.23, 4.43],
  [89.43, 3.23, 4.43],
  [91.24, 3.36, 4.43],
  [92.32, 3.92, 4.44],
  [92.85, 4.91, 5.17],
  [94.74, 2.95, 4.43],
  [99.16, 2.95, 4.43],
]

export const vent = north(70.4, 8.21)
export const lamp = north(71.69, -3.25)
export const bollard = north(73.08, -8.18)
export const closed = north(13.26, 10.82)
export const nameBoards: [Vec2, number, string][] = [
  [north(7.8, 5.96), north.yaw - Math.PI / 2, 'RAYSON WAY'],
  [[3092.61, -761.89], 0.134, 'NORTON CLOSE'],
]

// Both bins appear together in the 2015 view and on the municipal
// inventory at the Barnwell Road end of Norton Close. The slope of
// the lawn and tree shadows make the precise outlines uncertain.
// https://www.cambridge.gov.uk/media/8449/foi-request-6544.pdf#page=28
// https://www.geograph.org.uk/photo/4298617
export const bins: Vec2 = [3093.1, -757.53]
export const binYaw = 1.43

// The 2025 planting-day photograph establishes the positions of
// two saplings by the stair and the bend of the buff gravel path.
// The July 2026 opening confirms the mature meadow and timber bee
// posts. The connecting paths, racks and post spacings are estimated
// within the mapped garden. Keep clear of all four surrounding paths.
// https://abbeypeople.org.uk/barnwell-verge/
// https://abbeypeople.org.uk/barnwell-verge-opening/
// https://www.volunteercambs.org.uk/o/Abbey-People/activities/Planting-a-new-pocket-garden/88801
export const path: Vec2[] = [
  [3084.39, -646.87],
  [3085.96, -644.85],
  [3089.49, -643.36],
  [3091.41, -641.01],
  [3091.17, -639.32],
  [3090.73, -637.38],
  [3091.04, -635.43],
  [3093.38, -631.89],
  [3094.31, -629.24],
  [3094.08, -626.6],
  [3093.44, -621.68],
]
export const spur: Vec2[] = [
  [3083.86, -634.97],
  [3086.37, -636.21],
  [3088.73, -636.1],
  [3091.03, -635.43],
]
export const nursery: Vec2[] = [
  [3095.1, -638.85],
  [3095.39, -633.05],
]
export const stakes: Vec2[] = [
  [3086.66, -646.25],
  [3085.18, -643.74],
  [3091.04, -632.67],
  [3095.52, -629.08],
]
export const rail: Vec2[] = [
  [3096.29, -647.56],
  [3096.92, -639.5],
  [3097.83, -628.45],
]
export const ranch: Vec2[] = [close(114.98, -10.93), close(121.82, -10.62)]
export const rack = axis(3086.93, -641.14, 1.4, 0.57)

const tar = 'asphalt:#96938a'
const pale = '#9a8666'
const privet = '#839f63'
const paving = 'herringbone:#ac806d'
export const yard: Yard = {
  paving: [
    // A gap through the island between the two name boards.
    {
      ring: [north(9.71, 4.36), north(11.08, 4.36), north(11.31, 10.75), north(9.92, 10.75)],
      finish: tar,
      y: -0.012,
    },
    {
      ring: [north(2.72, 2.86), north(6.22, 2.93), north(6.22, 12.11), north(2.67, 12.15)],
      finish: tar,
      y: -0.019,
    },
    {
      ring: [north(88.28, 2.93), north(96.36, 2.91), north(96.33, 12.06), north(88.23, 12.03)],
      finish: tar,
      y: -0.019,
    },
    {
      ring: [north(19.45, -6.31), north(24.3, -6.31), north(24.39, -12.09), north(19.35, -12.18)],
      finish: tar,
      y: -0.014,
    },
    {
      ring: [north(72.84, -6.31), north(77.43, -6.31), north(77.39, -13.84), north(72.91, -13.85)],
      finish: 'flags:#ababa1',
      y: -0.015,
    },
    // At 3 the left side is shingle and the paving runs to both
    // the projecting brick porch and the white garage door.
    {
      ring: [close(34.14, -4.66), close(37.77, -4.64), close(37.64, -11.47), close(34.13, -11.4)],
      finish: 'aggregate:#c2a77c',
      y: -0.013,
    },
    {
      ring: [close(40.17, -4.61), close(43.46, -4.61), close(43.43, -11.55), close(40.35, -11.51)],
      finish: 'flags:#a09b91',
      y: -0.015,
    },
    // The brick drive narrows at the end of the low timber rail.
    {
      ring: [close(110.14, -8.64), close(114.86, -8.7), close(114.94, -11.35), close(110.13, -11.41)],
      finish: paving,
      y: -0.012,
    },
    // Hard standing at the end of Norton Close. Keep the mapped path
    // through its middle to the litter bins and the eastern cycleway.
    {
      ring: [
        close(96.61, -2.91),
        close(101.09, -6.38),
        close(111.92, -6.38),
        close(111.88, 6.84),
        close(101.43, 6.84),
        close(96.65, 2.92),
      ],
      finish: 'asphalt:#888781',
      y: -0.017,
    },
    {
      ring: [close(99.12, -5.94), close(116.63, -6.03), close(116.55, -9.15), close(99.16, -9.31)],
      finish: paving,
      y: -0.021,
    },
    {
      ring: [close(99.1, 6.32), close(112.9, 6.27), close(113.29, 9.15), close(98.85, 9.43)],
      finish: tar,
      y: -0.019,
    },
    {
      ring: [
        [3089.4, -759.66],
        [3094.69, -760.49],
        [3094.81, -756.29],
        [3091.29, -756.28],
      ],
      finish: tar,
      y: -0.015,
    },
  ],
  edges: [
    // Low timber panels continue across the gable garden at 16a.
    // Split them at each gateway and keep the vehicle entrances clear.
    {
      kind: 'palings',
      line: [north(10.37, -15.83), north(10.28, -7.58), north(13.32, -7.46)],
      height: 1.03,
      tint: pale,
    },
    { kind: 'palings', line: [north(15.05, -7.29), north(18.79, -6.78)], height: 1.02, tint: '#957859' },
    { kind: 'palings', line: [north(24.39, -6.62), north(26.98, -6.64)], height: 1.02, tint: '#877452' },
    { kind: 'palings', line: [north(29.09, -6.64), north(32.83, -6.68)], height: 1.04, tint: pale },
    // Number 10 and the open gap beside number 8.
    { kind: 'palings', line: [north(59.39, -6.44), north(63.33, -6.4)], height: 0.94, tint: '#86704a' },
    { kind: 'palings', line: [north(65.56, -6.43), north(68.9, -6.42)], height: 0.97, tint: '#72583e' },
    {
      kind: 'privet',
      line: [north(75.24, -12.51), north(75.67, -10.93)],
      height: 1.98,
      depth: 0.84,
      tint: privet,
    },
    // Across the street an older hedge grows behind the grey palings.
    { kind: 'palings', line: [south(55.57, -6.63), south(59.01, -6.68)], height: 0.97, tint: pale },
    { kind: 'palings', line: [south(61.48, -6.69), south(69.93, -6.75)], height: 0.93, tint: '#8c7556' },
    {
      kind: 'palings',
      line: [south(72.01, -6.76), south(82.87, -6.87), south(82.97, -14.82)],
      height: 0.94,
      tint: '#857058',
    },
    {
      kind: 'privet',
      line: [south(72.5, -7.68), south(81.99, -7.89), south(82.12, -13.37)],
      depth: 1.4,
      height: 1.88,
      tint: '#799256',
    },
    { kind: 'privet', line: [south(55.85, -7.12), south(58.91, -7.12)], height: 1.54, tint: privet },
    // On the return beside w52015560, Abbey People's spring view
    // shows a low grey corner fence opening beside two blue bins.
    {
      kind: 'palings',
      line: [turn(-3.35, -5.27), turn(-3.27, 3.62), turn(-1.31, 4.18), turn(3.8, 4.26)],
      height: 0.96,
      tint: '#918a77',
    },
    { kind: 'palings', line: [turn(6.08, 4.28), turn(10.17, 4.37)], height: 0.93, tint: '#8e8470' },
    { kind: 'privet', line: [turn(9.61, 3.48), turn(6.37, 3.39)], height: 1.32, depth: 0.91, tint: '#657a45' },
    // Right of 21 the dark rail below the trees links to a gate.
    { kind: 'board', line: [close(116.53, -11.07), close(116.68, -13.9)], height: 1.21, tint: '#6b5849' },
  ],
  shrubs: [
    [...north(76.97, -10.95), 1.52, '#6a893f'],
    [...north(76.51, -12.73), 0.79, '#809f45'],
    [...north(77.23, -12.63), 0.46, '#8b9d4a'],
    [...north(80.89, -11.89), 1.24, '#789547'],
    [...north(82.33, -11.32), 2.1, '#85a649'],
    [...north(82.44, -9.21), 1.32, '#829b48'],
    [...north(61.16, -12.66), 1.12, '#849550'],
    [...north(60.3, -10.76), 0.89, privet],
    [...north(66.3, -12.64), 0.54, '#6e9244'],
    [...south(76.65, -9.32), 1.57, privet],
    [...turn(-0.96, -4.46), 1.3, '#9eaa46'],
    [...turn(0.85, 1.03), 1.32, '#68834c'],
    [...close(34.14, -10.85), 0.89, '#6a9d44'],
    [...close(34.36, -10.07), 0.57, '#95a448'],
    [...close(34.57, -9.22), 0.39, '#89aa62'],
    [...close(110.89, -14.62), 0.84, '#729857'],
    [...close(115.63, -12.79), 1.03, '#71853d'],
    [...close(115.81, -11.53), 0.84, '#6d8343'],
    [...close(117.6, -11.66), 1.23, '#83984a'],
  ],
  bins: [
    [...north(70.51, -15.21), north.yaw, '#354d6d'],
    [...north(72.68, -11.97), north.yaw - 0.13, '#3a4742'],
    [...north(72.22, -13.52), north.yaw + 0.08, '#3e5e85'],
    [...close(116.04, -14.29), close.yaw - 0.06, '#3a4859'],
    [...turn(6.55, 2.36), turn.yaw + 0.28, '#324f76'],
    [...turn(7.39, 2.31), turn.yaw + 0.11, '#355479'],
  ],
  cars: [
    parked(north(21.82, -9.18), north(21.94, -6.2), 4, 0.94),
    parked(north(74.33, -8.46), north(74.32, -10.88), 6, 0.88),
    parked(south(11.83, -9.63), south(12.05, -6.15), 1, 0.97),
    parked(close(106.56, 2.53), close(108.92, 2.78), 1, 0.91),
    parked(close(106.51, 4.97), close(108.82, 5.23), 6, 0.94),
    parked(close(107.31, -4.53), close(109.88, -4.42), 4, 0.89),
  ],
}

// Matching tree bases in the June and winter views gives five
// trees 13.5–15 m apart. Heights use the leaf-off returns where
// available. The inventory also names the fastigiate hornbeams
// and the flowering cherries near the subway.
// https://www.cambridge.gov.uk/media/wptjq1k2/schedule-2569-cambridge-city-council.pdf#page=182
export const beeches: [Vec2, number, number][] = [
  [north(20.92, 7.58), 15.94, 13.35],
  [north(34.46, 7.56), 14.58, 11.72],
  [north(48.61, 7.61), 16.84, 13.56],
  [north(62.56, 7.74), 13.79, 12.25],
  [north(77.45, 7.8), 15.33, 13.18],
]
const fixed = guards(yard)
export default {
  bounds: [2977, -773, 3103, -594],
  ways: [upper, lower],
  kerbs: {
    [upper]: { [-1]: outerNorth, 1: lawnNorth },
    [lower]: { [-1]: outerSouth, 1: lawnSouth },
  },
  trees: [
    ...beeches.map(([[x, z], h, w]): [number, number, number, number, string] => [x, z, h, w, 'Fagus']),
    [...north(16.49, -4.12), 10.68, 6.41, 'Carpinus'],
    [...north(29.46, -4.01), 10.52, 6.31, 'Carpinus'],
    [...north(44.08, -4.16), 9.84, 6.14, 'Carpinus'],
    [...north(56.04, -4.14), 9.17, 6.21, 'Carpinus'],
    [...north(65.75, -4.09), 9.35, 6.47, 'Carpinus'],
    [...north(78.52, -4.04), 8.33, 5.76, 'Carpinus'],
    [...north(88.52, -4.06), 9.91, 6.13, 'Carpinus'],
    [...south(9.73, -4.03), 9.36, 6.32, 'Carpinus'],
    [...south(21.69, -4.09), 8.86, 5.87, 'Carpinus'],
    [...south(32.82, -4.12), 8.46, 5.59, 'Carpinus'],
    [...south(43.91, -4.01), 8.98, 5.93, 'Carpinus'],
    [...south(57.73, -4.03), 8.45, 5.81, 'Carpinus'],
    [...south(74.16, -4.11), 10.29, 6.03, 'Carpinus'],
    [3078.89, -679.17, 7.74, 5.19, 'Prunus'],
    [3088.15, -678.87, 8.72, 6.27, 'Acer'],
    [3085.17, -688.68, 6.81, 5.33, 'Prunus'],
    [3090.38, -695.38, 6.11, 5.42, 'Prunus'],
    [3093.39, -702.94, 6.43, 5.38, 'Prunus'],
    [3096.54, -709.54, 5.86, 4.91, 'Prunus'],
    // The November view places the young staked trees at the east
    // side of the meadow. The inventory suggests cherries here.
    [3095.1, -638.85, 3.89, 1.65, 'Prunus'],
    [3095.39, -633.05, 3.67, 1.52, 'Prunus'],
    // The schedule supplies the likely species on Norton Close. At
    // its eastern end the six low crowns follow the 2015 photograph.
    [2981.45, -763.07, 7.9, 5.53, 'Acer'],
    [2987.54, -765.89, 6.35, 5.38, 'Acer'],
    [2978.25, -756.16, 5.92, 4.32, 'Pyrus'],
    [2984.17, -740.71, 9.87, 7.43, 'Aesculus'],
    [2989.31, -743.26, 6.36, 5.15, 'Prunus'],
    [...close(27.01, -3.88), 6.45, 4.85, 'Prunus'],
    [...close(35.82, 3.86), 6.38, 4.09, 'Malus'],
    [...close(50.42, -3.87), 6.42, 4.59, 'Crataegus'],
    [...close(84.44, 3.89), 7.61, 5.18, 'Pyrus'],
    [3091.7, -762.56, 5.15, 5.61, 'Prunus'],
    [3084.47, -761.36, 5.46, 5.44, 'Prunus'],
    [3079.54, -762.9, 5.17, 5.38, 'Prunus'],
    [3080.26, -754.7, 5.91, 5.26, 'Prunus'],
    [3084.65, -753.39, 5.33, 5.31, 'Prunus'],
    [3076.08, -753.89, 5.85, 5.45, 'Prunus'],
    [3086.82, -772.93, 7.59, 5.72, 'Acer'],
    [3093.85, -773.72, 12.47, 8.73, 'Aesculus'],
  ],
  walls: [...fixed.walls, ['garden-rail', rail, 0.094, 1.12], ['ranch', ranch, 0.12, 0.84]],
  solids: [
    ...fixed.solids,
    ...bushes(yard),
    ...nameBoards.map(([p, yaw], i): [string, ReturnType<typeof plot>, number] => [
      'street-' + i,
      plot(p, yaw, 1.19, 0.12),
      1.02,
    ]),
    ...stakes.map((p, i): [string, ReturnType<typeof post>, number] => ['bee-post-' + i, post(p, 0.15), 1.49]),
    ...[-0.42, 0.42].map((u, i): [string, ReturnType<typeof plot>, number] => [
      'rack-' + i,
      plot(rack(u, 0), rack.yaw, 0.07, 0.82),
      0.81,
    ]),
    ['vent', post(vent, 0.38), 8.38],
    ['lamp', post(lamp, 0.18), 6.42],
    ['bollard', post(bollard, 0.16), 0.98],
    ['no-through', post(closed, 0.08), 2.44],
    ['street-bins', plot(bins, binYaw, 1.28, 0.66), 1.15],
  ],
} satisfies PlacePlan
