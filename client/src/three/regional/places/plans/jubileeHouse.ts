import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { bushes, guards, plot, type Yard } from '../../yardPlan'

// Two intersecting roof lines tie the 2019 plan to the EA returns.
// The old outline starts 1.6 m west and 3.7 m north of this corner.
// +Z faces the enclosed front garden. The private lane runs beyond it.
export const origin: Vec2 = [-1660.596, 2387.02]
export const yaw = Math.atan2(0.53021, 9.98843)
export const base = 9.68
export const at = frameAt(origin, yaw)
export const tall = 4.23,
  deep = 12.72,
  end = 13.16
export const jubileeWalls = {
  w179316412: {
    corners: 8,
    ring: [
      at(0, 0),
      at(tall, 0),
      at(tall, -3.13),
      at(9.35, -3.13),
      at(9.35, -1.9),
      at(end, -1.9),
      at(end, -10.16),
      at(tall, -10.16),
      at(tall, -deep),
      at(0, -deep),
    ].flat(),
  },
}
// The cover looks along the high side of the old garage. Only that
// roof and the lower rear return are clear in the height survey.
export const garage = at(15.04, 3.255)
export const bench = at(11.995, 1.466)
export const table = at(2.276, -14.109)
export const foldout = at(8.296, -15.038)
export const drive = [at(13.357, 6.537), at(17.409, 6.537), at(18.673, 18.517), at(13.513, 16.919)]
const stone = 'stone:#998873'
const path = (x: number, z: number, w: number, d: number) => ({
  ring: [at(x, z), at(x + w, z), at(x + w, z + d), at(x, z + d)],
  finish: stone,
  y: 0.021,
})
export const yard: Yard = {
  paving: [
    path(4.212, -3.15, 5.164, 3.448),
    path(-1.337, 0.298, 10.713, 0.608),
    path(9.376, -0.624, 1.894, 1.531),
    {
      ring: [
        at(9.401, 0.907),
        at(10.719, 0.907),
        at(12.258, 4.477),
        at(12.269, 6.02),
        at(13.369, 6.85),
        at(13.369, 7.982),
        at(12.481, 7.99),
        at(11.191, 6.375),
        at(11.052, 4.537),
      ],
      finish: stone,
      y: 0.021,
    },
    path(-4.937, -2.67, 4.951, 2.968),
    path(-1.104, -11.907, 0.588, 9.237),
    path(0.172, -15.553, 4.096, 2.864),
    path(4.268, -13.032, 1.979, 2.885),
  ],
  edges: [
    {
      kind: 'hedge',
      line: [
        at(-5.213, -14.629),
        at(-5.87, 1.705),
        at(-5.953, 9.284),
        at(-0.243, 11.019),
        at(7.202, 13.196),
        at(13.006, 15.051),
        at(13.35, 8.059),
      ],
      height: 2.282,
      depth: 1.026,
      tint: '#526328',
    },
    {
      kind: 'hedge',
      line: [at(13.216, -10.429), at(13.28, -18.223), at(12.041, -20.209)],
      height: 1.896,
      depth: 0.765,
      tint: '#677834',
    },
    {
      kind: 'hedge',
      line: [at(-2.016, -20.759), at(4.463, -20.702), at(9.452, -20.993)],
      height: 1.769,
      depth: 0.895,
      tint: '#536239',
    },
    { kind: 'board', line: [at(13.35, 6.643), at(13.35, 8.064)], height: 1.849, tint: '#735734' },
    {
      kind: 'wall',
      line: [at(-4.847, -0.12), at(-1.287, -0.12)],
      height: 1.476,
      tint: 'gault:#9e7552',
      coping: 'stone:#967f65',
    },
    {
      kind: 'privet',
      line: [at(9.684, -0.586), at(12.248, -0.586), at(12.614, 0.322)],
      height: 0.921,
      tint: '#536625',
      depth: 0.706,
    },
  ],
  shrubs: [
    [...at(2.375, 0.147), 0.928, '#666029'],
    [...at(3.04, 0.145), 0.867, '#626526'],
    [...at(5.104, 0.041), 0.733, '#61742a'],
    [...at(9.962, -1.006), 1.262, '#608231'],
    [...at(11.609, -1.162), 1.471, '#65823c'],
    [...at(13.059, 1.16), 2.109, '#74872d'],
    [...at(13.061, 3.756), 1.906, '#526b28'],
    [...at(12.988, 5.23), 1.67, '#6a7e28'],
    [...at(-2.99, 0.666), 2.969, '#637d34'],
    [...at(-4.71, 0.39), 2.182, '#487131'],
    [...at(-4.897, -5.353), 2.017, '#375623'],
    [...at(-4.571, -8.954), 1.559, '#4f6827'],
    [...at(7.985, -10.678), 1.156, '#678239'],
    [...at(6.82, -10.562), 1.092, '#495725'],
    [...at(8.741, -10.819), 1.443, '#797731'],
    [...at(10.429, -10.658), 0.916, '#58763b'],
    [...at(11.682, -10.631), 0.867, '#556c21'],
  ],
}
export default {
  homes: ['w179316412'],
  bounds: [-1669, 2362, -1639, 2407],
  walls: guards(yard).walls,
  solids: [
    ...bushes(yard),
    ['garage', plot(garage, yaw, 3.386, 6.888), 4.121],
    ['return', plot(at(14.773, -1.426), yaw, 3.219, 2.474), 3.05],
    ['bench', plot(bench, yaw - 0.584, 1.675, 0.643), 0.884],
    ['table', plot(table, yaw, 1.957, 1.874), 0.778],
    ['foldout', plot(foldout, yaw - 0.084, 2.743, 1.522), 0.913],
    ['pot-l', plot(at(6.496, -2.843), yaw, 0.473, 0.471), 0.438],
    ['pot-r', plot(at(7.679, -2.843), yaw, 0.473, 0.471), 0.438],
    ['pier', plot(at(9.677, -0.617), yaw, 0.284, 0.284), 1.457],
    ['end-pier', plot(at(12.746, -0.617), yaw, 0.284, 0.284), 1.457],
  ],
  trees: [
    [...at(-4.935, -6.08), 4.287, 3.904],
    [...at(-4.784, -14.766), 5.196, 4.076],
    // Three crowns beyond the lawn, clear of the surveyed lane and paths.
    [...at(-0.687, -20.198), 5.636, 3.914],
    [...at(4.94, -20.226), 5.126, 2.978],
    [...at(7.883, -21.722), 4.224, 2.541],
  ],
} satisfies PlacePlan
