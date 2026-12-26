import { solids } from '../../laidStreet'
import type { PlacePlan } from '../../places'
import { birch, cars, columns, gates, kerbs, lantern, piers, posts, yard } from '../../squareGardens'
import { guards, plot } from '../../yardPlan'

// The south and east sides of New Square with their front gardens, and Jesus Terrace. The
// figures and photographs are in squareGardens.ts.
const closed = guards(yard)
export default {
  bounds: [634, -289, 811, -175],
  ways: Object.keys(kerbs),
  kerbs,
  walls: closed.walls,
  solids: [
    ...closed.solids,
    ...piers.map(({ at, yaw, high }, i): [string, ReturnType<typeof plot>, number] => [
      'pier-' + i,
      plot(at, yaw, 0.34, 0.34),
      high,
    ]),
    ...solids.posts('post', posts, 0.13, 0.8),
    ...solids.posts('column', [...columns, lantern], 0.18, 5),
    ...solids.cars(cars),
    ...solids.posts('birch', [birch.at], 0.45, 6),
    ...gates.map(({ at, yaw, w }, i): [string, ReturnType<typeof plot>, number] => [
      'gate-' + i,
      plot(at, yaw, w, 0.12),
      2.05,
    ]),
  ],
} satisfies PlacePlan
