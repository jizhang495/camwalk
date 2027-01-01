import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { guards, post, type Yard } from '../../yardPlan'

// Both frontages move back from the mapped garden edge. No. 31 turns
// again at the short side window and presents a gable to the grass.
export const yaw = Math.atan2(-1.7, 5.3)
export const f = frameAt([-200.7, -3169], yaw)
export const hip = [f(0, -3.541), f(5.575, -3.541), f(5.575, -9.479), f(0, -9.479)]
export const rear = [hip[3], hip[2], f(5.575, -12.716), f(0, -12.716)]
export const bend = [
  hip[1],
  f(11.678, -3.541),
  f(12.526, -4.407),
  f(13.203, -3.817),
  f(15.914, -6.738),
  f(12.237, -10.157),
  f(10.981, -9.439),
  hip[2],
]
export const orchardCranesbillBendWalls = {
  w868696693: { corners: 4, ring: [hip[0], hip[1], rear[2], rear[3]].flat() },
  w868696692: { corners: 6, ring: bend.flat() },
}
export const blade = f(-4.762, -0.101)
export const lamp = f(-5.173, -4.346)
export const garden: Yard = {
  paving: [
    {
      ring: [f(3.481, -3.606), f(4.865, -3.611), f(4.892, 4.741), f(3.394, 4.621)],
      finish: 'flags:#b99e79',
      y: -0.008,
    },
    {
      ring: [
        f(9.329, -3.677),
        f(10.661, -3.663),
        f(10.678, 0.881),
        f(16.038, -3.14),
        f(16.855, -1.961),
        f(9.348, 3.731),
      ],
      finish: 'flags:#b6a07d',
      y: -0.009,
    },
    {
      ring: [f(-2.421, -8.518), f(0.015, -8.525), f(0.014, -4.389), f(-2.426, -4.331)],
      finish: 'flags:#c4b08c',
      y: -0.006,
    },
  ],
  edges: [
    {
      kind: 'privet',
      line: [f(-4.182, -10.842), f(-4.17, 1.476), f(-3.482, 2.43), f(2.75, 2.378)],
      height: 1.323,
      depth: 0.954,
      tint: '#546e36',
    },
    { kind: 'privet', line: [f(5.421, 2.361), f(7.721, 2.352)], height: 1.083, depth: 0.856, tint: '#617b3c' },
    {
      kind: 'wall',
      line: [f(-4.094, -10.825), f(-3.771, -16.873), f(4.257, -16.883)],
      depth: 0.241,
      height: 1.839,
      tint: 'gault:#d7b47e',
      coping: 'brick:#894a36',
    },
    {
      kind: 'board',
      line: [f(4.251, -16.894), f(11.083, -16.889), f(12.047, -10.141)],
      height: 1.832,
      tint: '#8f7152',
    },
    { kind: 'board', line: [rear[2], f(5.599, -16.891)], height: 1.755, tint: '#856548' },
    {
      kind: 'leaves',
      line: [f(6.432, -2.877), f(8.742, -2.844)],
      height: 0.532,
      depth: 0.641,
      tint: '#68814c',
    },
  ],
  shrubs: [
    [...f(-0.398, -1.082), 0.634, '#6e7b39'],
    [...f(11.766, -2.212), 0.586, '#6b7338'],
    [...f(7.436, -2.152), 0.36, '#8e724d'],
  ],
}
const { walls, solids } = guards(garden)
solids.push(['light', post(lamp, 0.14), 5.283])
for (const s of [-1, 1]) solids.push(['blade-' + s, post(f(-4.762, -0.101 + 0.566 * s), 0.056), 0.969])
export default {
  homes: ['w868696693', 'w868696692'],
  bounds: [-206, -3187, -183, -3162],
  trees: [[...f(0.669, 1.044), 7.113, 4.482]],
  walls,
  solids,
} satisfies PlacePlan
