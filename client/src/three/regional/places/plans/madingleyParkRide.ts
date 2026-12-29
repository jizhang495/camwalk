import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { plot, post } from '../../yardPlan'

// Anthony Parkes, 1 October 2022, https://www.geograph.org.uk/photo/7300153
// From w32943257 vertex 0 towards 3, with positive r towards the bus loop.
// Use the same plan for the roof frames, ticket machines and their contacts.
export const officeYaw = Math.atan2(-10.5, 13.5)
const front = frameAt([-2281.4, -1192], officeYaw)
export const officePoint = (s: number, r: number) => front(-s, r)
export const canopies = [
  { from: 1.43, to: 7.17, inner: 1.23, outer: 3.14 },
  { from: 13.7, to: 18.3, inner: 1.23, outer: 3.25 },
]
export const tickets = [2.96, 3.72, 5.06]
export const drain = 0.44
export const lamp = officePoint(19.1, 3.78)
const solids: NonNullable<PlacePlan['solids']> = [
  ['lamp', post(lamp, 0.17), 7],
  ['drain', plot(officePoint(drain, 0.162), officeYaw, 0.246, 0.325), 2.57],
]
for (const { from, to, inner, outer } of canopies)
  for (const s of [from, to])
    for (const r of [inner, outer])
      solids.push([`post-${s}-${r}`, plot(officePoint(s, r), officeYaw, 0.14, 0.14), 2.69])
for (const s of tickets) solids.push([`ticket-${s}`, plot(officePoint(s, 0.28), officeYaw, 0.72, 0.56), 1.94])

// Leave the original path graph through the waiting area and between the
// radial shelters. No new through route or additional arrival at the bays.
export default {
  bounds: [-2300, -1230, -2258, -1184],
  ways: ['w502868517', 'w349911338', 'w388418489'],
  solids,
  // Beyond the lamp at w32943264. The EA 1 m first returns reach 18.24 m
  // above the ground. The stem and spread of this crown are approximate.
  trees: [[-2357.1, -1250.2, 18.2, 10.7]],
  homes: ['w32943257', 'w32943258', 'w322745725', 'w322745751', 'w322745803'],
} satisfies PlacePlan
