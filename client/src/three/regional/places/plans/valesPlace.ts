import type { PlacePlan } from '../../places'
import { coveredDrive } from '../../orchardCoveredDrives'
import { frameAt } from '../../solidSpans'
import { guards, type Yard } from '../../yardPlan'

// The Sharman Quinney cover from July 2025 looks along w205959030
// towards the apricot panel on the gable at 25 Chieftain Way.
export const yaw = Math.atan2(4.2, 5.3)
export const row = frameAt([285.4, -3406.9], yaw)
export const entryYaw = Math.atan2(7.3, 9.1)
export const entry = frameAt([289.8, -3412.2], entryYaw)
export const valesClear = 2.291
export const drive = coveredDrive(
  entry,
  [0.012, 0, 8.091, 11.464, 11.668],
  [6.664, -0.021, 8.124, 11.441, 11.642],
  valesClear,
  6.994
)
export const valesPassage = drive.footprint

// The blue panel projects over its narrow planting strip and the
// little hedge wraps only the far gable, away from the footpath.
const hedge = [row(19.625, 2.469), row(19.715, -1.898), row(20.451, -1.882)]
export const trunks = [1.814, 5.353, 9.331, 13.621]
const bed = [row(0.039, 0.105), row(3.688, 0.105), row(3.822, 1.538), row(0.032, 1.722)]
export const court: Yard = {
  edges: [
    { kind: 'leaves', line: hedge, height: 0.723, depth: 0.731, tint: '#52663f' },
    { kind: 'board', line: [row(9.627, 7.76), row(15.476, 7.842)], height: 1.73, tint: '#80a39b' },
  ],
  paving: [
    { ring: bed, finish: 'soil:#5e4630', y: -0.006 },
    {
      ring: [row(-0.03, 0.027), row(6.769, 0.027), row(6.754, 1.979), row(-0.03, 1.939)],
      finish: 'pavers:#dbcaad',
      y: -0.018,
    },
    {
      ring: [row(6.715, -1.483), row(18.448, -1.436), row(19.223, 2.549), row(6.73, 2.093)],
      finish: 'pavers:#dfcdb1',
      y: -0.018,
    },
  ],
  shrubs: [
    [...row(0.501, 1.042), 1.611, '#67823b'],
    [...row(0.173, 1.441), 0.95, '#4d6737'],
    [...row(1.341, 1.06), 1.372, '#80934c'],
    [...row(2.027, 1.187), 0.94, '#4f6835'],
    [...row(2.758, 1.043), 0.759, '#6b8248'],
    [...row(3.296, 1.024), 0.481, '#787949'],
  ],
}
const { walls } = guards(court)
walls.push(['bed', [row(0.074, 0.936), row(3.514, 0.936)], 1.265, 1.366])

export default {
  homes: ['w869928319', 'w869928316', 'w869928321'],
  ways: ['w205959030', 'w206272733', 'w869928315'],
  unraised: ['w205959030', 'w206272733', 'w869928315'],
  bounds: [284, -3422, 304, -3397],
  walls,
  // Four small crowns opposite no. 4, as located by the first returns
  // and estimated from the later photograph.
  trees: trunks.map((u, i): NonNullable<PlacePlan['trees']>[number] => [
    ...row(u, i === 0 ? 6.974 : 6.856),
    [5.016, 4.65, 4.417, 4.573][i],
    [3.867, 3.247, 3.084, 3.332][i],
  ]),
} satisfies PlacePlan
