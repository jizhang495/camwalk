import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { guards, post, type Yard } from '../../yardPlan'
import { forecourts, span, type BayHouse } from '../../orchardCranesbillBayPlan'

// The outer pair ends turn the corner with a low hipped side window.
// At the centre the front eaves lift above the neighbouring pairs.
export const yaw = Math.atan2(2.6, -7.6)
const f = frameAt([-235.2, -3282.2], yaw)
const { bay, edges, paving, fence, wall } = forecourts()
const front = 0.565,
  depth = 8.148,
  rear = front - depth
const left = 1.644,
  right = 47.981
export const homes: Record<string, BayHouse> = {
  w721089011: bay(f, 9.39, left, front, depth, true, 4.346),
  w721089012: bay(f, 9.39, 17.102, front, depth, true, 4.171),
  w721089013: bay(f, 24.853, 17.102, front, depth, true, 4.068),
  w721089014: bay(f, 24.853, 32.568, front, depth, false, 3.982),
  w721089015: bay(f, 40.281, 32.568, front, depth, false, 3.892),
  w641607144: bay(f, 40.281, right, front, depth, false, 3.811),
}
export const orchardCranesbillNorthWalls = Object.fromEntries(
  Object.entries(homes).map(([id, h]) => [id, h.cut])
)
export const corners = {
  w721089011: span(f, left - 1.063, left, -2.837, -5.712),
  w641607144: span(f, right, right + 1.063, -2.837, -5.712),
}
const back = -18.057
wall(f(left, rear), f(left, back), f(9.39, back))
wall(f(right, rear), f(right, -19.93))
fence(f(9.39, back), f(right, back))
for (const x of [17.102, 32.568, 40.281]) fence(f(x, rear), f(x, back))
for (const x of [9.39, 24.853]) fence(f(x, rear - 0.877), f(x, back))
export const lights = [f(27.731, 3.956), f(49.844, -3.9)]
export const garden: Yard = {
  paving,
  edges,
  shrubs: [
    [...f(0.322, -2.117), 0.581, '#5d633d'],
    [...f(0.245, -3.081), 0.527, '#797a51'],
    [...f(-0.015, -5.894), 0.783, '#576839'],
    [...f(0.475, -6.721), 0.578, '#81924b'],
    [...f(3.907, 2.537), 0.484, '#7c7142'],
    [...f(13.946, 2.284), 0.617, '#57663c'],
    [...f(14.875, 2.597), 0.666, '#6c7737'],
    [...f(19.542, 2.615), 0.636, '#58643f'],
    [...f(33.746, 2.875), 0.479, '#867652'],
    [...f(38.846, 1.348), 0.784, '#686f31'],
    [...f(43.19, 1.295), 0.678, '#6d942f'],
    [...f(44.836, 2.819), 0.418, '#824637'],
    [...f(48.327, -0.049), 0.891, '#786436'],
  ],
  bins: [
    [...f(16.172, 2.707), yaw, '#204351'],
    [...f(17.099, 2.871), yaw, '#393f39'],
  ],
}
const { walls, solids } = guards(garden)
for (const [id, p] of Object.entries(corners)) solids.push(['bay-' + id, p, 2.992])
for (const [i, p] of lights.entries()) solids.push(['lamp-' + i, post(p, 0.133), 5.388])
export default {
  homes: Object.keys(homes),
  walls,
  solids,
  bounds: [-288, -3302, -235, -3265],
} satisfies PlacePlan
