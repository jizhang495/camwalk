import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { bushes, guards, type Yard } from '../../yardPlan'

// The National School separates the older cottages from the pair of
// houses to its west. The street rises eastwards.
export const cottages: Vec2 = [3679.77, -1863.6]
export const school: Vec2 = [3649.47, -1872.02]
export const strawYaw = Math.atan2(4.57, -11.65)
export const slateYaw = Math.atan2(3.85, -11.33)
const a = frameAt(cottages, strawYaw)
const s = frameAt(school, slateYaw)

export const yard: Yard = {
  paving: [
    // Two paths cross the grass strip beneath the thatch.
    {
      ring: [a(2.617, 0.026), a(3.735, 0.024), a(3.666, 2.269), a(2.524, 2.251)],
      finish: 'flags:#a69c85',
      y: -0.013,
    },
    {
      ring: [a(8.973, 0.028), a(10.262, 0.024), a(10.448, 2.428), a(9.079, 2.414)],
      finish: 'flags:#a99e8e',
      y: -0.013,
    },
    {
      ring: [a(-5.658, -2.083), a(-0.375, -2.069), a(-0.33, 2.182), a(-5.608, 2.092)],
      finish: 'aggregate:#a2967c',
      y: -0.013,
    },
    {
      ring: [a(12.598, 0.091), a(14.317, 0.06), a(14.196, -7.97), a(12.614, -7.928)],
      finish: 'aggregate:#938770',
      y: -0.013,
    },
    {
      ring: [s(-0.388, 0.03), s(4.533, 0.032), s(4.493, 6.318), s(-0.263, 6.079)],
      finish: 'aggregate:#b7a58a',
      y: -0.013,
    },
    {
      ring: [s(7.739, 0.008), s(12.066, 0.019), s(12.095, 6.718), s(7.799, 6.515)],
      finish: 'aggregate:#a1937f',
      y: -0.013,
    },
  ],
  edges: [
    {
      kind: 'leaves',
      line: [a(13.827, -0.743), a(13.969, -2.524)],
      height: 1.493,
      depth: 0.572,
      tint: '#405926',
      sprays: 4.88,
    },
    {
      kind: 'wall',
      line: [s(6.283, 0.121), s(6.343, 5.048)],
      height: 0.612,
      depth: 0.204,
      tint: 'stock:#b7a17e',
      coping: 'stone:#bbb3a3',
    },
    {
      kind: 'leaves',
      line: [s(5.392, 1.487), s(5.457, 4.211)],
      height: 1.077,
      depth: 0.713,
      tint: '#405a30',
      sprays: 3.93,
    },
  ],
  shrubs: [
    [...a(10.946, 0.885), 1.321, '#657545'],
    [...a(11.837, 0.696), 0.683, '#567037'],
    [...a(1.157, 0.632), 0.673, '#526d31'],
    [...s(7.162, 1.671), 0.913, '#486534'],
    [...s(7.178, 3.731), 0.771, '#54643a'],
  ],
}
const fences = guards(yard)
export default {
  bounds: [3637, -1883, 3687, -1859],
  homes: ['w309196002', 'w211713415', 'w677150653', 'w677150652'],
  walls: fences.walls,
  solids: [...fences.solids, ...bushes(yard)],
} satisfies PlacePlan
