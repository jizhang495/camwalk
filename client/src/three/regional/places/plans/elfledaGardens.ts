import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { bushes, guards, type Yard } from '../../yardPlan'

// Distances along a front then towards the street. The matched views
// place the side gates, steps, low walls and rails. The
// continuation of the garden edges out of shot is estimated.
function front(x: number, z: number, dx: number, dz: number) {
  const yaw = Math.atan2(-dz, dx)
  const c = Math.cos(yaw),
    s = Math.sin(yaw)
  return Object.assign((u: number, v: number): Vec2 => [x + c * u + s * v, z - s * u + c * v], { yaw })
}

export const eight = front(2650.3, -884.2, 5.4, 1.0)
export const fourteen = front(2602.9, -902.2, 6.1, 0.3)
export const porch = front(2657.7, -862.2, -5.6, -1.8)
export const pair = front(2702.6, -848.3, -5.5, -1.8)
const arch = front(2797.3, -818.4, -5.5, -1.8)
const extension = front(2860.9, -797.9, -5.4, -1.8)
const gate = front(2859.6, -818.7, 5.3, 1.7)
const gable = front(2835.7, -826.1, 6.1, 2.0)
export const hip = front(2804.2, -836.6, 9.3, 3.0)
const bungalow = front(2630.8, -925.8, 7.0, 1.1)

const brick = 'brick:#a65a3f:#c58961:0.34'
const timber = '#66412e'
export const yard: Yard = {
  paving: [
    {
      ring: [bungalow(-0.42, 0), bungalow(7.65, 0), bungalow(7.64, 4.79), bungalow(-0.43, 4.85)],
      finish: 'herringbone:#977760',
      y: -0.013,
    },
    {
      ring: [eight(-1.87, -0.02), eight(0.13, 0), eight(0.29, 4.76), eight(-1.78, 4.67)],
      finish: 'herringbone:#9b755f',
      y: -0.015,
    },
    {
      ring: [eight(11.05, -0.06), eight(13.88, -0.05), eight(13.76, 4.79), eight(11, 4.76)],
      finish: 'aggregate:#a48e79',
      y: -0.015,
    },
    {
      ring: [fourteen(5.88, -0.03), fourteen(8.74, 0), fourteen(8.81, 6.9), fourteen(5.11, 6.87)],
      finish: 'herringbone:#977760',
      y: -0.013,
    },
    {
      ring: [porch(3.66, 0.02), porch(6.99, -0.11), porch(6.93, 4.61), porch(3.58, 4.66)],
      finish: 'herringbone:#aa926d',
      y: -0.017,
    },
    {
      ring: [pair(5.66, -7.39), pair(7.96, -7.4), pair(8.07, 4.91), pair(5.63, 4.87)],
      finish: 'herringbone:#887568',
      y: -0.015,
    },
    {
      ring: [extension(-3.32, 0.05), extension(5.66, 0.04), extension(5.68, 4.72), extension(-3.43, 4.77)],
      finish: 'herringbone:#a4856c',
      y: -0.017,
    },
    {
      ring: [gate(-2.54, -0.14), gate(0.17, -0.02), gate(0.23, 4.45), gate(-2.57, 4.47)],
      finish: 'herringbone:#987461',
      y: -0.012,
    },
    {
      ring: [hip(5.09, 0.02), hip(6.42, 0.02), hip(6.48, 4.13), hip(5.18, 4.11)],
      finish: 'aggregate:#927e69',
      y: -0.013,
    },
  ],
  edges: [
    { kind: 'board', line: [eight(-1.86, -0.04), eight(0, -0.04)], height: 1.74, tint: '#5a4537' },
    { kind: 'board', line: [eight(11.1, -0.07), eight(13.37, -0.1)], height: 1.81, tint: '#59423a' },
    { kind: 'palings', line: [eight(4.04, 4.8), eight(7.36, 4.7)], height: 0.71, tint: '#4c3a32' },
    {
      kind: 'privet',
      line: [eight(4.55, 4.43), eight(7.18, 4.32)],
      depth: 0.68,
      height: 1.41,
      tint: '#bd774c',
    },
    { kind: 'board', line: [fourteen(6.12, -0.12), fourteen(8.61, -0.11)], height: 1.79, tint: '#404b3d' },
    { kind: 'board', line: [porch(5.89, -0.25), porch(6.96, -0.23)], height: 1.88, tint: '#31518b' },
    {
      kind: 'privet',
      line: [porch(0.08, 0.39), porch(0.16, 3.73)],
      height: 1.58,
      depth: 0.48,
      tint: '#68853f',
    },
    {
      kind: 'privet',
      line: [porch(2.51, 0.71), porch(3.61, 0.71)],
      height: 0.78,
      depth: 0.37,
      tint: '#66883d',
    },
    // The centre wall at the former pair of houses is broken at its outer end.
    { kind: 'wall', line: [pair(-0.06, 0.1), pair(-0.06, 2.84)], height: 0.66, tint: 'brick:#816046' },
    { kind: 'wall', line: [pair(-0.06, 2.84), pair(-0.06, 3.41)], height: 0.31, tint: 'brick:#816046' },
    { kind: 'board', line: [pair(5.81, -7.29), pair(8.03, -7.29)], height: 1.84, tint: '#806149' },
    {
      kind: 'wall',
      line: [arch(-3.53, 2.44), arch(-1.88, 2.44)],
      height: 0.83,
      tint: brick,
    },
    { kind: 'palings', line: [arch(-1.88, 2.44), arch(-0.08, 2.41)], height: 0.59, tint: '#9f8b7f' },
    { kind: 'board', line: [arch(5.8, -0.2), arch(8.44, -0.22)], height: 1.84, tint: '#5c4232' },
    { kind: 'wall', line: [extension(-3.63, -0.06), extension(-3.63, 4.32)], height: 0.68, tint: brick },
    { kind: 'board', line: [gate(-2.32, -0.11), gate(0, -0.11)], height: 1.83, tint: '#923b2e' },
    { kind: 'wall', line: [gate(-2.46, 0.11), gate(-2.46, 4.28)], height: 0.41, tint: brick },
    { kind: 'wall', line: [gate(-2.59, 4.4), gate(-2.3, 4.4)], height: 0.98, depth: 0.32, tint: brick },
    { kind: 'wall', line: [gate(5.3, 4.4), gate(5.58, 4.4)], height: 0.94, depth: 0.32, tint: brick },
    { kind: 'privet', line: [gate(5.85, 3.64), gate(8.76, 3.67)], height: 0.894, depth: 0.75, tint: '#a7be6d' },
    { kind: 'wall', line: [gate(5.51, 4.4), gate(8.72, 4.39)], height: 0.79, tint: brick },
    { kind: 'palings', line: [gable(0.02, 0.06), gable(-0.01, 4.21)], height: 0.91, tint: '#a88156' },
    { kind: 'wall', line: [gable(6.58, 4.28), gable(7.61, 4.29)], height: 0.88, tint: brick },
    {
      kind: 'privet',
      line: [gable(6.88, 0.48), gable(6.92, 3.96)],
      height: 2.137,
      depth: 1.04,
      tint: '#bedb54',
    },
    {
      kind: 'wall',
      line: [
        hip(1.91, 0.05),
        hip(1.88, 0.64),
        hip(1.69, 1.09),
        hip(1.32, 1.36),
        hip(0.83, 1.49),
        hip(-1.94, 1.49),
      ],
      height: 1.79,
      tint: brick,
    },
    { kind: 'palings', line: [hip(9.97, -0.72), hip(10.16, 4.03)], height: 0.83, tint: timber },
  ],
  shrubs: [
    [...eight(6.91, 3.44), 0.66, '#838f42'],
    [...porch(5.57, 0.57), 0.92, '#788749'],
    [...gable(7.39, 3.61), 0.88, '#8a9c45'],
    [...hip(4.48, 0.54), 0.95, '#567d31'],
    [...hip(6.99, 0.59), 0.97, '#557d2f'],
    ...[1.14, 1.92, 2.74, 3.58].flatMap((v) =>
      [5.01, 6.67].map((u): [number, number, number, string] => [...hip(u, v), 0.55, '#668237'])
    ),
  ],
  cars: [{ at: extension(7.83, 2.99), yaw: extension.yaw + Math.PI, paint: 4, scale: 0.91 }],
  bins: [
    [...eight(13.55, 1.22), eight.yaw, '#305237'],
    [...eight(13.54, 2.05), eight.yaw, '#374354'],
    [...eight(13.53, 2.88), eight.yaw, '#3a3934'],
  ],
}
const fixed = guards(yard)
export default {
  bounds: [2606, -927, 2868, -796],
  walls: [...fixed.walls, ['trellis', [porch(0.06, 4.07), porch(3.39, 4.07)], 0.081, 0.95]],
  solids: [
    ...fixed.solids,
    ...bushes(yard),
    ['stair', [pair(5.87, -2.7), pair(6.92, -2.7), pair(6.92, -6.9), pair(5.87, -6.9)], 2.73],
  ],
} satisfies PlacePlan
