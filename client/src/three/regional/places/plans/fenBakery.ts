import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { bushes, guards, type Yard } from '../../yardPlan'

// East side of Church Street, Fen Ditton. The bend separates the
// terrace, the two jettied houses and the link to Bakery Close.
export const almshouses: Vec2 = [3564.01, -1967.41]
export const almshouseYaw = Math.atan2(-24.07, 10.73)
const a = frameAt(almshouses, almshouseYaw)
export const row: Vec2 = [3548.67, -2069.02]
export const rowYaw = Math.atan2(-27.07, -9.59)
const r = frameAt(row, rowYaw)
export const twin: Vec2 = [3536.4, -2031.38]
export const twinYaw = Math.atan2(-6.68, -0.37)
const j = frameAt(twin, twinYaw)
export const link: Vec2 = [3545.69, -2011.64]
export const linkYaw = Math.atan2(-9.16, 4.65)
const l = frameAt(link, linkYaw)
export const two: Vec2 = [3580.45, -1944.41]
export const twoYaw = Math.atan2(-3.73, 1.53)
const n = frameAt(two, twoYaw)

// The iron gates remain closed. The four openings have paired piers
// at the same stations as the boundary in the painter.
export const railFrom = 0.297,
  railTo = 26.107,
  railZ = 1.342
export const gates = [1.028, 8.865, 17.205, 25.293]
export const trellis = [r(28.839, -0.225), r(28.839, -6.648)]
export const pickets = [j(-4.32, -1.245), j(-3.171, -0.532), j(-1.952, -0.107), j(-0.086, -0.019)]
export const yard: Yard = {
  paving: [
    { ring: [n(0.013, 0), n(4.031, 0), n(4.037, 6.611), n(0.184, 6.242)], finish: 'flags:#beae98' },
    {
      ring: [a(26.364, -5.27), a(27.62, -5.24), a(27.86, 0.54), a(26.395, 1.128)],
      finish: 'looseGravel:#a4987d',
      y: -0.017,
    },
    {
      ring: [l(0.021, 0.022), l(5.56, 0.024), l(5.559, 0.442), l(0.019, 0.722)],
      finish: 'looseGravel:#a99b80',
    },
    { ring: [l(5.605, 0.041), l(6.349, 0.041), l(6.472, 3.34), l(5.613, 3.34)], finish: 'flags:#bab0a2' },
    { ring: [l(14.516, 0.504), l(15.377, 0.542), l(15.677, 4.231), l(14.757, 4.196)], finish: 'flags:#b5afa4' },
    { ring: [r(-0.101, 0.003), r(28.781, 0.02), r(28.776, 2.487), r(-0.123, 1.739)], finish: 'flags:#aaa197' },
    ...gates.map((u) => ({
      ring: [a(u - 0.353, 0.028), a(u + 0.351, 0.028), a(u + 0.396, 1.435), a(u - 0.368, 1.435)],
      finish: 'flags:#b0a38b',
    })),
  ],
  edges: [
    {
      kind: 'wall',
      line: [n(4.211, 0.131), n(4.334, 4.617)],
      depth: 0.187,
      height: 1.177,
      tint: 'stock:#ae946a',
      coping: 'stone:#968362',
    },
    {
      kind: 'wall',
      line: [a(26.277, 0.172), a(26.287, 1.256)],
      height: 1.22,
      depth: 0.239,
      tint: 'stock:#c3aa82',
    },
    {
      kind: 'leaves',
      line: [j(-4.146, -1.812), j(-3.741, -4.899)],
      height: 1.61,
      depth: 1.187,
      tint: '#475e31',
      sprays: 3.8,
    },
    { kind: 'board', line: [r(28.839, -6.654), r(27.15, -6.69)], height: 1.531, tint: '#665541' },
  ],
  bins: [
    [...n(0.574, 3.745), twoYaw, '#496038'],
    [...a(26.943, -0.758), almshouseYaw + 0.084, '#435732'],
    [...a(26.996, -1.615), almshouseYaw + 0.351, '#2c3941'],
  ],
  shrubs: [
    [...n(0.791, 1.083), 1.689, '#415d2a'],
    [...n(0.437, 2.556), 0.871, '#62933f'],
    [...a(3.707, 0.614), 0.515, '#45642c'],
    [...a(7.334, 0.837), 0.628, '#67863b'],
    [...a(10.278, 0.737), 0.661, '#55662b'],
    [...a(13.196, 0.6), 0.726, '#45652a'],
    [...a(19.818, 0.733), 0.581, '#637c3b'],
    [...a(23.991, 0.72), 0.647, '#445726'],
    [...j(-0.714, -1.918), 1.133, '#4a6629'],
    [...j(-2.801, -2.166), 1.895, '#54732f'],
    [...l(7.688, 0.814), 0.755, '#584334'],
    [...l(8.328, 0.653), 0.447, '#4d6f34'],
    [...l(17.532, 2.104), 1.127, '#5a742f'],
  ],
}
const boundary = guards(yard)
export default {
  bounds: [3536, -2070, 3583, -1937],
  homes: [
    'w211724276',
    'w800526311',
    'w800526310',
    'w800526309',
    'w211724246',
    'w211724202',
    'w211724303',
    'w800526307',
    'w800526308',
    'w800526306',
    'w800526305',
    'w800526304',
    'w800526303',
    'w800526302',
    'w800526301',
  ],
  walls: [
    ...boundary.walls,
    ['pickets', pickets, 0.116, 1.316],
    ['trellis', trellis, 0.104, 1.607],
    ['rail', [a(railFrom, railZ), a(railTo, railZ)], 0.23, 1.018],
  ],
  solids: [...boundary.solids, ...bushes(yard)],
  trees: [
    [...j(-3.083, -4.276), 7.689, 6.155],
    [...j(-1.715, -1.196), 3.681, 2.498],
    [...l(0.73, 2.781), 8.587, 6.835],
    [...l(16.758, 3.127), 6.618, 4.833],
  ],
} satisfies PlacePlan
