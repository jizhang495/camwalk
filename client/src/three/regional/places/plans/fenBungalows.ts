import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { bushes, guards, parked, type Yard } from '../../yardPlan'

// Green End bends twice between Grassey Cottage and the low roofs.
// Frontage coordinates start at the south corner of each house.
export const sites: [Vec2, number][] = [
  [[3478.94, -2350.04], Math.atan2(14.41, 6.38)],
  [[3486.72, -2367.65], Math.atan2(10.44, 3.35)],
  [[3490.44, -2381.25], Math.atan2(13.01, 3.86)],
  [[3496.1, -2396.09], Math.atan2(12.38, 11.41)],
]
const [a, b, c, d] = sites.map(([p, yaw]) => frameAt(p, yaw))
const stone = 'flags:#b1a799'
const drive = 'looseGravel:#a39884'
const stock = 'stock:#b39b75'
export const yard: Yard = {
  paving: [
    { ring: [a(5.747, 0.013), a(9.413, 0.013), a(9.285, 5.93), a(5.886, 6.387)], finish: drive, y: -0.012 },
    { ring: [a(13.77, 0.012), a(15.813, 0.012), a(15.916, 4.676), a(13.949, 5.097)], finish: drive, y: -0.012 },
    { ring: [b(0.152, 0.028), b(6.612, 0.039), b(6.587, 3.115), b(0.066, 3.586)], finish: stone, y: -0.016 },
    { ring: [c(0.012, 0.012), c(3.681, 0.012), c(3.753, 3.947), c(0.037, 3.99)], finish: drive, y: -0.013 },
    { ring: [c(6.011, 0.019), c(6.979, 0.019), c(6.732, 3.884), c(5.949, 3.984)], finish: stone, y: -0.016 },
    { ring: [d(1.052, 0.024), d(2.043, 0.021), d(2.068, 3.493), d(1.113, 3.63)], finish: stone, y: -0.019 },
    { ring: [d(10.075, 0.031), d(13.47, 0.029), d(13.643, 2.418), d(10.014, 2.468)], finish: drive, y: -0.012 },
  ],
  edges: [
    { kind: 'wall', line: [a(0.243, 5.167), a(5.473, 5.201)], height: 0.97, depth: 0.238, tint: stock },
    { kind: 'wall', line: [a(9.664, 4.925), a(13.264, 4.421)], height: 1.064, depth: 0.231, tint: stock },
    {
      kind: 'leaves',
      line: [a(1.212, 4.253), a(4.878, 4.361)],
      height: 1.752,
      depth: 0.973,
      tint: '#465f36',
      sprays: 3.4,
    },
    {
      kind: 'leaves',
      line: [a(9.817, 4.091), a(12.736, 3.687)],
      height: 1.613,
      depth: 1.016,
      tint: '#476333',
      sprays: 3.1,
    },
    { kind: 'board', line: [b(-0.383, -2.31), b(-0.357, 2.94)], height: 1.647, tint: '#675747' },
    { kind: 'wall', line: [b(6.929, 3.153), b(10.608, 3.07)], height: 0.604, depth: 0.212, tint: stock },
    { kind: 'wall', line: [c(3.937, 3.426), c(5.427, 3.411)], height: 0.607, depth: 0.202, tint: stock },
    {
      kind: 'wall',
      line: [c(7.683, 3.214), c(11.97, 3.234)],
      height: 0.738,
      depth: 0.197,
      tint: 'stock:#ac7450',
    },
    {
      kind: 'wall',
      line: [d(3.055, 2.416), d(8.71, 1.819)],
      height: 0.642,
      depth: 0.18,
      tint: 'stock:#9f6445',
    },
  ],
  shrubs: [
    [...a(0.711, 2.153), 1.332, '#4e642e'],
    [...a(5.031, 2.096), 0.993, '#4e7439'],
    [...a(12.157, 1.427), 1.431, '#4b6b31'],
    [...b(7.692, 2.293), 0.954, '#657339'],
    [...b(9.564, 1.381), 1.045, '#53572d'],
    [...c(4.688, 1.346), 0.955, '#506c2b'],
    [...c(8.218, 1.36), 1.062, '#627834'],
    [...c(9.462, 1.474), 1.366, '#45582b'],
    [...c(10.524, 1.904), 1.254, '#667c3a'],
    [...d(3.941, 1.171), 1.476, '#4b682f'],
    [...d(5.054, 1.207), 1.108, '#365530'],
    [...d(8.081, 0.729), 0.974, '#526f3e'],
  ],
  cars: [parked(b(2.876, 1.792), b(-1, 1.921), 6, 0.914)],
}
const boundary = guards(yard)
export default {
  bounds: [3479, -2407, 3509, -2347],
  homes: ['w211724249', 'w607106572', 'w211724234', 'w211724197'],
  walls: boundary.walls,
  solids: [...boundary.solids, ...bushes(yard)],
  trees: [
    // The trees immediately beside No.21 belong to fenGrassey.
    [...a(13.036, 2.994), 11.23, 8.444],
    [...a(10.341, 2.513), 5.034, 3.623],
  ],
} satisfies PlacePlan
