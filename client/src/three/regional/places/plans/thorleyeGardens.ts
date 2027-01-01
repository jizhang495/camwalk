import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { bushes, guards, parked, type Yard } from '../../yardPlan'

// Distances along the mapped front and out from it. The photographs
// cited in the street studies establish the positions of walls, hedges,
// gates and paths. Their ends out of view are estimates.
function front(x: number, z: number, dx: number, dz: number) {
  const yaw = Math.atan2(-dz, dx)
  const c = Math.cos(yaw),
    s = Math.sin(yaw)
  return Object.assign((u: number, v: number): Vec2 => [x + c * u + s * v, z - s * u + c * v], { yaw })
}

const gravel = front(2831.4, -499.2, 3.6, -5.8)
export const island = front(2847.5, -509.4, 7.6, 1.7)
const end = front(2862.8, -506.1, 7.6, 1.7)
export const corner = front(2873.4, -490.4, 0.9, 6.7)
export const east = front(2873.6, -468.6, 0.9, 6.7)
export const vine = front(2774.4, -616.2, -6.5, 0.7)
const pole = front(2777.8, -635.5, 6.4, -0.8)
const garage = front(2819.7, -597.5, -0.8, -7.7)
export const bay = front(2840, -633.5, 0.7, 6.6)
export const redDoor = front(2837.7, -658.1, 0.6, 6.3)
export const bend = front(2706.8, -571.4, 7.7, 4.1)
export const gate = front(2736.7, -541.9, -5.7, 6.4)
export const apron = front(2774.8, -546.3, -6.5, 0.5)
const painted = front(2764.2, -570.5, 6.5, -0.7)
const court = front(2828.6, -551.6, -6.5, 0.6)
const side = front(2809.8, -575.3, 6.4, -0.7)
const cream = front(2848.2, -553.4, -6.6, 0.6)
export const porch = front(2886.8, -582.6, 7.8, -0.7)
const fascia = front(2877.7, -555.9, -6.3, 0.6)
const drive = front(2903.9, -583.9, 6.3, -0.7)
export const board = front(2897.4, -558.1, -8.1, 0.8)

// The gate turns with w718122878. A gap continues to the red door.
// The paling tops dip between each pair of stout posts.
export const panels = [
  [gate(0.16, 6.28), gate(2.18, 5.52)],
  [gate(2.18, 5.52), gate(4.41, 4.69)],
  [gate(6.1, 4.06), gate(8.29, 3.24)],
] satisfies [Vec2, Vec2][]

const timber = '#86715c'
const steel = '#39414a'
const brick = 'brick:#9d593e:#c5906c:0.29'
const red = 'painted:#ad4232'
const flags = 'flags:#a0927e'
const gravelPath = 'aggregate:#bbaa91'
const blocks = 'herringbone:#b58b71'

export const yard: Yard = {
  paving: [
    // Passages between paired maisonettes and their lower outbuildings.
    {
      ring: [gravel(8.17, -2.81), gravel(9.97, -2.8), gravel(9.84, 8.58), gravel(8.33, 8.12)],
      finish: flags,
      y: -0.012,
    },
    {
      ring: [corner(8.07, -3.29), corner(9.65, -3.29), corner(9.64, 0.91), corner(8.05, 0.84)],
      finish: flags,
      y: -0.014,
    },
    {
      ring: [corner(4.5, 0.16), corner(10.36, 0.21), corner(10.25, 0.99), corner(4.47, 0.92)],
      finish: flags,
      y: -0.011,
    },
    {
      ring: [east(6.26, 0.06), east(10.24, 0.12), east(10.21, 4.78), east(8.27, 4.61)],
      finish: gravelPath,
      y: -0.013,
    },
    {
      ring: [island(7.1, 0.07), island(8.49, 0.12), island(8.47, 4.29), island(7.12, 4.36)],
      finish: flags,
      y: -0.014,
    },
    {
      ring: [end(1.29, 0.12), end(4.05, 0.1), end(4.21, 6.81), end(1.19, 5.81)],
      finish: gravelPath,
      y: -0.016,
    },
    // A gravel patch breaks the block paving beside the drive to 14.
    {
      ring: [redDoor(0.26, 0.08), redDoor(3.12, 0.07), redDoor(2.08, 6.74), redDoor(0.28, 6.68)],
      finish: 'aggregate:#b0997c',
      y: -0.009,
    },
    // The pavement continues across the gap between the pairs beyond
    // the end of the mapped part of Gerard Close.
    {
      ring: [vine(0.26, 3.87), vine(13.38, 3.94), vine(13.26, 5.29), vine(0.18, 5.18)],
      finish: 'asphalt:#827a6d',
      y: -0.013,
    },
    {
      ring: [pole(-4.97, -1.65), pole(-1.03, -1.65), pole(-1.22, 3.56), pole(-5.13, 4.82)],
      finish: 'asphalt:#716d62',
      y: -0.012,
    },
    {
      ring: [pole(11.2, 0.1), pole(15.87, 0.17), pole(15.86, 2.39), pole(11.1, 2.34)],
      finish: flags,
      y: -0.016,
    },
    {
      ring: [garage(2.89, 2.15), garage(7.72, 2.21), garage(7.72, 5.14), garage(2.89, 5.11)],
      finish: blocks,
      y: -0.012,
    },
    {
      ring: [bay(-2.21, 0.74), bay(0.23, 0.72), bay(0.26, 6.78), bay(-2.24, 6.71)],
      finish: 'asphalt:#858078',
      y: -0.016,
    },
    {
      ring: [redDoor(6.13, 0.12), redDoor(10.65, 0.12), redDoor(10.66, 6.92), redDoor(6.18, 6.91)],
      finish: blocks,
      y: -0.014,
    },
    // Fronts along Thorleye Road. The two triangular greens contain
    // separate mapped public paths. Keep hard standing on the house side.
    {
      ring: [bend(1.06, 0.02), bend(8.51, 0.08), bend(8.51, 1.38), bend(0.96, 1.71)],
      finish: gravelPath,
      y: -0.012,
    },
    { ring: [gate(-4.91, 0.03), gate(0.21, 0), gate(0.11, 6.79), gate(-4.63, 8.24)], finish: flags, y: -0.01 },
    {
      ring: [gate(0.01, 0.04), gate(8.36, 0.06), gate(8.38, 3.43), gate(0.05, 6.61)],
      finish: gravelPath,
      y: -0.013,
    },
    {
      ring: [apron(0.26, 0.31), apron(3.67, 0.28), apron(3.79, 6.51), apron(0.21, 6.49)],
      finish: 'aggregate:#d5b898',
      y: -0.009,
    },
    {
      ring: [apron(6.5, 0.05), apron(9.21, 0.05), apron(9.3, 9.06), apron(6.47, 9.26)],
      finish: blocks,
      y: -0.017,
    },
    {
      ring: [painted(0.08, 0.12), painted(6.59, 0.01), painted(6.61, 6.13), painted(0.08, 6.36)],
      finish: flags,
      y: -0.015,
    },
    {
      ring: [side(5.12, 1.01), side(7.64, 1.09), side(7.71, 6.47), side(4.83, 6.71)],
      finish: 'aggregate:#c2ab81',
      y: -0.017,
    },
    {
      ring: [cream(0.28, 1.82), cream(4.56, 1.47), cream(4.58, 5.26), cream(0.19, 5.18)],
      finish: 'aggregate:#c7a26b',
      y: -0.01,
    },
    {
      ring: [cream(-2.27, 0.08), cream(0.08, 0.09), cream(0.01, 8.88), cream(-2.22, 8.93)],
      finish: 'asphalt:#978876',
      y: -0.014,
    },
    {
      ring: [porch(-2.02, 0.04), porch(0.84, 0.04), porch(0.92, 7.63), porch(-2.15, 7.69)],
      finish: blocks,
      y: -0.018,
    },
    {
      ring: [fascia(6.14, 1.02), fascia(9.44, 1), fascia(9.46, 9.16), fascia(6.27, 9.11)],
      finish: 'herringbone:#977765',
      y: -0.016,
    },
    {
      ring: [drive(-0.28, 0.11), drive(1.95, 0.08), drive(2.21, 7.74), drive(-0.39, 7.77)],
      finish: 'aggregate:#cfa869',
      y: -0.018,
    },
    {
      ring: [board(7.29, 1.82), board(9.85, 1.78), board(9.87, 8.79), board(7.16, 8.68)],
      finish: blocks,
      y: -0.016,
    },
  ],

  edges: [
    // Two low fronts, and the gates across the gaps at the end stores.
    {
      kind: 'privet',
      line: [gravel(-0.29, 0.58), gravel(-0.17, 5.86)],
      depth: 0.43,
      height: 0.88,
      tint: '#729253',
    },
    { kind: 'board', line: [gravel(6.85, 0.19), gravel(6.82, 6.37)], height: 0.95, tint: '#826956' },
    { kind: 'board', line: [gravel(8.19, -2.76), gravel(10.03, -2.76)], height: 1.8, tint: timber },
    ...[
      [-3.54, 2.93],
      [4.78, 6.92],
      [8.6, 10.76],
      [12.69, 15.41],
    ].map(([a, b]) => ({
      kind: 'palings' as const,
      line: [island(a, 3.93), island(b, 3.93)],
      height: 0.81,
      tint: '#846c57',
    })),
    {
      kind: 'palings',
      line: [east(6.76, 0.57), east(6.82, 4.52)],
      height: 0.89,
      tint: '#968168',
    },
    { kind: 'board', line: [corner(8.09, -2.52), corner(9.66, -2.54)], height: 1.74, tint: '#96795f' },
    { kind: 'board', line: [east(8.16, 1.98), east(10.33, 2.01)], height: 1.76, tint: '#8c6852' },
    // A double row of clipped privet returns beside the smaller flat
    // roof at Gerard Close. The shared entrance and path stay open.
    {
      kind: 'privet',
      line: [pole(-1.97, 0.49), pole(-1.48, 3.33), pole(0.39, 3.29)],
      height: 1.18,
      depth: 0.59,
      tint: '#829758',
    },
    { kind: 'privet', line: [pole(2.28, 3.04), pole(9.88, 1.92)], height: 1.17, depth: 0.54, tint: '#849b58' },
    {
      kind: 'privet',
      line: [redDoor(0.15, 0.61), redDoor(0.16, 4.63)],
      height: 1.02,
      depth: 0.57,
      tint: '#668848',
    },
    {
      kind: 'wall',
      line: [garage(0.11, 1.45), garage(0.12, 5.12), garage(2.48, 5.11)],
      height: 0.47,
      tint: brick,
    },
    { kind: 'palings', line: [bend(8.08, 0.04), bend(8.16, 1.06)], height: 1.04, tint: '#8d785e' },
    {
      kind: 'board',
      line: [gate(-4.6, 7.57), gate(-4.83, -0.08), gate(-0.07, -0.12)],
      height: 1.76,
      tint: '#b88b5b',
    },
    { kind: 'wall', line: [apron(0.08, 0.23), apron(0.08, 7.71)], height: 0.57, tint: brick },
    {
      kind: 'wall',
      line: [painted(0.12, 0.61), painted(0.13, 6.15)],
      height: 0.67,
      tint: red,
      coping: '#782f22',
    },
    {
      kind: 'wall',
      line: [painted(6.67, 0.62), painted(6.67, 6.23)],
      height: 0.61,
      tint: red,
      coping: '#782f22',
    },
    {
      kind: 'wall',
      line: [painted(1.06, 0.87), painted(1.06, 1.82), painted(4.56, 1.82)],
      height: 0.51,
      tint: red,
      coping: '#863426',
    },
    { kind: 'wall', line: [court(6.58, 0.42), court(6.58, 7.81)], height: 0.61, tint: brick },
    { kind: 'privet', line: [side(8.54, 1.37), side(8.44, 6.26)], height: 1.12, depth: 0.56, tint: '#839d57' },
    { kind: 'wall', line: [porch(-2.31, 0.31), porch(-2.34, 7.41)], height: 0.62, tint: brick },
    { kind: 'wall', line: [porch(7.82, 0.36), porch(7.83, 7.36)], height: 0.49, tint: brick },
    { kind: 'wall', line: [fascia(0.06, 1.11), fascia(0.06, 8.65)], height: 0.56, tint: brick },
    {
      kind: 'privet',
      line: [drive(2.33, 5.84), drive(4.28, 5.87)],
      height: 1.63,
      depth: 0.92,
      tint: '#87a64c',
    },
    {
      kind: 'privet',
      line: [drive(6.21, 6.09), drive(6.28, 1.15)],
      height: 1.48,
      depth: 0.57,
      tint: '#638441',
    },
  ],
  shrubs: [
    [...gravel(-0.58, 2.26), 2.19, '#719846'],
    [...gravel(-0.73, 3.65), 1.12, '#6f9549'],
    [...gravel(-0.51, 4.66), 1.09, '#63813c'],
    [...gravel(0.48, 2.74), 0.92, '#81965c'],
    [...gravel(4.34, 0.63), 0.65, '#719848'],
    [...east(6.3, 0.91), 0.71, '#68963a'],
    [...east(3.44, 0.46), 0.79, '#6b8733'],
    [...east(7.27, 3.71), 1.27, '#7e9852'],
    [...island(0.34, 0.68), 0.68, '#689048'],
    [...island(5.44, 2.51), 0.91, '#628043'],
    [...island(14.39, 0.85), 1.28, '#789346'],
    [...corner(3.15, 1.12), 0.79, '#8b9a53'],
    [...east(7.62, 3.94), 1.34, '#638548'],
    [...vine(-1.44, 1.53), 2.67, '#568346'],
    [...vine(-0.62, 2.47), 2.13, '#678534'],
    [...vine(3.27, 0.77), 0.83, '#73964f'],
    [...vine(3.41, 2.61), 1.37, '#679532'],
    [...vine(4.34, 2.57), 1.52, '#649044'],
    [...vine(5.33, 2.61), 1.41, '#759155'],
    [...vine(0.23, 1.77), 1.55, '#6d8547'],
    [...vine(6.49, 2.42), 1.47, '#8b9847'],
    [...end(6.91, 3.19), 1.82, '#63774f'],
    [...pole(4.82, 1.25), 1.25, '#739246'],
    [...redDoor(0.74, 3.67), 1.32, '#688342'],
    [...redDoor(2.74, 0.58), 0.96, '#679a42'],
    [...redDoor(1.92, 0.67), 0.75, '#7f9944'],
    [...redDoor(1.21, 0.71), 0.71, '#679235'],
    [...redDoor(9.72, 0.98), 0.86, '#819644'],
    [...bay(1.06, 1.42), 0.8, '#73984a'],
    [...gate(2.61, 1.84), 0.81, '#8f834e'],
    [...gate(6.57, 1.83), 0.67, '#668b58'],
    [...gate(1.53, 0.74), 0.61, '#668144'],
    [...painted(-0.54, 2.08), 1.08, '#769b45'],
    [...painted(-0.55, 3.49), 1.19, '#82af47'],
    [...painted(-0.59, 4.88), 1.15, '#7ca142'],
    [...painted(3.94, 1.34), 0.67, '#68924c'],
    [...apron(1.06, 0.79), 0.72, '#648134'],
    [...side(0.94, 1.17), 1.14, '#849b52'],
    [...side(2.06, 0.71), 0.67, '#76993e'],
    [...side(7.36, 2.99), 1.18, '#7ea358'],
    [...side(7.54, 4.16), 1.21, '#789137'],
    [...side(7.45, 5.21), 1.2, '#73933a'],
    [...side(7.73, 2.09), 0.94, '#65853e'],
    [...drive(3.74, 4.02), 0.83, '#6a9147'],
    [...drive(3.07, 5.18), 1.79, '#799c49'],
    [...cream(4.11, 1.78), 0.63, '#805343'],
    [...cream(3.6, 2.06), 0.48, '#688538'],
    [...board(1.84, 4.42), 2.28, '#8aa849'],
    [...board(1.25, 4.55), 1.42, '#9fb84c'],
    [...board(0.27, 3.77), 1.27, '#5c7944'],
  ],
  bins: [
    [...island(-2.54, 3.18), island.yaw, '#355b95'],
    [...island(-1.79, 3.09), island.yaw + 0.08, '#476144'],
    [...island(-1.02, 3.12), island.yaw, steel],
    [...island(5.86, 3.25), island.yaw, steel],
    [...corner(10.28, 0.69), corner.yaw, steel],
    [...corner(11.04, 0.7), corner.yaw - 0.11, '#416642'],
    [...pole(-0.52, 1.17), pole.yaw - 0.13, '#385b41'],
    [...redDoor(9.53, 1.96), redDoor.yaw, '#405744'],
    [...cream(1.15, 0.81), cream.yaw, steel],
    [...cream(1.86, 0.83), cream.yaw - 0.08, '#476143'],
    [...cream(2.57, 0.8), cream.yaw, '#385b91'],
    [...porch(-1.19, 0.74), porch.yaw, '#31577e'],
  ],
  cars: [parked(end(2.67, 3.13), end(2.65, 0.12), 4, 0.91)],
}
const fixed = guards(yard)
export default {
  bounds: [2706, -659, 2912, -457],
  // The 2026 work list gives species and counts. Approximate positions
  // and crown spans combine the 2019 returns and street photographs.
  // https://www.cambridge.gov.uk/media/wptjq1k2/schedule-2569-cambridge-city-council.pdf
  trees: [
    // Crab apples and fern-leaved beech on the island. More mature
    // specimens and wild cherry on the approach beside the public paths.
    [2841.42, -475.87, 4.49, 3.61],
    [2848.57, -472.37, 4.06, 3.64],
    [2855, -475, 4.33, 3.22],
    [2854, -484, 5.38, 4.49],
    [2830.35, -440.18, 15.15, 9.61],
    [2853.28, -437.5, 5.16, 3.73],
    [2831.89, -458.15, 4.25, 3.75],
    [...east(0.14, 4.86), 5.13, 3.39],
    [2806.19, -642.13, 6.96, 4.37],
    // Magnolias and service trees flank the Gerard Road junction.
    [2826.82, -583.68, 5.8, 4.14],
    [2827.61, -577.46, 4.58, 3.86],
    [2843.89, -584.31, 5.14, 4.1],
    [2841.67, -575.07, 4.61, 3.58],
    [...board(-0.64, 4.81), 4.55, 2.41],
    [...board(-0.49, 7.21), 3.47, 2.14],
  ],
  walls: [
    ...fixed.walls,
    ...panels.map(([a, b], i): [string, Vec2[], number, number] => ['gate-' + i, [a, b], 0.128, 1.08]),
  ],
  solids: [...fixed.solids, ...bushes(yard)],
} satisfies PlacePlan
