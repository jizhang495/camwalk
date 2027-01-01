import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { wayFrame } from '../../sturtonEdges'
import { bushes, guards, type Quad, type Yard } from '../../yardPlan'

// Coordinates point towards the road or footpath. The access walk
// runs between the staggered pair and the southern row. The paths
// and hedges outside the photographed gardens remain approximate.
function front(a: Vec2, b: Vec2) {
  const point = wayFrame([a, b])
  return (u: number, v: number) => point(u, v).at
}
const one = front([2887.7, -919.5], [2887, -912.8])
const three = front([2888.7, -912.6], [2888, -905.7])
const five = front([2889.6, -905.5], [2888.8, -898.6])
const low = front([2864.8, -913.8], [2866.5, -923.7])
const step = front([2867.8, -897.4], [2868.9, -906.4])
const west = front([2863.9, -888.5], [2865.1, -897.7])
const row = front([2862.9, -879.5], [2844.4, -881.5])
function patch(p: typeof row, l: number, r: number, a: number, b: number): Quad {
  return [p(l, a), p(r, a), p(r, b), p(l, b)]
}
const paving = 'flags:#b3a791'
const tar = 'asphalt:#958879'
const clipped = '#86a555'
export const yard: Yard = {
  paving: [
    // Continuous access between the small gardens and the drive.
    { ring: patch(row, -6.94, 18.12, 4.52, 5.94), finish: tar, y: -0.016 },
    { ring: patch(one, 3.04, 6.78, -0.13, 4.27), finish: tar, y: -0.017 },
    { ring: patch(three, 4.13, 6.86, -0.13, 6.17), finish: tar, y: -0.017 },
    { ring: patch(five, 2.78, 6.84, -0.11, 7.97), finish: tar, y: -0.017 },
    { ring: patch(three, 0.31, 4.23, -0.36, 1.23), finish: paving, y: -0.012 },
    { ring: patch(low, 3.36, 4.76, 0, 9.28), finish: paving, y: -0.015 },
    { ring: patch(step, 0.08, 1.55, 0.26, 4.36), finish: paving, y: -0.014 },
    { ring: patch(step, 5.77, 7.11, -0.14, 4.38), finish: paving, y: -0.014 },
    { ring: patch(west, 0.01, 1.53, 0.05, 7.01), finish: paving, y: -0.013 },
    { ring: patch(west, 5.87, 7.11, -0.05, 6.93), finish: paving, y: -0.013 },
    { ring: patch(row, 0.51, 4.42, -1.24, 4.57), finish: 'aggregate:#8c7455', y: -0.018 },
    { ring: patch(row, 8.44, 12.97, -1.24, 4.57), finish: 'aggregate:#b59471', y: -0.018 },
    { ring: patch(row, 8.51, 10.28, -1.21, 1.11), finish: 'aggregate:#715b41', y: -0.016 },
    { ring: patch(row, -0.657, 0.55, -0.83, 4.62), finish: paving, y: -0.013 },
    ...[7.42, 11.83, 16.39].map((x) => ({
      ring: patch(row, x - 0.596, x + 0.598, -0.27, 4.62),
      finish: paving,
      y: -0.013,
    })),
  ],
  edges: [
    {
      kind: 'wall',
      line: [west(-0.13, 0.08), west(-0.063, 5.71)],
      height: 1.49,
      depth: 0.17,
      tint: 'painted:#dfd8bc',
      coping: '#856b49',
    },
    {
      kind: 'privet',
      line: [west(1.83, 1.27), west(1.84, 4.6), west(5.21, 4.59)],
      height: 1.05,
      depth: 0.48,
      tint: '#8baa43',
    },
    { kind: 'privet', line: [west(5.16, 1.23), west(5.21, 4.59)], height: 1.14, depth: 0.7, tint: '#69833d' },
    { kind: 'privet', line: [west(7.62, 1.35), west(7.59, 4.16)], height: 1.33, depth: 0.81, tint: clipped },
    { kind: 'privet', line: [row(4.34, 0.29), row(4.43, 3.71)], height: 2.04, depth: 0.85, tint: '#648043' },
    { kind: 'privet', line: [row(8.56, 0.29), row(8.58, 3.38)], height: 1.49, depth: 0.68, tint: '#647d43' },
    { kind: 'privet', line: [row(12.81, 0.38), row(12.86, 3.81)], height: 1.71, depth: 0.65, tint: '#779544' },
  ],
  shrubs: [
    [...row(0.946, 1.36), 0.52, '#66944a'],
    [...row(1.28, 0.47), 0.69, '#87a061'],
    [...row(1.61, 2.12), 0.49, '#94b25c'],
    [...row(2.23, 2.59), 0.61, '#779951'],
    [...row(2.41, 2.03), 0.43, '#889751'],
    [...row(3.12, 1.86), 0.67, '#708a4a'],
    [...row(1.46, 0.82), 0.82, '#8f9d8a'],
    [...row(2.36, 0.92), 0.69, '#94a290'],
    [...row(2.94, 0.83), 0.75, '#9fac6c'],
    [...row(3.49, 2.11), 0.87, '#749944'],
    [...row(3.29, 3.28), 1.74, '#6f954c'],
    [...row(9.44, 0.48), 0.47, '#719154'],
    [...west(3.12, 3.26), 1.09, '#617727'],
    [...west(3.24, 1.66), 0.78, '#9ab735'],
    [...five(1.43, 0.72), 1.21, '#6a8d49'],
    [...low(2.15, 1.06), 0.68, '#859851'],
  ],
}
const active = guards(yard)
export default {
  bounds: [2845, -919, 2890, -878],
  homes: ['w169994960', 'w169994961', 'w169994962', 'w169994963', 'w169994964', 'w169994965', 'w169995053'],
  walls: active.walls,
  solids: [
    ...bushes(yard),
    ['porch14', patch(row, -0.69, 0, -5.917, -0.67), 2.5],
    ['low12', patch(west, 0, 5.79, 0, 0.39), 2.52],
    ['low-step', patch(step, 0, 5.79, 0, 0.39), 2.52],
  ],
} satisfies PlacePlan
