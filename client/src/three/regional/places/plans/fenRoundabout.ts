import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { plot } from '../../yardPlan'

// Newnham Road at Fen Causeway. Centre of OSM ring w3993089. The three
// markers sit on the island, clear of the carriageway and crossing paths.
export const centre: Vec2 = [-324.55, 632.25]
export const radius = 8.28

/** Clockwise degrees from east, in the direction of traffic. */
export function onIsland(degrees: number, r: number): Vec2 {
  const a = (degrees * Math.PI) / 180
  return [centre[0] + r * Math.cos(a), centre[1] + r * Math.sin(a)]
}

// Positions estimated from N Chadwick, 27 Oct 2013, Geograph 3888575.
// The arrow faces the approaching lane. Only one yellow back is visible.
export const markers = [
  { at: onIsland(114, 7.39), yaw: 1.16, yellow: false },
  { at: onIsland(196, 7.55), yaw: -0.95, yellow: false },
  { at: onIsland(-30, 7.94), yaw: 2.97, yellow: true },
]

// The 2015 photograph puts the reflector farther towards the garage.
// Fit its base inside the mapped splitter, clear of both one-way lanes.
export const reflector: Vec2 = [-319.53, 610.43]
export const reflectorYaw = 2.19

export default {
  bounds: [-336, 602, -311, 646],
  solids: [
    ...markers.map(({ at, yaw }, i): [string, ReturnType<typeof plot>, number] => [
      'marker-' + i,
      plot(at, yaw, 0.43, 0.23),
      1.05,
    ]),
    ['reflector', plot(reflector, reflectorYaw, 0.29, 0.18), 1.09],
  ],
} satisfies PlacePlan
