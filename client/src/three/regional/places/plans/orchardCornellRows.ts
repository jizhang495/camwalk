import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { guards, parked, post, type Yard } from '../../yardPlan'

// Cornell Court turns twice. Nos. 2–7 face the guided busway along a
// separate footway. Nos. 23–31 share the quieter block-paved court.
export const yaw = Math.atan2(3.1, 3.9)
const at = frameAt([348, -3282.5], yaw)
const ground = (u: number, v: number) => at(u, -v)
export const lamp = ground(18.788, 35.824)
const plots = [6.892, 20.614, 34.785]
function flags(a: number, b: number, c: number, d: number) {
  return {
    ring: [ground(a, c), ground(b, c), ground(b, d), ground(a, d)],
    finish: 'flags:#baa98f',
    y: -0.015,
  }
}
export const garden: Yard = {
  paving: [
    ...plots.map((x, i) => flags(x - 1.915, x + 1.89, -2.657, 1.495 - i * 0.386)),
    {
      ring: [
        ground(12.099, 31.738),
        ground(18.461, 31.723),
        ground(22.794, 36.985),
        ground(22.087, 46.648),
        ground(12.079, 46.619),
      ],
      finish: 'herringbone:#948071',
      y: -0.018,
    },
    {
      ring: [ground(22.224, 40.084), ground(28.582, 40.138), ground(28.159, 55.855), ground(21.856, 55.906)],
      finish: 'herringbone:#a18c79',
      y: -0.018,
    },
    flags(4.997, 8.306, 35.13, 62.762),
    flags(32.818, 35.45, 40.984, 63.56),
    flags(35.054, 40.169, 32.313, 36.742),
  ],
  edges: [
    {
      kind: 'leaves',
      line: [ground(1.114, -0.923), ground(4.339, -0.986)],
      depth: 0.642,
      height: 1.244,
      tint: '#526639',
    },
    {
      kind: 'leaves',
      line: [ground(9.217, -1.257), ground(18.09, -1.263)],
      depth: 0.609,
      height: 1.294,
      tint: '#516536',
    },
    {
      kind: 'leaves',
      line: [ground(23.206, -1.568), ground(32.363, -1.571)],
      depth: 0.481,
      height: 1.189,
      tint: '#516333',
    },
    {
      kind: 'leaves',
      line: [ground(37.528, -1.765), ground(41.855, -1.785)],
      depth: 0.566,
      height: 1.246,
      tint: '#4e6433',
    },
    {
      kind: 'leaves',
      line: [ground(11.61, 31.887), ground(11.646, 41.27), ground(11.407, 46.673)],
      depth: 0.769,
      height: 1.634,
      tint: '#516139',
    },
    {
      kind: 'wall',
      line: [ground(44.986, 41.702), ground(49.665, 42.177)],
      depth: 0.267,
      height: 1.863,
      tint: 'brick:#994c37',
      coping: 'brick:#834b33',
    },
    {
      kind: 'board',
      line: [ground(49.665, 42.177), ground(51.407, 42.507), ground(53.668, 45.998)],
      depth: 0.117,
      height: 1.895,
      tint: '#75624d',
    },
  ],
  cars: [
    parked(ground(16.863, 34.598), ground(12.523, 34.57), 1, 0.967),
    parked(ground(16.952, 37.298), ground(12.476, 37.389), 3, 0.976),
    parked(ground(16.76, 42.441), ground(12.446, 42.385), 0, 0.955),
  ],
}
const { walls, solids } = guards(garden)
solids.push(['court-lamp', post(lamp, 0.143), 6.567])

export default {
  homes: [
    'w262723074',
    'w262723076',
    'w262723078',
    'w262723081',
    'w262723086',
    'w262723089',
    'w262596829',
    'w262727516',
    'w262727515',
    'w262727514',
    'w262727513',
    'w262596825',
    'w262596827',
    'w262596826',
    'w262727511',
    'w262727512',
  ],
  bounds: [312, -3355, 384, -3281],
  walls,
  solids,
} satisfies PlacePlan
