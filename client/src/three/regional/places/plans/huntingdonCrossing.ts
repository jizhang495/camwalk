import { solids } from '../../laidStreet'
import type { PlacePlan } from '../../places'
import { road } from './mountPleasantHalls'

// Stations from the south-east corner of w695857783, increasing towards
// Girton. At this junction w1539062231 follows the lip of the kerb. Stand
// the poles back from it, leaving the college gate and cycle lane open.
export const approach = [road(26.25, 14.25), road(28.77, 25.39), road(37.72, 15.24), road(43.12, 16.14)]

// Follow the pavement on the inside of w1539062231. On the 1.2 m
// navigation grid, rounding the kerb here led into the cycle lane.
export const pavement = [road(30.21, 14.68), road(66.32, 22.29), road(71.45, 26.29), road(85.85, 29.37)]

// Staggered crossing from w1032682167 to w141699649. Keep the buttons
// on the far ends of the island, beyond the link along w1032682168.
export const near = [road(59.61, 19.87), road(62.14, 28.97)]
export const far = [road(49.52, 27.66), road(52.19, 37.79)]
export const noses = [road(47.99, 27.09), road(63.35, 29.28), road(29.98, 25.57)]

export default {
  bounds: [-515, -1153, -439, -1092],
  solids: [
    ...solids.posts('signal', [...approach, ...near, ...far], 0.16, 3.95),
    ...solids.posts('keep-left', noses, 0.37, 1.07),
  ],
} satisfies PlacePlan
