import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { guards, plot, post, type Yard } from '../../yardPlan'

// The trellis and low hedges sit back from the permissive cycleway.
// Leave the open end of the lawn and the walk from Iceni Way clear.
export const yaw = Math.atan2(-6.9, 17.7)
const f = frameAt([-136, -3145.5], yaw)
const corner = frameAt([-133, -3153.1], Math.atan2(-7.6, -3))
export const screen = f(15.911, 1.565)
export const garden: Yard = {
  edges: [
    {
      kind: 'privet',
      line: [f(-4.677, -6.859), f(-5.189, 0.713), f(-4.764, 5.831), f(3.627, 5.962), f(13.892, 6.184)],
      depth: 0.772,
      height: 1.337,
      tint: '#556535',
    },
    {
      kind: 'leaves',
      line: [f(-25.173, 6.007), f(-18.079, 5.712), f(-11.98, 5.346), f(-7.197, 4.783)],
      depth: 3.436,
      height: 0.878,
      tint: '#85933d',
      sprays: 5.48,
    },
    {
      kind: 'leaves',
      line: [f(-21.561, 3.384), f(-14.328, 3.178)],
      depth: 0.948,
      height: 1.013,
      tint: '#969342',
      sprays: 4.87,
    },
  ],
  shrubs: [
    [...f(-24.576, 6.241), 1.047, '#98a343'],
    [...f(-23.537, 5.484), 1.139, '#8c853c'],
    [...f(-22.554, 6.721), 1.125, '#7b8d44'],
    [...f(-21.133, 4.799), 1.238, '#98a347'],
    [...f(-18.569, 5.713), 1.044, '#827239'],
    [...f(-16.971, 4.971), 1.147, '#8e913e'],
    [...f(-13.821, 5.734), 1.258, '#859442'],
    [...f(-11.265, 4.799), 1.207, '#9ca341'],
    [...f(13.971, 0.891), 0.717, '#61763a'],
    [...f(17.258, 0.795), 0.604, '#837936'],
    [...f(17.734, 1.163), 0.535, '#868738'],
  ],
  paving: [
    {
      ring: [f(14.434, -0.044), f(17.643, -0.055), f(17.655, 1.523), f(14.425, 1.541)],
      finish: 'flags:#b0a184',
      y: -0.011,
    },
  ],
}
const { walls, solids } = guards(garden)
solids.push(['screen', plot(screen, yaw, 3.105, 0.246), 1.23])
solids.push(['render', plot(f(6.012, 0.193), yaw, 8.791, 0.676), 8.233])
for (const x of [0.986, 6.073]) solids.push(['balcony-' + x, post(corner(x, 1.181), 0.074), 5.639])
export default {
  homes: ['w192671053'],
  bounds: [-164, -3155, -119, -3134],
  walls,
  solids,
  trees: [
    [...f(-17.226, -1.021), 5.778, 3.553],
    [...f(-12.611, -3.027), 4.631, 2.947],
    [...f(-7.425, -6.871), 5.164, 3.421],
    [...f(-1.117, 3.515), 5.678, 3.526],
    [...f(6.117, 4.413), 4.117, 2.712],
    [...f(12.229, 5.137), 5.693, 4.314],
  ],
} satisfies PlacePlan
