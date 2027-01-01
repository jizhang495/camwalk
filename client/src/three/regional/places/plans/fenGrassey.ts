import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { bushes, guards, plot, type Yard } from '../../yardPlan'

// No. 21 stands unusually close to Green End. Keep its frontage flush
// and leave both the track by No. 19 and the footpath opposite clear.
export const front: Vec2 = [3485.15, -2335.45]
export const yaw = Math.atan2(11.07, 1.84)
const p = frameAt(front, yaw)
export const garage = p(-8.896, -5.145)
export const garageYaw = yaw - Math.PI / 2
export const yard: Yard = {
  paving: [
    {
      ring: [p(-0.012, -0.399), p(-0.015, -2.103), p(-2.41, -2.128), p(-2.189, 0.312), p(-0.647, 0.312)],
      finish: 'flags:#968778',
      y: -0.006,
    },
    {
      ring: [p(-11.4, -6.475), p(-11.434, -3.331), p(-12.747, -1.387), p(-15.769, -1.381), p(-14.772, -5.774)],
      finish: 'looseGravel:#bfb3a0',
      y: -0.014,
    },
  ],
  edges: [
    {
      kind: 'wall',
      line: [p(-0.138, -6.653), p(-6.162, -6.588)],
      depth: 0.203,
      height: 1.624,
      tint: 'render:#e2d7bd',
      coping: 'stone:#948368',
    },
    {
      kind: 'leaves',
      line: [p(-1.875, -5.387), p(-4.344, -4.155), p(-5.784, -3.965)],
      depth: 1.303,
      height: 2.644,
      tint: '#526433',
      sprays: 3.8,
    },
    {
      kind: 'leaves',
      line: [p(-15.984, -4.702), p(-17.533, -4.672), p(-18.066, -7.78), p(-18.032, -13.666)],
      depth: 1.618,
      height: 2.566,
      tint: '#475f38',
      sprays: 3.1,
    },
    {
      kind: 'leaves',
      line: [p(-17.977, -13.664), p(-17.459, -19.445)],
      depth: 1.246,
      height: 2.155,
      tint: '#536d3b',
      sprays: 2.3,
    },
    {
      kind: 'wall',
      line: [p(11.599, -1.664), p(13.38, -1.549), p(17.379, -1.234)],
      depth: 0.285,
      height: 0.826,
      tint: 'stock:#cabc9e',
    },
    {
      kind: 'leaves',
      line: [p(11.973, -2.403), p(13.297, -2.383), p(17.391, -2.113)],
      height: 1.472,
      depth: 1.078,
      tint: '#395433',
      sprays: 2.7,
    },
  ],
  shrubs: [
    [...p(-0.984, -5.736), 1.443, '#40552d'],
    [...p(-2.466, -3.638), 1.73, '#567534'],
    [...p(-0.473, -3.255), 0.622, '#657846'],
    [...p(-12.102, -6.173), 0.884, '#627936'],
    [...p(-14.389, -6.018), 1.252, '#506231'],
    [...p(-16.194, -5.787), 1.938, '#516b34'],
  ],
}
const boundary = guards(yard)
export default {
  bounds: [3460, -2358, 3496, -2315],
  homes: ['w211724259', 'w211724219'],
  walls: boundary.walls,
  solids: [...boundary.solids, ...bushes(yard), ['garage', plot(garage, garageYaw, 2.88, 5.094), 3.891]],
  trees: [
    [...p(12.943, -2.765), 6.35, 4.166, 'Pinus'],
    [...p(16.12, -1.928), 10.884, 8.87, 'Pinus'],
    [...p(-1.982, -5.762), 7.85, 6.21],
    [...p(-18.576, -9.386), 7.13, 5.463],
    // Small crowns on either side of the dirt footway, outside the
    // mapped wood. The 2022 surface gives the heights, not the stems.
    [3494.338, -2346.343, 7.846, 6.33],
    [3493.947, -2336.814, 9.591, 8.693],
    [3490.981, -2331.51, 8.974, 8.641],
    [3490.678, -2323.121, 8.687, 6.412],
    [3488.932, -2317.488, 11.704, 6.527],
  ],
} satisfies PlacePlan
