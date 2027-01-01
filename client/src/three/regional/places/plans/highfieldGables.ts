import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { bushes, guards, parked, thicketEnds, type Yard } from '../../yardPlan'

// Same datum as the adjoining house. The hedge on the right stops
// before the garage door. The footpath turns along its left side.
// https://media.onthemarket.com/properties/17149609/1565985278/image-24-1024x1024.jpg
export const yaw = Math.atan2(6.1, 7.3)
export const at = frameAt([573, -2014.9], yaw)
export const yard: Yard = {
  paving: [
    {
      ring: [
        at(-5.061, -1.792),
        at(-0.254, -1.959),
        at(-0.248, 6.121),
        at(-4.262, 8.226),
        at(-6.614, 7.922),
        at(-6.907, 1.517),
      ],
      finish: 'aggregate:#b89d79',
    },
    {
      ring: [
        at(-6.314, -8.304),
        at(-5.071, -8.273),
        at(-4.296, -2.267),
        at(-3.014, 7.865),
        at(-4.188, 8.255),
        at(-5.273, -1.949),
      ],
      finish: 'pavement:#91877c',
      y: -0.013,
    },
    {
      ring: [
        at(-17.542, -8.262),
        at(-16.371, -8.296),
        at(-16.023, -1.551),
        at(-14.857, 5.321),
        at(-16.169, 5.578),
        at(-17.247, -1.337),
      ],
      finish: 'flags:#b1a388',
    },
    {
      ring: [at(-7.88, -23.678), at(-2.668, -23.671), at(-2.581, -27.393), at(-8.386, -27.385)],
      finish: 'pavement:#b6a083',
    },
  ],
  edges: [
    {
      kind: 'privet',
      line: [at(-0.209, -1.862), at(-0.284, 2.341), at(-0.25, 6.117)],
      height: 1.113,
      tint: '#698135',
      depth: 0.415,
    },
    {
      kind: 'wall',
      line: [at(-6.653, 5.418), at(-7.797, 5.609), at(-11.357, 5.803)],
      height: 0.398,
      tint: '#a57458',
      depth: 0.239,
    },
    {
      kind: 'leaves',
      line: [at(-10.798, -4.324), at(-10.776, 0.281), at(-10.901, 4.929)],
      height: 1.499,
      tint: '#627938',
      depth: 0.705,
    },
    { kind: 'board', line: [at(-8.317, -23.637), at(-8.482, -29.948)], height: 1.533, tint: '#866e57' },
  ],
  shrubs: [
    [...at(-7.618, -4.279), 2.215, '#658334'],
    [...at(-8.94, -4.287), 2.684, '#415e2b'],
    [...at(-10.042, -3.994), 1.981, '#566c2e'],
    [...at(-12.634, -3.617), 2.336, '#456334'],
    [...at(-14.521, -3.522), 2.675, '#597335'],
    [...at(-8.203, 4.379), 1.892, '#526835'],
    [...at(-9.861, 4.211), 2.059, '#40592c'],
    [...at(-1.442, -19.817), 1.856, '#7a3542'],
    [...at(-1.426, -21.581), 1.992, '#664339'],
    [...at(-1.326, -23.962), 2.476, '#607932'],
    [...at(-1.461, -25.433), 2.12, '#647931'],
    [...at(-2.949, -26.214), 2.051, '#8a9935'],
    [...at(-7.788, -25.977), 1.434, '#52793f'],
    [...at(-7.342, -27.682), 2.417, '#638639'],
  ],
  cars: [parked(at(-1.884, 2.24), at(-1.853, 4.895), 0, 0.89)],
  bins: [[...at(-7.932, 0.41), yaw, '#2b435d']],
}
const { walls, solids } = guards(yard)
export default {
  bounds: [546, -2035, 578, -2000],
  walls,
  solids: [...solids, ...bushes(yard), ...thicketEnds(yard)],
  trees: [
    // Hybrid cockspur thorn 424600. TL4560 returns straddle this patch
    // on the bend, in front of the gravel drive.
    [...at(-6.273, 8.511), 5.558, 4.816, 'Crataegus'],
    [...at(-16.312, -24.519), 7.418, 6.895],
    [...at(-9.177, -28.37), 3.232, 2.686],
  ],
} satisfies PlacePlan
