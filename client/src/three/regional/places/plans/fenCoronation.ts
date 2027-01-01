import type { Vec2 } from '../../../../geo'
import { planted } from '../../bramptonPlanting'
import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { guards, plot, type Yard } from '../../yardPlan'

// West side of Ditton Lane. The cottage gate and the white pickets
// in the 2006 appraisal predate the highway and tree works. Keep
// these private garden edges behind the present pavement.
// https://www.greatercambridgeplanning.org/media/iuth4qze/fen-ditton-conservation-area-appraisal-2006.pdf#page=22
export const near: Vec2 = [3791.91, -1781.88],
  nearYaw = Math.atan2(10.7, 5.22)
export const crown: Vec2 = [3785.43, -1770.65],
  crownYaw = Math.atan2(7.79, 3.72)
export const middle: Vec2 = [3777.62, -1755.99],
  middleYaw = Math.atan2(11.93, 5.39)
export const villa: Vec2 = [3760.73, -1739.85],
  villaYaw = Math.atan2(12.52, 6.21)
const a = frameAt(near, nearYaw),
  b = frameAt(crown, crownYaw)
const c = frameAt(middle, middleYaw),
  d = frameAt(villa, villaYaw)

export const gate = [b(3.42, 10.088), b(4.797, 10.109)]
export const picket = [
  { line: [d(-0.254, 17.601), d(3.246, 17.562), d(3.267, 14.723), d(4.182, 10.237)], tint: '#e8e4d8' },
  { line: [d(6.691, 14.182), d(6.717, 17.663), d(10.294, 17.709)], tint: '#dbdfd5' },
]
export const yard: Yard = {
  paving: [
    {
      ring: [
        a(-1.751, 0.069),
        a(6.042, 0.06),
        a(6.043, 4.219),
        a(5.393, 5.069),
        a(5.326, 7.336),
        a(7.078, 9.727),
        a(-1.531, 9.611),
      ],
      finish: 'aggregate:#73716c',
      y: -0.013,
    },
    {
      ring: [a(6.038, 0.028), a(7.44, 0.031), a(7.31, 1.917), a(6.032, 1.898)],
      finish: 'flags:#bdb29c',
      y: -0.009,
    },
    {
      ring: [
        b(2.912, 0.024),
        b(5.533, 0.021),
        b(5.513, 1.523),
        b(4.875, 1.528),
        b(4.812, 10.495),
        b(3.405, 10.485),
        b(3.475, 1.532),
        b(2.911, 1.525),
      ],
      finish: 'aggregate:#a5947d',
      y: -0.013,
    },
    {
      ring: [b(8.872, 0.034), b(12.472, 0.037), b(12.492, 10.466), b(8.803, 10.435)],
      finish: 'aggregate:#938879',
      y: -0.016,
    },
    {
      ring: [c(9.091, 0.026), c(13.721, 0.014), c(13.892, 11.659), c(9.753, 11.517), c(9.212, 6.515)],
      finish: 'aggregate:#96918a',
      y: -0.014,
    },
    {
      ring: [
        c(4.159, 0.014),
        c(5.489, 0.018),
        c(5.47, 1.411),
        c(9.117, 1.423),
        c(9.142, 2.468),
        c(4.155, 2.447),
      ],
      finish: 'flags:#b6b2a1',
      y: -0.011,
    },
    {
      ring: [
        d(1.928, 1.116),
        d(6.89, 1.125),
        d(6.878, 0.059),
        d(8.951, 0.064),
        d(8.879, 3.675),
        d(7.261, 5.541),
        d(6.496, 11.637),
        d(6.601, 18.554),
        d(3.344, 18.516),
        d(3.434, 14.729),
        d(4.294, 10.181),
        d(3.842, 7.856),
        d(2.121, 5.914),
      ],
      finish: 'aggregate:#ac9981',
      y: -0.018,
    },
  ],
  edges: [
    {
      kind: 'leaves',
      line: [a(5.996, 6.983), a(7.173, 7.312), a(8.007, 6.994)],
      height: 1.132,
      depth: 0.863,
      tint: '#758144',
    },
    {
      kind: 'leaves',
      line: [a(12.649, 7.494), a(12.526, 4.858), a(12.592, 1.514)],
      height: 1.427,
      depth: 1.032,
      tint: '#616e3e',
    },
    {
      kind: 'wall',
      line: [b(-0.978, 10.08), gate[0]],
      depth: 0.248,
      height: 0.801,
      tint: 'stock:#ac8e70',
      coping: 'brick:#9d6242',
    },
    {
      kind: 'wall',
      line: [gate[1], b(8.681, 10.132)],
      depth: 0.25,
      height: 0.805,
      tint: 'stock:#ac8e70',
      coping: 'brick:#9d6242',
    },
    {
      kind: 'leaves',
      line: [b(-0.72, 9.089), b(1.933, 9.098), b(2.776, 8.767)],
      height: 1.896,
      depth: 1.424,
      tint: '#51672d',
    },
    {
      kind: 'leaves',
      line: [b(5.807, 8.802), b(6.952, 9.086), b(8.276, 9.137), b(8.232, 6.883)],
      height: 1.835,
      depth: 1.46,
      tint: '#506e35',
    },
    {
      kind: 'leaves',
      line: [c(-0.427, 7.702), c(-0.472, 10.24), c(4.891, 10.492), c(8.461, 10.62)],
      height: 2.483,
      depth: 1.541,
      tint: '#56683a',
    },
    { kind: 'leaves', line: [c(7.916, 6.956), c(8.267, 8.419)], height: 1.843, depth: 1.221, tint: '#677447' },
    {
      kind: 'leaves',
      line: [d(0.151, 16.65), d(2.352, 16.726), d(2.312, 14.39), d(3.071, 10.406)],
      height: 2.257,
      depth: 1.573,
      tint: '#586942',
    },
    {
      kind: 'leaves',
      line: [d(7.773, 12.116), d(7.665, 16.442), d(9.13, 16.619)],
      height: 2.018,
      depth: 1.563,
      tint: '#506338',
    },
  ],
  shrubs: [
    [...a(9.211, 1.085), 0.704, '#6c7448'],
    [...b(1.583, 1.344), 0.887, '#827442'],
    [...b(6.719, 1.741), 0.924, '#778042'],
    [...c(1.441, 1.629), 0.87, '#707146'],
    [...c(7.293, 1.515), 0.81, '#78804c'],
    [...d(8.67, 4.771), 0.841, '#56683e'],
  ],
}
const boundary = guards(yard)
export default {
  bounds: [3762, -1794, 3806, -1731],
  homes: ['w211734003', 'w211733994', 'w211734004', 'w211734006'],
  walls: [...boundary.walls, ...planted([], picket).walls, ['gate', gate, 0.066, 1.339]],
  solids: [
    ['gable', plot(d(5.279, 0.524), villaYaw, 3.414, 1.048), 7.293],
    ['bay', plot(d(10.581, 0.49), villaYaw, 2.73, 0.98), 2.934],
  ],
  trees: [
    [...d(1.545, 11.655), 6.994, 5.414],
    [...d(9.573, 7.722), 5.292, 3.735],
    [...d(12.528, 13.479), 7.764, 6.114],
    [...d(17.677, 15.421), 6.356, 5.626],
  ],
} satisfies PlacePlan
