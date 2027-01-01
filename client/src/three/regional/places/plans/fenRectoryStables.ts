import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { guards, parked, type Yard } from '../../yardPlan'

export const stable: Vec2 = [3467.72, -1968.19]
export const stableYaw = Math.atan2(-4.15, 8.07)
export const bungalow: Vec2 = [3483.79, -1954.6]
export const bungalowYaw = Math.atan2(0.39, 19.01)
const s = frameAt(stable, stableYaw),
  b = frameAt(bungalow, bungalowYaw)

// The appraisal shows both entrances from the road, the first through
// ironwork and the second between tall walls below the west tower.
// https://www.greatercambridgeplanning.org/media/iuth4qze/fen-ditton-conservation-area-appraisal-2006.pdf#page=12
const wall = 'mixedStock:#b59e81:#957964:0.281'
const cap = 'stone:#a39176'
export const gate = [s(10.951, 14.61), s(13.77, 13.781)]
export const gardenGate = [b(-8.89, 5.182), b(-6.106, 6.016)]
export const yard: Yard = {
  edges: [
    { kind: 'wall', line: [s(-0.912, 16.924), gate[0]], tint: wall, coping: cap, height: 1.487, depth: 0.322 },
    { kind: 'wall', line: [gate[1], gardenGate[0]], tint: wall, coping: cap, height: 1.583, depth: 0.363 },
    {
      kind: 'wall',
      line: [gardenGate[1], b(0.894, 8.147), b(3.048, 8.86)],
      tint: wall,
      coping: cap,
      height: 1.468,
      depth: 0.323,
    },
    {
      kind: 'wall',
      line: [b(10.972, 11.405), b(22.583, 15.16), b(22.481, 6.419)],
      tint: 'stock:#c8bba2',
      coping: cap,
      height: 1.66,
      depth: 0.317,
    },
    { kind: 'leaves', line: [s(6.821, 3.156), s(5.108, 3.321)], height: 2.487, depth: 1.59, tint: '#576235' },
    {
      kind: 'leaves',
      line: [s(9.652, 14.121), s(6.742, 14.831), s(2.493, 15.681)],
      height: 1.986,
      depth: 1.281,
      tint: '#516530',
      sprays: 3.122,
    },
  ],
  paving: [
    {
      ring: [
        s(0.031, 0.019),
        s(3.32, 0.012),
        s(3.615, 4.617),
        s(7.83, 4.729),
        s(9.659, 1.731),
        s(9.766, -13.495),
        s(11.192, -13.439),
        s(11.31, 1.952),
        s(14.548, 11.742),
        s(14.156, 14.944),
        s(11.047, 15.732),
        s(7.149, 7.871),
        s(0.295, 7.49),
      ],
      finish: 'aggregate:#a49883',
      y: -0.014,
    },
    {
      ring: [
        b(-9.166, 6.145),
        b(-5.95, 7.067),
        b(0.826, 3.536),
        b(3.548, 3.511),
        b(3.556, 0.064),
        b(-6.012, 0.368),
      ],
      finish: 'looseGravel:#ab9d83',
      y: -0.014,
    },
    {
      ring: [b(4.155, 7.481), b(9.859, 7.321), b(10.949, 12.688), b(3.106, 10.121)],
      finish: 'aggregate:#b6a88f',
      y: -0.014,
    },
    {
      ring: [b(10.377, 1.281), b(12.463, 1.284), b(12.476, 0.143), b(10.395, 0.156)],
      finish: 'flags:#bfaf94',
      y: -0.012,
    },
  ],
  cars: [parked(s(1.493, 3.616), s(3.226, 8.643), 6, 0.938)],
  shrubs: [
    [...s(11.794, -2.35), 0.762, '#6b813c'],
    [...s(11.908, -7.376), 0.828, '#576832'],
    [...b(-5.824, 6.606), 0.817, '#4b6935'],
    [...b(-5.265, 6.753), 0.704, '#586f43'],
    [...b(-4.761, 6.891), 0.631, '#69894b'],
    [...b(1.187, 8.693), 0.961, '#739050'],
    [...b(2.146, 8.981), 0.738, '#506731'],
  ],
}
const boundary = guards(yard)
export default {
  bounds: [3458, -1976, 3508, -1939],
  homes: ['w211713403', 'w211713420'],
  walls: [...boundary.walls, ['stable-gate', gate, 0.094, 1.167], ['garden-gate', gardenGate, 0.102, 1.333]],
  solids: boundary.solids,
  trees: [
    [...s(7.016, 12.147), 5.771, 5.716],
    [...b(-2.145, 5.418), 12.138, 8.19],
    [...b(14.852, 10.421), 14.844, 8.735],
    [...s(11.784, -15.465), 11.424, 4.817, 'Taxus'],
  ],
} satisfies PlacePlan
