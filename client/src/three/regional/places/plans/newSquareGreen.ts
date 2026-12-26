import type { PlacePlan } from '../../places'
import { solids } from '../../laidStreet'
import { benches, columns, lanterns, litterBins, pole, rails, trees } from '../../newSquareGreenPlan'
import { plot } from '../../yardPlan'

// The rails, lamps, seats and limes of the green. The photographs are named in newSquareGreenPlan.ts.
export default {
  bounds: [646, -331, 796, -258],
  trees,
  walls: rails.map((line, i): [string, typeof line, number, number] => ['rail-' + i, line, 0.14, 0.8]),
  solids: [
    ...solids.posts('pole', [pole.at], 0.3, 5),
    ...solids.posts('lantern', lanterns.map(({ at }) => at), 0.3, 5),
    ...solids.posts('column', columns.map(({ at }) => at), 0.18, 5),
    ...benches.map(({ at, yaw }, i): [string, ReturnType<typeof plot>, number] => ['bench-' + i, plot(at, yaw, 1.8, 0.6), 0.85]),
    ...litterBins.map(({ at, yaw }, i): [string, ReturnType<typeof plot>, number] => ['litter-' + i, plot(at, yaw, 0.6, 0.6), 1.4]),
  ],
} satisfies PlacePlan
