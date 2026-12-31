import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { guards, type Yard } from '../../yardPlan'

// Tylers, 45 Chieftain Way. The low end turns onto the vehicular
// return w205959042. Its two square tree pits sit behind the kerb.
export const yaw = Math.atan2(-1.3, -12.5)
export const coach = frameAt([294.6, -3474.2], yaw)
export const longYaw = Math.atan2(22.9, -2.3)
export const along = frameAt([305.4, -3452.1], longYaw)
export const stems = [2.021, 9.893]

export const edge: Yard = {
  edges: [
    {
      kind: 'leaves',
      line: [along(0.187, 1.628), along(3.56, 1.637)],
      height: 0.636,
      depth: 0.794,
      tint: '#596f3d',
    },
    {
      kind: 'leaves',
      line: [along(5.218, 1.642), along(12.142, 1.628)],
      height: 0.651,
      depth: 0.801,
      tint: '#5e733e',
    },
    {
      kind: 'leaves',
      line: [along(13.977, 1.63), along(22.841, 1.608)],
      height: 0.732,
      depth: 0.83,
      tint: '#5b6f43',
    },
    {
      kind: 'leaves',
      line: [coach(-8.491, 1.772), coach(-0.512, 1.768)],
      height: 0.61,
      depth: 0.764,
      tint: '#43583a',
    },
    {
      kind: 'leaves',
      line: [coach(0.088, 1.675), coach(5.337, 1.696)],
      height: 0.563,
      depth: 0.893,
      tint: '#485e39',
    },
    {
      kind: 'leaves',
      line: [coach(6.831, 1.725), coach(12.537, 1.721)],
      height: 0.622,
      depth: 0.817,
      tint: '#4f623a',
    },
  ],
  paving: [
    {
      ring: [coach(5.464, -0.062), coach(6.829, -0.064), coach(6.829, 3.041), coach(5.44, 3.042)],
      finish: 'flags:#d0c198',
      y: -0.008,
    },
    {
      ring: [along(3.723, 0.026), along(5.067, 0.022), along(5.065, 4.924), along(3.72, 4.937)],
      finish: 'flags:#c1b5a4',
      y: -0.013,
    },
    {
      ring: [along(12.35, 0.025), along(13.79, 0.018), along(13.808, 4.865), along(12.336, 4.881)],
      finish: 'flags:#c7bba7',
      y: -0.013,
    },
    {
      ring: [coach(0.174, -0.023), coach(5.396, -0.023), coach(5.393, 1.532), coach(0.203, 1.598)],
      finish: 'soil:#594633',
      y: -0.016,
    },
  ],
  shrubs: [
    [...coach(1.107, 0.928), 1.071, '#687845'],
    [...coach(2.158, 0.911), 1.382, '#537344'],
    [...coach(3.241, 0.747), 1.45, '#638046'],
    [...coach(4.026, 0.822), 1.07, '#6e804e'],
    [...coach(4.717, 0.933), 0.956, '#718758'],
  ],
}
export default {
  homes: ['w869928299', 'w869928324', 'w869928323'],
  bounds: [281, -3481, 310, -3451],
  ...guards(edge),
  trees: [
    [...coach(stems[0], 5.783), 9.626, 4.789],
    [...coach(stems[1], 5.586), 9.713, 4.63],
    // The first returns pick out three crowns on each of the two
    // apartment frontages beyond the photographed gable.
    [312.442, -3430.903, 5.74, 4.3],
    [311.872, -3437.453, 4.9, 3.88],
    [311.781, -3445.497, 6.1, 6.9],
    [310.497, -3454.192, 5.05, 4.328],
    [308.997, -3462.731, 5.243, 4.16],
    [307.723, -3470.728, 5.118, 5.31],
  ],
} satisfies PlacePlan
