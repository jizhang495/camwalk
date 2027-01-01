import type { PlacePlan } from '../../places'
import { coveredDrive } from '../../orchardCoveredDrives'
import { frameAt } from '../../solidSpans'
import { guards, type Yard } from '../../yardPlan'

// The eastern end of 42–50 in Geograph 7579630.
export const turnYaw = Math.atan2(3.4, 4.3)
export const turn = frameAt([206.7, -3303.2], turnYaw)
export const nameBoard = turn(5.743, 2.089)
export const flatsYaw = Math.atan2(5.9, 7.5)
export const flatsFront = frameAt([177.6, -3280.4], flatsYaw)
export const garden: Yard = {
  paving: [
    {
      ring: [turn(0.49, 0.014), turn(1.67, 0.014), turn(1.67, 3.54), turn(0.49, 3.54)],
      finish: 'flags:#bcb4a5',
      y: -0.011,
    },
    {
      ring: [
        flatsFront(3.721, 0.018),
        flatsFront(5.826, 0.018),
        flatsFront(5.826, 3.774),
        flatsFront(3.721, 3.774),
      ],
      finish: 'flags:#bcb4a5',
      y: -0.011,
    },
  ],
  edges: [
    {
      kind: 'leaves',
      line: [turn(1.884, 1.529), turn(6.742, 1.529), turn(6.742, -0.368)],
      height: 1.178,
      depth: 0.693,
      tint: '#878647',
    },
    { kind: 'rails', line: [turn(6.733, -0.399), turn(6.733, -8.781)], height: 1.144, tint: '#373b39' },
  ],
}
const { walls } = guards(garden)
walls.push(['name-board', [turn(5.128, 2.089), turn(6.358, 2.089)], 0.069, 0.921])

// The narrow part of no. 3 is only an upper floor. The map carries
// w205959043 through it and records 2.1 m of clearance.
export const entryYaw = Math.atan2(-2.2, 1.7)
export const entry = frameAt([176.3, -3387.1], entryYaw)
export const pass = coveredDrive(
  entry,
  [0.016, 0, 0.169, 2.605, 2.78],
  [7.002, 0.101, 0.269, 2.636, 2.801],
  2.1,
  6.531
)
export const centralPassage = pass.footprint

export default {
  homes: ['w869928380', 'w205900168', 'w206161558'],
  bounds: [180, -3379, 215, -3279],
  walls,
  trees: [
    [194.1, -3288.63, 6.914, 6.84],
    [199.99, -3293.22, 6.72, 6.28],
  ],
} satisfies PlacePlan
