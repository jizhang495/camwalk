import type { PlacePlan } from '../../places'
import { coveredDrive } from '../../orchardCoveredDrives'
import { frameAt } from '../../solidSpans'
import { guards, plot, type Yard } from '../../yardPlan'

// Nos. 4 and 6 are on separate corners. The marked service road runs
// through no. 6 to a pair of low garages behind the house.
const fourYaw = Math.atan2(7.7, -6.5)
const four = frameAt([200.3, -3228.3], fourYaw)
const sideYaw = Math.atan2(6, 7.2)
const side = frameAt([193.1, -3222.3], sideYaw)
const six = frameAt([238.9, -3211.7], Math.atan2(10.5, -8))

export const clearance = 2.426
export const drive = coveredDrive(
  six,
  [0, 0, 2.062, 6.104, 13.204],
  [7.155, -0.363, 1.705, 5.896, 12.921],
  clearance,
  7.328
)
export const orchardAsterMewsPassages = { w262596736: drive.footprint }
export const garden: Yard = {
  paving: [
    {
      ring: [four(-1.439, 0.047), four(10.239, 0.049), four(10.208, 3.583), four(-1.401, 4.278)],
      finish: 'herringbone:#b1866e',
      y: -0.016,
    },
    {
      ring: [four(-1.364, -9.726), four(0.13, -9.694), four(0, 1.93), four(-1.586, 1.902)],
      finish: 'flags:#b89f7e',
      y: -0.017,
    },
    {
      ring: [four(3.187, 0.042), four(4.572, 0.033), four(4.541, 3.182), four(3.211, 3.135)],
      finish: 'flags:#bfb199',
      y: -0.014,
    },
    {
      ring: [six(-0.458, 0.19), six(13.66, 0.083), six(13.606, 2.093), six(-0.453, 2.354)],
      finish: 'herringbone:#ac8c74',
      y: -0.018,
    },
    { ring: drive.upper, finish: 'asphalt:#665e56', y: -0.016 },
    {
      ring: [
        six(-0.732, -6.946),
        six(13.301, -7.267),
        six(12.239, -15.473),
        six(12.02, -18.436),
        six(5.656, -18.262),
        six(5.689, -12.799),
        six(-0.473, -12.835),
      ],
      finish: 'asphalt:#867868',
      y: -0.018,
    },
  ],
  edges: [
    {
      kind: 'leaves',
      line: [four(-0.433, 0.826), four(2.906, 0.847)],
      height: 0.529,
      depth: 0.541,
      tint: '#857548',
    },
    {
      kind: 'leaves',
      line: [four(4.875, 0.942), four(9.421, 0.936)],
      height: 0.546,
      depth: 0.566,
      tint: '#677445',
    },
    {
      kind: 'leaves',
      line: [side(0.037, 0.811), side(8.614, 0.776)],
      height: 0.56,
      depth: 0.497,
      tint: '#6b7842',
    },
    {
      kind: 'leaves',
      line: [six(9.661, 0.574), six(13.141, 0.652)],
      height: 0.854,
      depth: 0.687,
      tint: '#677337',
    },
  ],
  shrubs: [
    ...[0.613, 1.493, 2.528, 5.516, 6.351, 7.193, 9.183].map((x, j): [number, number, number, string] => [
      ...four(x, 0.786 + 0.312 * Math.cos(j * 1.62)),
      0.409 + 0.103 * (j % 3),
      j % 2 ? '#754738' : '#64733c',
    ]),
    [...side(2.039, 0.812), 0.622, '#966051'],
    [...side(6.225, 0.854), 0.572, '#7b443f'],
  ],
}
const { walls, solids } = guards(garden)
solids.push(['garden-bay', plot(four(8.637, 0.221), fourYaw, 2.632, 0.487), 5.588])
solids.push(['gable-bay', plot(side(4.284, 0.221), sideYaw, 2.452, 0.514), 2.691])
export default {
  homes: ['w262596838', 'w262596736', 'w262596744', 'w262596794'],
  bounds: [192, -3239, 242, -3203],
  walls,
  solids,
} satisfies PlacePlan
