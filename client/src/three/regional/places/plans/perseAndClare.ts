import type { PlacePlan } from '../../places'
import { plot } from '../../yardPlan'
import { trunks } from '../../yorkPlanting'
import { beyond } from './geldartTerrace'

// Perse Almshouses, looking across Fen Causeway. N Chadwick, 27 October 2013.
// https://www.geograph.org.uk/photo/3888575
// Metres along the mapped long wall of w192651927, then out into the garden.
// The wall ends, gates and plant sizes are estimates from the single view.
export const front = beyond([-366.9, 640.5], [-346, 612.3])
export const gates = [5.09, 8.95, 19.13, 22.99, 33.17]
// The column lines up with the fifth stack. It stands in the verge,
// about 0.65 m behind the back of the pavement on w3993089.
export const lamp = front(30.1, 8.88)
type Run = NonNullable<PlacePlan['walls']>[number]

// Leave a straight 1.5 m opening at each door. The last also serves the
// return. Stop the wall short of the garage drive and keep it behind the walk.
const spans = [-2.4, ...gates.map((x) => x + 0.75)].map((start, i) => [
  start,
  i < gates.length ? gates[i] - 0.75 : 40.2,
])
export const brickwork = spans.map(
  ([a, b], i): Run => ['wall-' + i, [front(a, 8.05), front(b, 8.05)], 0.24, 0.52]
)
export const borders = spans.map(
  ([a, b], i): Run => [
    'hedge-' + i,
    [front(a + 0.35, 7.36), front(b - 0.35, 7.36)],
    0.87,
    [1.84, 1.11, 1.36, 1.15, 1.27, 1.83][i],
  ]
)

// Rounded, darker bushes break the line of the hedge, with lower planting
// in the narrow strip between the projecting gable and the wall.
export const shrubs: [number, number, number, string][] = [
  [...front(2.66, 4.3), 2.83, '#597641'],
  [...front(6.97, 6.42), 1.85, '#516d37'],
  [...front(11.45, 5.3), 1.65, '#597340'],
  [...front(14.65, 6.02), 1.93, '#5a7840'],
  [...front(16.7, 4.55), 2.29, '#55743e'],
  [...front(21.07, 5.85), 1.47, '#536b37'],
  [...front(27.16, 5.37), 3.24, '#4d6d36'],
  [...front(29.08, 3.46), 2.02, '#607942'],
  [...front(30.48, 6.1), 2.42, '#4e6e3f'],
  [...front(35.95, 6.77), 1.58, '#526433'],
  [...front(39.22, 6.85), 1.62, '#445839'],
]

export default {
  homes: ['w192651927', 'r13710410'],
  bounds: [-366, 610, -335, 649],
  // The first two forms approximate the broad crown and narrow dark
  // evergreen in the photograph. Actual species are unconfirmed.
  trees: [
    [...front(3.05, 6.15), 14.45, 12.25, 'Quercus ilex'],
    [...front(6.85, 4.57), 6.65, 1.68, 'Cupressus'],
    [...front(13.62, 4.13), 6.85, 5.15],
    [...front(31.05, 4.21), 5.91, 4.23],
  ],
  walls: [...brickwork, ...borders],
  solids: [...trunks(shrubs), ['lamp', plot(lamp, 0, 0.18, 0.18), 9.9]],
} satisfies PlacePlan
