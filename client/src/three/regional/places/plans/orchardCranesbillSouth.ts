import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { guards, post, type Yard } from '../../yardPlan'
import { forecourts, span, type BayHouse } from '../../orchardCranesbillBayPlan'

// No. 44 stands on the elbow, then three groups of projecting bays
// follow the long south-facing edge to the timber house on the turn.
export const yaw = Math.atan2(-2.7, 8)
const f = frameAt([-212.9, -3237], yaw)
const { bay, edges, paving, fence, wall } = forecourts()
export const cottage = span(f, -22.997, -17.773, -2.556, -11.621)
export const corner = span(f, -24.063, -22.997, -6.912, -9.771)
export const homes: Record<string, BayHouse> = {
  w868696713: bay(f, -17.773, -8.793, -2.556, 8.311, true, 3.991),
  w868696714: bay(f, 0, -8.793, -2.556, 8.311, false, 3.872),
  w868696715: bay(f, 0, 8.087, -2.556, 8.311, false, 3.774),
  w868696716: bay(f, 16.939, 9.712, -2.685, 8.311, false, 3.908),
  w868696717: bay(f, 16.939, 24.953, -2.685, 8.311, false, 3.821),
  w868696718: bay(f, 32.987, 24.953, -2.685, 8.311, false, 3.783),
  w868696719: bay(f, 32.987, 40.571, -2.685, 8.311, false, 3.725),
  w868696720: bay(f, 49.642, 41.752, -2.776, 8.341, false, 3.891),
  w868696721: bay(f, 49.642, 57.494, -2.776, 8.341, true, 3.817),
  w868696722: bay(f, 65.373, 57.494, -2.776, 8.341, false, 3.747),
  w552133308: bay(f, 65.373, 73.316, -2.776, 8.341, true, 3.946),
}
export const orchardCranesbillSouthWalls = {
  w868696712: { corners: 4, ring: cottage.flat() },
  ...Object.fromEntries(Object.entries(homes).map(([id, h]) => [id, h.cut])),
}
const rear = -18.216
for (const [a, b, z] of [
  [9.712, 40.571, -10.996],
  [41.752, 73.316, -11.117],
]) {
  fence(f(a, z), f(a, rear), f(b, rear), f(b, z))
}
for (const [x, z] of [
  [-17.773, -11.744],
  [-8.793, -10.867],
  [0, -10.867],
  [16.939, -10.996],
  [24.953, -10.996],
  [32.987, -10.996],
  [49.642, -11.994],
  [57.494, -11.117],
  [65.373, -11.994],
]) {
  fence(f(x, z), f(x, rear))
}
fence(f(-17.773, rear), f(8.087, rear), f(8.087, -10.867))
wall(f(-22.997, -11.621), f(-22.997, rear), f(-17.773, rear))
wall(f(73.316, -1.462), f(76.128, -1.465), f(79.895, 1.762))
for (const [a, b] of [
  [-20.958, -20.36],
  [-18.373, -17.812],
]) {
  edges.push({
    kind: 'wall',
    line: [f(a, -1.282), f(b, -1.282)],
    height: 0.939,
    tint: 'gault:#d5b48d',
    coping: 'brick:#865033',
  })
}
for (const [a, b, z] of [
  [-20.117, -18.543, -2.619],
  [8.265, 9.48, -4.644],
  [40.815, 41.664, -5.64],
]) {
  paving.push({ ring: span(f, a, b, 0.965, z), finish: 'flags:#c4b392', y: -0.008 })
  if (a > 0) fence(f(a < 10 ? 8.087 : 40.571, z), f(a < 10 ? 9.712 : 41.752, z))
}
export const lamp = f(42.625, 0.117)
export const garden: Yard = {
  paving,
  edges,
  shrubs: [
    [...f(-24.17, -7.731), 0.802, '#686934'],
    [...f(-24.423, -8.371), 0.674, '#73652b'],
    [...f(-23.161, -1.665), 0.466, '#777239'],
    [...f(-21.851, -0.898), 0.583, '#607337'],
    [...f(-5.573, -0.424), 0.824, '#67734f'],
    [...f(-3.226, -1.063), 0.597, '#667338'],
    [...f(3.478, -0.957), 0.526, '#456541'],
    [...f(4.581, -0.251), 0.571, '#695d43'],
    [...f(5.638, -0.318), 0.667, '#58683a'],
    [...f(18.175, -0.488), 0.566, '#59703e'],
    [...f(29.604, -0.608), 0.659, '#62753b'],
    [...f(35.849, -1.04), 0.589, '#939446'],
    [...f(37.871, -0.748), 0.492, '#5a7335'],
    [...f(44.537, -0.547), 0.717, '#768766'],
    [...f(46.849, -0.637), 0.541, '#797043'],
    [...f(54.11, -0.624), 0.639, '#456232'],
    [...f(68.363, 0.433), 0.414, '#824531'],
    [...f(68.328, -0.224), 0.55, '#763e30'],
  ],
  bins: [
    [...f(-0.817, -1.835), yaw, '#40654c'],
    [...f(0.998, -1.911), yaw, '#444b49'],
    [...f(2.687, -1.706), yaw, '#48494a'],
  ],
}
const { walls, solids } = guards(garden)
solids.push(['side-window', corner, 3.119], ['lamp', post(lamp, 0.125), 5.412])
export default {
  homes: Object.keys(orchardCranesbillSouthWalls),
  bounds: [-235, -3263, -137, -3209],
  walls,
  solids,
} satisfies PlacePlan
