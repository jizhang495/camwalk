import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { bushes, guards, parked, thicketEnds, type Yard } from '../../yardPlan'

// No. 14, looking over the drive. The hedge partly hides the bay and
// the narrow store is closed. Keep a clear approach to both houses.
// https://www.rightmove.co.uk/properties/96425796
export const yaw = Math.atan2(-10.8, -13.2)
export const at = frameAt([713.5, -2101.7], yaw)
export const yard: Yard = {
  paving: [
    {
      ring: [at(-2.791, 0.419), at(3.812, 0.394), at(3.752, 4.876), at(5.259, 7.807), at(-2.788, 7.839)],
      finish: 'aggregate:#bc9f79',
    },
    {
      ring: [at(0.366, 0.066), at(2.693, 0.024), at(2.588, 0.543), at(0.398, 0.526)],
      finish: 'flags:#aa9881',
      y: -0.021,
    },
    {
      ring: [at(11.514, 0.096), at(17.812, 0.042), at(17.683, 7.645), at(11.438, 7.718)],
      finish: 'pavement:#998a78',
    },
    {
      ring: [at(-0.317, -11.344), at(6.978, -11.354), at(6.967, -14.596), at(-0.345, -14.713)],
      finish: 'flags:#c3ad89',
    },
  ],
  edges: [
    {
      kind: 'leaves',
      line: [at(6.415, 0.648), at(6.447, 4.557), at(5.979, 6.762)],
      height: 1.675,
      depth: 1.131,
      tint: '#556933',
    },
    { kind: 'board', line: [at(-2.767, 0.064), at(-2.938, -5.093)], height: 1.543, tint: '#765039' },
    { kind: 'palings', line: [at(7.074, -11.692), at(7.056, -16.871)], height: 1.176, tint: '#928262' },
  ],
  shrubs: [
    [...at(5.516, 3.643), 3.317, '#425c29'],
    [...at(5.768, 2.146), 2.448, '#50693a'],
    [...at(5.727, 5.245), 1.919, '#6b7d34'],
    [...at(4.669, 1.488), 1.138, '#5c632c'],
    [...at(9.637, 1.527), 1.574, '#637941'],
    [...at(9.796, 3.516), 1.235, '#8f8e39'],
    [...at(6.289, -15.827), 0.963, '#759347'],
    [...at(-0.229, -15.494), 2.121, '#536439'],
    [...at(6.118, -17.548), 1.912, '#61804b'],
  ],
  cars: [parked(at(-1.489, 3.332), at(-1.473, 0.527), 4, 0.917)],
}
const { walls, solids } = guards(yard)
export default {
  bounds: [693, -2111, 726, -2081],
  walls,
  solids: [...solids, ...bushes(yard), ...thicketEnds(yard)],
  trees: [
    // River birch 424688 outside Nos. 14/16, city schedule 2571.
    [...at(7.498, 9.876), 4.541, 3.532, 'Betula'],
    [...at(1.358, -17.514), 5.661, 4.869],
  ],
} satisfies PlacePlan
