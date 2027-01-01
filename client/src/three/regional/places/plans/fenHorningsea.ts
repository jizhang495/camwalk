import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { bushes, guards, plot, type Yard } from '../../yardPlan'

export const south: Vec2 = [3834.66, -1878.36]
export const southYaw = Math.atan2(10.34, 3.2)
export const pair: Vec2 = [3837.87, -1890.26]
export const pairYaw = Math.atan2(9.93, 3.1)
export const north: Vec2 = [3841.51, -1903.47]
export const northYaw = Math.atan2(9.15, 2.51)
const a = frameAt(south, southYaw)

// The lower wing at 7A projects beyond the map outline in the south
// gable view. The two 1 m returns also show its position beside the lane.
// End it short of the drive serving the houses round the back.
// https://www.greatercambridgeplanning.org/media/iuth4qze/fen-ditton-conservation-area-appraisal-2006.pdf#page=23
export const wing = a(-1.201, -2.507)
const tint = '#486038'
export const yard: Yard = {
  paving: [
    {
      ring: [a(-2.997, 4.387), a(-0.592, 4.293), a(2.792, 3.891), a(3.115, 0.029), a(-2.973, 0.037)],
      finish: 'aggregate:#bba380',
      y: -0.013,
    },
    {
      ring: [a(8.454, -0.01), a(8.223, 8.251), a(9.992, 8.228), a(9.771, -0.016)],
      finish: 'flags:#afa38e',
      y: -0.012,
    },
    {
      ring: [
        a(12.754, -0.416),
        a(12.828, 4.207),
        a(12.09, 8.197),
        a(13.372, 8.173),
        a(14.356, 4.294),
        a(14.357, -0.412),
      ],
      finish: 'aggregate:#ac997c',
      y: -0.013,
    },
    {
      ring: [
        a(20.701, -0.413),
        a(20.813, 4.196),
        a(18.811, 7.999),
        a(20.335, 7.963),
        a(22.27, 4.144),
        a(22.212, -0.37),
      ],
      finish: 'flags:#b6a58b',
      y: -0.012,
    },
    {
      ring: [
        a(25.208, 7.914),
        a(28.447, 7.847),
        a(30.623, 2.829),
        a(32.322, 0.626),
        a(32.087, -1.047),
        a(29.633, -1.016),
        a(26.198, 2.05),
      ],
      finish: 'aggregate:#b3a18a',
      y: -0.013,
    },
  ],
  edges: [
    {
      kind: 'leaves',
      line: [a(-1.858, 4.811), a(-1.645, 6.907), a(2.111, 7.064), a(7.667, 7.166)],
      height: 3.075,
      depth: 1.593,
      tint,
      sprays: 3.66,
    },
    {
      kind: 'privet',
      line: [a(10.523, 7.069), a(11.375, 6.926)],
      height: 2.828,
      depth: 1.266,
      tint: '#536536',
    },
    {
      kind: 'leaves',
      line: [a(14.254, 6.938), a(16.526, 6.776), a(17.987, 6.719)],
      height: 2.779,
      depth: 1.493,
      tint: '#475729',
      sprays: 3.991,
    },
    {
      kind: 'privet',
      line: [a(21.287, 6.981), a(24.839, 6.913)],
      height: 1.692,
      depth: 1.053,
      tint: '#5a6837',
    },
    {
      kind: 'privet',
      line: [a(29.221, 6.798), a(34.985, 6.622), a(35.588, 5.941), a(35.791, -0.414)],
      height: 1.517,
      depth: 1.046,
      tint: '#586934',
    },
    {
      kind: 'privet',
      line: [a(17.444, 0.161), a(17.291, 6.061)],
      height: 1.736,
      depth: 0.759,
      tint: '#465e32',
    },
    {
      kind: 'board',
      line: [a(11.614, -0.254), a(11.596, 4.771)],
      height: 1.397,
      depth: 0.089,
      tint: '#846654',
    },
    {
      kind: 'board',
      line: [a(22.947, -0.313), a(23.047, 4.053)],
      height: 1.668,
      depth: 0.092,
      tint: '#7e6854',
    },
    {
      kind: 'leaves',
      line: [a(23.758, -0.921), a(23.882, 4.377)],
      height: 2.365,
      depth: 1.427,
      tint: '#475e36',
      sprays: 4.21,
    },
  ],
  shrubs: [
    [...a(6.628, 1.688), 0.958, '#81933e'],
    [...a(6.996, 2.413), 1.263, '#577037'],
    [...a(14.934, 0.936), 1.068, '#63783f'],
    [...a(32.765, 4.993), 1.049, '#71822b'],
  ],
}
const boundary = guards(yard)
export default {
  bounds: [3829, -1914, 3853, -1873],
  homes: ['w211733153', 'w211733118', 'w211733122', 'w211733108'],
  walls: boundary.walls,
  solids: [...boundary.solids, ...bushes(yard), ['wing', plot(wing, southYaw, 2.402, 4.338), 4.185]],
} satisfies PlacePlan
