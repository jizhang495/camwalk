import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { type Edge, wayFrame } from '../../sturtonEdges'
import { bushes, guards, parked, post, type Yard } from '../../yardPlan'

// Measurements along each door elevation from its left end, then
// out towards the pavement. These are fitted to the nearest listing
// views. The unseen lengths, wall colours and planting are estimates.
function front(x: number, z: number, dx: number, dz: number) {
  const yaw = Math.atan2(-dz, dx)
  const c = Math.cos(yaw),
    s = Math.sin(yaw)
  return Object.assign((u: number, v: number): Vec2 => [x + c * u + s * v, z - s * u + c * v], { yaw })
}
// East side of the Rawlyn Road green, measured south from the
// Stanesfield junction. In the December 2019 1 m EA terrain the
// east gutter is about 5 m from the mapped axis for the first
// 36 m, then about 3 m. The photograph at 24a confirms the deeper
// verge and a pavement in front of the palings. Retain traffic
// on its mapped centre line and return to both existing junctions.
// https://www.rightmove.co.uk/house-prices/details/433b8840-bfd3-4888-82b3-6f88d50c0900
export const oval = 'w52015559'
const road = front(2969.7, -713.9, 5.2, 59.5)
export const lampPost = { at: road(32.73, -7.09), yaw: road.yaw }
export const houses: Edge = [
  [0, 2.95, 4.43],
  [2.04, 3.26, 5.46],
  [4.41, 3.88, 8.18],
  [6.89, 4.56, 9.67],
  [10.97, 4.81, 9.67],
  [31.92, 4.81, 9.59],
  [36.38, 4.64, 9.51],
  [41.94, 3.41, 6.46],
  [45.81, 2.95, 4.43],
  [59.73, 2.95, 4.43],
]
export const island: Edge = [
  [0, 2.95, 4.43],
  [4.68, 2.95, 4.43],
  [6.92, 2.95, 4.43],
  [53.11, 2.95, 4.43],
  [56.56, 2.95, 4.43],
  [59.73, 2.95, 4.43],
]

export const blue = front(2925.9, -532.8, -0.8, -8.2)
export const sage = front(2930.8, -479.9, -0.6, -6.1)
const fan = front(2927.2, -521.5, -0.6, -6.1)
const porch = front(2927.8, -515.4, -0.6, -6.1)
export const school = front(2940, -574.3, 10.1, 136)
const court = front(2948.9, -817.7, -0.4, -6)
export const gravel = front(2949.3, -811.7, -0.4, -6)
export const circle = front(2949.5, -782.5, -0.5, -5.9)
export const hip = front(2973.5, -792.4, 0.5, 6.4)
export const corner = front(2954.7, -747.5, -0.5, -6.2)
export const brick = front(2984.5, -708.4, 0.9, 10.2)
const lamp = front(2985.4, -698.2, 0.9, 10.2)
export const gable = front(2941.5, -604.1, -0.9, -10.5)

// At 43 Rawlyn Road the clearance from front corner to road axis
// is 4.04 m. Opposite it is 4.99 m. Keep at least 1.38 m of footway
// each side and 5.21 m of carriageway. The plan stays on the mapped
// axis through both junctions. The changes are to kerbs alone.
export const rawlyn = 'w3752187'
const frame = wayFrame([
  [2963.7, -817.7],
  [2942.8, -832.8],
  [2932.2, -840],
])
const along = (s: number, h: number) => frame(s, h).at
export const south: Edge = [
  [0, 2.95, 4.43],
  [4.63, 2.95, 4.43],
  [8.46, 2.37, 3.81],
  [11.17, 2.21, 3.59],
  [18.92, 2.21, 3.59],
  [21.42, 2.39, 3.82],
  [25.77, 2.95, 4.43],
  [38.62, 2.95, 4.43],
]
export const north: Edge = [
  [0, 2.95, 4.43],
  [4.63, 2.95, 4.43],
  [11.17, 3.0, 4.43],
  [18.92, 3.0, 4.43],
  [25.77, 2.95, 4.43],
  [38.62, 2.95, 4.43],
]

// Low horizontal concrete panels interrupted at the gate and at
// the main door approach. Turn the final panel beside the low return.
export const panels = [
  [along(9.18, -4.14), along(11.92, -3.96), 1.28],
  [along(14.87, -3.89), along(17.94, -3.91), 1.28],
  [along(17.94, -3.91), along(19.28, -4.05), 1.68],
] satisfies [Vec2, Vec2, number][]

// The low white rail turns alongside the footpath at 11a.
export const rail = [gable(11.79, 0.98), gable(14.83, 1.05), gable(14.82, -1.99)]
// Daylight shows between the narrow pales across both front gardens.
// Leave the gates at the two paths open.
export const pickets: [Vec2, Vec2, number, string][] = [
  [brick(0.16, 4.49), brick(4.18, 4.51), 0.98, '#8a795e'],
  [brick(5.91, 4.52), lamp(4.39, 4.59), 0.95, '#837659'],
  [lamp(6.08, 4.61), lamp(14.85, 4.68), 0.97, '#904f3c'],
]
const flags = 'flags:#b8ad9c'
const brickwork = 'brick:#a56849:#93452d:0.29'
const path = 'asphalt:#aeaaa2'
const drive = 'herringbone:#937b69'
const green = '#84a04a'

export const yard: Yard = {
  paving: [
    // The driveway to the first pair interrupts the low red wall.
    // The narrower one opposite runs past a flat utility roof.
    {
      ring: [school(36.74, -5.38), school(41.93, -5.38), school(41.81, -8.65), school(36.79, -8.61)],
      finish: path,
      y: -0.014,
    },
    {
      ring: [school(53.56, -5.24), school(60.26, -5.24), school(59.11, -13.25), school(54.46, -13.25)],
      finish: 'asphalt:#898378',
      y: -0.018,
    },
    {
      ring: [fan(1.34, 0.14), fan(8.21, 0.11), fan(8.37, 11.04), fan(2.04, 11.22), fan(1.04, 6.84)],
      finish: 'asphalt:#99958a',
      y: -0.013,
    },
    {
      ring: [porch(-1.56, 0.09), porch(2.44, 0.12), porch(2.34, 11.21), porch(-1.44, 11.24)],
      finish: path,
      y: -0.014,
    },
    // Concrete under the blue door at 4, then the brick paving beside
    // the green door at 16. Keep the long front path to each pair.
    {
      ring: [blue(-3.86, -0.18), blue(3.69, 0), blue(3.56, 6.98), blue(2.77, 12.79), blue(-3.76, 12.56)],
      finish: 'asphalt:#a59b8c',
      y: -0.01,
    },
    {
      ring: [sage(-3.24, -0.48), sage(6.07, 0.03), sage(6.02, 4.86), sage(-3.21, 4.95)],
      finish: drive,
      y: -0.009,
    },
    {
      ring: [sage(-2.83, 4.96), sage(0.29, 4.94), sage(0.26, 11.65), sage(-2.76, 11.54)],
      finish: drive,
      y: -0.013,
    },
    // Split gravel and slab forecourt at 41 and concrete at its end.
    {
      ring: [
        gravel(-2.92, -2.07),
        gravel(-0.1, -2.05),
        gravel(0.03, 0.05),
        gravel(1.98, 0.08),
        gravel(2.17, 8.35),
        gravel(-2.89, 8.2),
      ],
      finish: flags,
      y: -0.009,
    },
    {
      ring: [gravel(2.11, 0.4), gravel(5.97, 0.29), gravel(5.88, 8.56), gravel(2.17, 8.38)],
      finish: 'aggregate:#b5a288',
      y: -0.01,
    },
    {
      ring: [court(0.19, 0.1), court(5.77, 0.11), court(5.39, 0.97), court(1.26, 5.42), court(0.19, 5.52)],
      finish: 'asphalt:#a8a094',
      y: -0.012,
    },
    {
      ring: [
        circle(2.92, 1.52),
        circle(8.65, 0.83),
        circle(8.78, 10.09),
        circle(3.94, 10.16),
        circle(2.06, 6.66),
      ],
      finish: 'herringbone:#b88773',
      y: -0.009,
    },
    { ring: [hip(-0.03, 0.12), hip(6.47, 0.08), hip(6.46, 5.52), hip(0.03, 5.47)], finish: flags, y: -0.009 },
    {
      ring: [corner(0.14, 0.08), corner(8.53, 0.04), corner(8.56, 7.72), corner(0.24, 7.62)],
      finish: 'herringbone:#69544b',
      y: -0.009,
    },
    // The route at 11a sweeps past the gable and branches to the
    // end door. The path to the nearer main entrance remains open.
    {
      ring: [gable(3.24, 0.08), gable(10.91, 0), gable(11.31, 0.92), gable(10.21, 1.42), gable(3.13, 1.13)],
      finish: path,
      y: -0.009,
    },
    {
      ring: [
        gable(10.68, -5.81),
        gable(11.73, -5.82),
        gable(11.72, 2.15),
        gable(10.47, 2.06),
        gable(10.67, 0.81),
      ],
      finish: path,
      y: -0.011,
    },
    {
      ring: [
        gable(10.21, 0.91),
        gable(11.49, 0.61),
        gable(12.82, 1.41),
        gable(13.39, 2.53),
        gable(13.67, 9.68),
        gable(12.55, 9.68),
        gable(12.31, 3.09),
        gable(11.81, 2.04),
      ],
      finish: path,
      y: -0.01,
    },
    {
      ring: [
        gable(14.98, -6.97),
        gable(15.96, -6.95),
        gable(15.97, 2.17),
        gable(12.28, 2.17),
        gable(12.12, 1.13),
        gable(14.93, 1.08),
      ],
      finish: path,
      y: -0.011,
    },
    {
      ring: [brick(-5.05, -4.55), brick(-0.01, -4.55), brick(-0.08, 9.67), brick(-5.11, 9.61)],
      finish: 'asphalt:#958b7a',
      y: -0.013,
    },
  ],
  edges: [
    // The end wall behind the school sign is painted cream. The
    // nearer red wall stops on both sides of the drive at number 1.
    {
      kind: 'wall',
      line: [school(36.6, -9.56), school(36.6, -5.85)],
      height: 0.94,
      tint: brickwork,
      coping: '#9c8574',
    },
    {
      kind: 'wall',
      line: [school(42.08, -5.85), school(48.82, -5.85)],
      height: 0.93,
      tint: brickwork,
      coping: '#9c8574',
    },
    { kind: 'wall', line: [school(52.76, -5.81), school(52.76, -12.49)], height: 0.87, tint: 'render:#d9ceb1' },
    {
      kind: 'privet',
      line: [school(61.18, -6.11), school(67.43, -6.22)],
      height: 1.85,
      depth: 0.8,
      tint: '#7b9e55',
    },
    {
      kind: 'wall',
      line: [porch(2.94, 7.31), porch(6.16, 7.38), porch(6.14, 1.62)],
      height: 0.79,
      tint: brickwork,
    },
    {
      kind: 'privet',
      line: [porch(3.22, 6.86), porch(5.67, 6.89), porch(5.69, 3.49)],
      height: 1.01,
      depth: 0.7,
      tint: '#789448',
    },
    { kind: 'palings', line: [blue(8.25, 0.05), blue(8.26, 6.31)], height: 0.91, tint: '#aa9053' },
    { kind: 'wall', line: [sage(-3.12, -0.24), sage(-3.07, 4.96)], height: 0.87, depth: 0.23, tint: brickwork },
    { kind: 'privet', line: [sage(2.63, 4.83), sage(6.01, 4.82)], height: 1.82, depth: 0.97, tint: '#a5af54' },
    { kind: 'board', line: [gravel(6.01, 0.04), gravel(6.0, 5.92)], height: 1.61, tint: '#b29e80' },
    { kind: 'wall', line: [gravel(-3.07, -2.06), gravel(-3.06, 5.12)], height: 0.56, tint: 'render:#b0a894' },
    {
      kind: 'wall',
      line: [circle(-3.31, 2.13), circle(-0.21, 2.13)],
      height: 0.72,
      tint: 'render:#e2c6a0',
      coping: '#70523b',
    },
    { kind: 'wall', line: [circle(8.83, -0.94), circle(8.86, 5.66)], height: 0.92, tint: 'render:#edd9b6' },
    { kind: 'board', line: [circle(8.53, -0.38), circle(10.69, -0.4)], height: 1.98, tint: '#755341' },
    { kind: 'board', line: [hip(-3.65, 5.14), hip(0.19, 5.18)], height: 1.13, tint: '#654737' },
    {
      kind: 'wall',
      line: [hip(3.94, 5.13), hip(7.62, 5.08)],
      height: 0.79,
      depth: 0.23,
      tint: 'brick:#8a715e',
    },
    { kind: 'board', line: [corner(-0.16, 0.08), corner(-0.08, 5.17)], height: 0.85, tint: '#88523f' },
    // Carport side and return at 26.
    { kind: 'board', line: [brick(-4.76, -4.56), brick(-4.76, 0.04)], height: 2.39, tint: '#573524' },
    { kind: 'board', line: [brick(-1.07, 0.03), brick(-0.03, 0.03)], height: 2.39, tint: '#6c432f' },
    {
      kind: 'privet',
      line: [brick(10.13, 1.29), brick(10.18, 4.04)],
      height: 2.05,
      depth: 1.29,
      tint: '#779647',
    },
  ],
  sheds: [
    {
      at: blue(7.49, 5.16),
      yaw: blue.yaw + Math.PI / 2,
      size: [1.87, 1.02, 1.27, 1.52],
      walls: 'board:#6d6049',
      roof: '#5e5547',
    },
    {
      at: gable(13.37, -7.71),
      yaw: gable.yaw + Math.PI,
      size: [2.65, 2.25, 2.21, 2.24],
      walls: 'gault:#e3cc9f:#b89d7d:0.34',
      roof: '#5f594f',
    },
  ],
  shrubs: [
    [...school(43.06, -6.35), 0.74, green],
    [...school(43.96, -6.57), 0.99, '#6b9444'],
    [...school(45.18, -6.78), 1.07, '#819b53'],
    [...school(47.95, -6.98), 1.19, '#639c42'],
    [...school(62.14, -6.79), 2.2, '#819c49'],
    [...porch(3.58, 5.49), 1.18, '#ae5655'],
    [...porch(4.57, 4.98), 1.28, '#748c3d'],
    [...porch(5.19, 4.39), 1.16, '#b44932'],
    [...porch(4.14, 4.46), 1.09, '#8eae48'],
    [...blue(3.98, 0.49), 0.72, '#779443'],
    [...blue(4.57, 0.53), 0.87, '#72a04a'],
    [...blue(5.26, 0.59), 0.72, '#756b46'],
    [...blue(6.04, 0.78), 0.54, '#8c993a'],
    [...blue(6.82, 0.76), 0.61, '#8d9545'],
    [...blue(7.56, 0.66), 0.89, '#829247'],
    [...blue(1.84, 0.52), 0.42, green],
    [...blue(6.16, 4.19), 0.56, '#96ac50'],
    [...blue(6.68, 4.39), 0.72, green],
    [...sage(3.23, 4.76), 2.18, '#c0b94a'],
    [...sage(4.19, 4.86), 1.94, '#a4c058'],
    [...gravel(2.39, 0.38), 0.44, '#749249'],
    [...gravel(5.44, 0.42), 0.76, green],
    [...court(0.56, 0.52), 1.85, '#754641'],
    [...circle(0.39, 0.57), 0.64, '#657840'],
    [...corner(1.27, 0.47), 0.53, green],
    [...brick(10.39, 3.72), 1.76, '#617d3a'],
    [...brick(10.58, 2.32), 2.21, '#768842'],
    [...gable(9.48, 0.71), 1.29, green],
    [...gable(10.83, -1.28), 1.52, '#769741'],
    [...gable(3.11, 0.42), 0.52, '#72883c'],
    [...gable(5.35, 0.64), 0.43, '#9a6540'],
    [...gable(1.76, 3.14), 1.29, '#799948'],
  ],
  bins: [
    [...blue(-1.67, 0.69), blue.yaw, '#315438'],
    [...blue(-2.34, 0.82), blue.yaw - 0.13, '#45433d'],
    [...blue(-3.02, 0.81), blue.yaw, '#395984'],
    [...hip(7.19, 0.71), hip.yaw - 0.05, '#415442'],
    [...hip(7.97, 0.66), hip.yaw, '#41413d'],
  ],
  cars: [
    parked(brick(-2.41, -1.51), brick(-2.41, -3.69), 2, 0.92),
    parked(fan(2.98, 2.91), fan(3.01, 0.03), 6, 0.94),
    parked(corner(7.01, 3.28), corner(6.91, 0.16), 5, 0.91),
  ],
}

const fixed = guards(yard)
export default {
  bounds: [2924, -827, 2990, -476],
  ways: [rawlyn, oval],
  kerbs: { [oval]: { [-1]: houses, 1: island }, [rawlyn]: { [-1]: south, 1: north } },
  trees: [
    // Crown positions and heights estimated from the EA survey. The
    // city schedule corroborates the street groups. Leave all mapped
    // trees beside the Galfrid turning green intact.
    // Cambridge tree works order 2569 names the birches outside
    // 2 and 6, the cherries on the opposite verge and the ashes
    // outside 14–20. The 2020 photo places the young cherry by 3.
    [2935.8, -543.37, 14.21, 9.65, 'Betula'],
    [2937.17, -524.26, 10.9, 7.78, 'Betula'],
    [...school(45.68, -3.68), 7.4, 4.71, 'Prunus'],
    [...school(69.8, 3.72), 7.45, 5.19, 'Betula'],
    [...school(80.31, -3.73), 6.34, 4.65, 'Prunus'],
    [...school(88.02, 6.03), 4.57, 3.49, 'Fraxinus'],
    [...school(104.23, 3.68), 7.85, 5.87, 'Fraxinus'],
    [...school(132.31, -6.13), 7.48, 5.81, 'Betula'],
    // Rawlyn Road. The survey is leaf-off. Where only a few returns
    // survive, use the spacing of the nine beeches on the green in
    // the current schedule. The rowan opposite 24 appears in the
    // November 2012 listing.
    // https://www.cambridge.gov.uk/media/wptjq1k2/schedule-2569-cambridge-city-council.pdf#page=181
    [2957.31, -794.89, 9.82, 6.52, 'Robinia'],
    [2939.73, -706.28, 7.18, 5.32, 'Sorbus'],
    [2960.78, -708.38, 8.48, 6.41, 'Fagus'],
    [2962.48, -688.92, 10.94, 8.61, 'Fagus'],
    [2963.71, -673.61, 10.51, 8.88, 'Fagus'],
    [2965.32, -660.55, 12.02, 9.13, 'Fagus'],
    [2965.67, -643.56, 10.94, 8.84, 'Fagus'],
    [2968.39, -629.44, 12.48, 9.17, 'Fagus'],
    [2969.53, -615.17, 10.46, 8.32, 'Fagus'],
    [2970.5, -599.36, 9.97, 8.43, 'Fagus'],
    [2971.26, -587.08, 10.68, 7.76, 'Fagus'],
    [...road(15.42, -6.39), 6.31, 3.97, 'Sorbus'],
    [2945.13, -588.14, 8.13, 5.31],
  ],
  walls: [
    ...fixed.walls,
    ['white-rail', rail, 0.059, 0.97],
    ...pickets.map(([a, b, h], i): [string, Vec2[], number, number] => ['picket-' + i, [a, b], 0.1, h]),
    ...panels.map(([a, b, h], i): [string, Vec2[], number, number] => ['panel-' + i, [a, b], 0.142, h]),
  ],
  solids: [...fixed.solids, ...bushes(yard), ['lamp', post(lampPost.at, 0.19), 5.52]],
} satisfies PlacePlan
