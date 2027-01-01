import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { guards, post, type Yard } from '../../yardPlan'
import { forecourts, span, type BayHouse } from '../../orchardCranesbillBayPlan'

const { bay, paving, edges, fence, wall } = forecourts()
const north = frameAt([-223.2, -3284.1], Math.atan2(-7.5, -2.2))
const lane = frameAt([-124, -3207], Math.atan2(5.2, 6.2))
export const yaw = Math.atan2(-6.3, 5.5)
export const corner = frameAt([-137.7, -3205.8], yaw)
const gableYaw = Math.atan2(2, -6.6)
export const g = frameAt([-159.4, -3207.7], gableYaw)
export const lamp = north(2.92, 2.018)

// No. 50 is the northernmost drive by the field fence. The published
// extension proposal is not assumed to represent the building on site.
export const homes: Record<string, BayHouse> = {
  w641607152: bay(north, -7.912, 0, -1.242, 8.239, true, 3.671),
  w868696711: bay(north, 7.824, 0, -1.242, 8.239, true, 3.643),
  w868696710: bay(north, 7.824, 15.826, -1.242, 8.239, true, 3.606),
  w552133313: bay(lane, 1.136, 9.343, -1.803, 8.136, false, 3.947),
}
fence(north(-7.912, -10.358), north(-7.912, -15.167), north(15.826, -15.167), north(15.826, -9.481))
fence(north(0, -9.481), north(0, -15.167))
fence(north(7.824, -10.358), north(7.824, -15.167))
wall(north(15.826, -9.481), north(15.826, -1.367))

// The two corner silhouettes are different. No. 20 has a tall square
// hip and lower brick return. No. 8 turns a rendered gable onto the road.
export const tower = span(corner, 0.151, 5.978, -1.327, -7.174)
export const rear = span(corner, 0.151, 5.978, -7.174, -10.746)
export const side = span(corner, 5.978, 6.876, -2.477, -5.049)
export const elbow = [
  g(-0.224, 2.246),
  g(6.354, 2.246),
  g(6.354, -3.264),
  g(1.728, -3.264),
  g(0.445, -4.914),
  g(-3.931, -1.763),
  g(-2.147, 0.798),
  g(-1.116, 0.186),
]
export const orchardCranesbillEastWalls = {
  ...Object.fromEntries(Object.entries(homes).map(([id, h]) => [id, h.cut])),
  w552133318: { corners: 6, ring: elbow.flat() },
  w689324136: { corners: 4, ring: [tower[0], tower[1], rear[2], rear[3]].flat() },
}
wall(corner(0.151, -2.571), corner(-3.04, -2.569))
fence(corner(5.978, -10.746), lane(1.136, -2.114))
fence(
  corner(0.151, -10.746),
  lane(0.384, -8.615),
  lane(0.384, -18.411),
  lane(9.343, -18.411),
  lane(9.343, -9.939)
)
fence(lane(0.384, -15.877), lane(-7.963, -15.872))
paving.push({ ring: span(corner, 1.18, 2.277, -1.343, 3.858), finish: 'flags:#c4b283', y: -0.009 })
paving.push({ ring: span(lane, -2.211, 1.136, 2.056, -2.117), finish: 'aggregate:#837366', y: -0.008 })
fence(g(6.354, -3.264), g(8.667, -3.264))
wall(g(11.725, -0.681), g(14.972, -0.681))
// Return to the existing Nos. 6 and 10 garden fences without doubling them.
fence(g(15.236, -17.266), g(5.451, -17.453))
fence(g(0.445, -4.914), g(-2.657, -10.174))
paving.push({ ring: span(g, 0.39, 1.574, 3.887, 2.159), finish: 'flags:#bda988', y: -0.007 })
paving.push({ ring: span(g, 8.297, 12.033, 3.93, -4.757), finish: 'aggregate:#756962', y: -0.015 })
export const garden: Yard = {
  paving,
  edges,
  shrubs: [
    [...north(2.874, 1.033), 0.313, '#b05842'],
    [...north(-2.734, 0.757), 0.411, '#995038'],
    [...corner(4.183, 0.154), 0.752, '#84934f'],
    [...corner(5.285, -0.137), 0.718, '#9a9949'],
    [...corner(6.137, -0.403), 0.539, '#823a2a'],
    [...corner(6.988, -1.667), 0.697, '#62753d'],
    [...corner(-1.644, -1.664), 0.375, '#617342'],
    [...g(0.192, 2.873), 0.462, '#688343'],
    [...g(4.094, 2.872), 0.628, '#665e63'],
    [...g(5.598, 2.733), 0.592, '#746334'],
    [...lane(5.826, -0.313), 0.512, '#727e49'],
    [...lane(7.984, 0.157), 0.614, '#a3a261'],
    [...lane(9.04, 0.026), 0.672, '#87864e'],
  ],
  sheds: [
    {
      at: g(10.157, -2.389),
      yaw: gableYaw,
      size: [3.134, 3.357, 2.104, 2.634],
      walls: 'matte:#ae9f8b',
      roof: 'slate:#817364',
      door: '#a79781',
    },
  ],
}
const { walls, solids } = guards(garden)
solids.push(['lamp', post(lamp, 0.119), 5.441], ['side-window', side, 2.621])
export default {
  homes: Object.keys(orchardCranesbillEastWalls),
  walls,
  solids,
  bounds: [-230, -3293, -116, -3192],
} satisfies PlacePlan
