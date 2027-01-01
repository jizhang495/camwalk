import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { bushes, guards, plot, type Yard } from '../../yardPlan'

// The older house stands on the road. The listed walls on each side
// screen the later homes and break at their drives.
// https://historicengland.org.uk/listing/the-list/list-entry/1157174
// https://historicengland.org.uk/listing/the-list/list-entry/1157197
export const rectory: Vec2 = [3684.28, -1880.67]
export const rectoryYaw = Math.atan2(-2.83, 8.72)
export const twelve: Vec2 = [3725.08, -1868.78]
export const twelveYaw = Math.atan2(-6.71, 15.53)
export const twentyTwo: Vec2 = [3652.24, -1899.44]
export const twentyTwoYaw = Math.atan2(-5.11, 13.52)
export const twentyFour: Vec2 = [3636.75, -1904.02]
export const twentyFourYaw = Math.atan2(-1.43, 4.67)
const a = frameAt(rectory, rectoryYaw)
const t = frameAt(twelve, twelveYaw)
const b = frameAt(twentyTwo, twentyTwoYaw)
const c = frameAt(twentyFour, twentyFourYaw)
const coping = 'stone:#b3a087'
const west = 'mixedStock:#b17d64:#d1ad80:0.382'
const east = 'stock:#bc8362'
export const gateZ = 5.438
export const yard: Yard = {
  paving: [
    {
      ring: [
        a(5.692, 0.028),
        a(7.141, 0.029),
        a(8.953, 5.31),
        a(8.953, 7.092),
        a(7.494, 6.993),
        a(7.494, 5.31),
      ],
      finish: 'flags:#bcb29b',
      y: -0.012,
    },
    {
      ring: [t(1.124, 0.03), t(5.024, 0.03), a(46.361, 9.619), a(42.445, 9.355)],
      finish: 'aggregate:#9f9687',
      y: -0.014,
    },
    // The single break in the surveyed wall serves both houses. Keep
    // the shared throat open, with the drives dividing behind it.
    {
      ring: [a(-41.151, 3.299), a(-36.983, 3.623), a(-36.865, -0.157), a(-41.007, -0.341)],
      finish: 'aggregate:#a39581',
      y: -0.012,
    },
    {
      ring: [a(-41.007, -0.341), a(-39.087, -0.257), c(4.647, 0.103), c(0.204, 0.104)],
      finish: 'aggregate:#a39581',
      y: -0.012,
    },
    {
      ring: [a(-38.938, -0.259), a(-36.865, -0.157), b(4.618, 0.119), b(0.362, 0.105)],
      finish: 'aggregate:#9b8874',
      y: -0.012,
    },
  ],
  edges: [
    {
      kind: 'wall',
      line: [a(-53.648, 1.719), a(-41.359, 2.523)],
      height: 1.692,
      depth: 0.276,
      tint: west,
      coping,
    },
    {
      kind: 'wall',
      line: [a(-36.752, 2.832), a(-21.158, 3.793)],
      height: 1.864,
      depth: 0.291,
      tint: west,
      coping,
    },
    {
      kind: 'wall',
      line: [a(-21.158, 3.793), a(-11.332, 4.496)],
      height: 1.942,
      depth: 0.286,
      tint: west,
      coping,
    },
    {
      kind: 'wall',
      line: [a(-11.332, 4.496), a(2.697, gateZ)],
      height: 2.371,
      depth: 0.321,
      tint: west,
      coping,
    },
    {
      kind: 'rails',
      line: [a(2.697, gateZ), a(7.459, gateZ)],
      height: 1.872,
      depth: 0.243,
      tint: west,
      coping,
    },
    {
      kind: 'wall',
      line: [a(13.801, 5.491), a(25.46, 6.573)],
      height: 1.678,
      depth: 0.291,
      tint: east,
      coping,
    },
    {
      kind: 'wall',
      line: [a(25.46, 6.573), a(42.264, 8.214)],
      height: 1.551,
      depth: 0.274,
      tint: east,
      coping,
    },
    {
      kind: 'wall',
      line: [a(46.631, 8.63), a(59.81, 9.94), a(67.948, 10.785)],
      height: 1.532,
      depth: 0.264,
      tint: east,
      coping,
    },
    {
      kind: 'privet',
      line: [a(-18.467, 2.379), a(-12.562, 2.771), a(-9.284, 3.106)],
      height: 3.862,
      depth: 1.847,
      tint: '#46582c',
    },
    {
      kind: 'leaves',
      line: [a(-6.729, 3.284), a(-4.959, 3.358)],
      height: 2.649,
      depth: 1.137,
      tint: '#435e2e',
      sprays: 3.51,
    },
    {
      kind: 'leaves',
      line: [a(37.524, 6.239), a(40.769, 6.67)],
      height: 2.372,
      depth: 1.305,
      tint: '#48612b',
      sprays: 3.72,
    },
    { kind: 'privet', line: [a(47.44, 6.885), a(54.342, 7.663)], height: 3.053, depth: 1.974, tint: '#536633' },
  ],
  shrubs: [
    [...a(15.719, 3.214), 2.161, '#455833'],
    [...a(21.576, 2.178), 1.026, '#667038'],
    [...a(34.609, 1.901), 1.563, '#637338'],
    [...a(48.134, 2.337), 1.874, '#4b632d'],
    [...c(10.698, -2.173), 1.854, '#4b6834'],
    [...b(9.243, 1.337), 1.836, '#6a7843'],
    [...a(-1.637, 2.893), 2.727, '#556539'],
    [...a(-2.942, 2.181), 1.795, '#405829'],
    [...a(1.141, 2.466), 1.391, '#63733d'],
  ],
}
const barrier = guards(yard)
export default {
  bounds: [3632, -1905, 3746, -1849],
  homes: ['w211724261', 'w211724278', 'w211724198', 'w211724271'],
  walls: barrier.walls,
  solids: [
    ...barrier.solids,
    ...bushes(yard),
    ['gate', plot(a(8.349, gateZ), rectoryYaw, 1.524, 0.057), 1.964],
  ],
  // The parish identifies a pair of limes here in December 2026.
  // Place the stems behind the wall under the two measured crowns.
  trees: [
    [...a(23.228, 5.448), 14.387, 9.768, 'Tilia'],
    [...a(31.418, 6.253), 13.387, 9.134, 'Tilia'],
    [...a(37.639, 1.572), 9.757, 6.886],
    [...a(-34.133, 1.163), 5.597, 4.68],
  ],
} satisfies PlacePlan
