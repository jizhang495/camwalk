import { boxAt, ruler } from '../../laidStreet'
import type { PlacePlan } from '../../places'

// D01 B454. Keep the two boards and the restaurant screens inside the row
// of bollards on w148815860. The timber shopfront is recessed by 620 mm.
// https://locations.pizzaexpress.com/cambridge-bridge-street
// https://commons.wikimedia.org/wiki/File:1331841_II_15_AND_16,_BRIDGE_STREET_Cambridge_20250614_0004.jpg
const timber = ruler([
  [48.3, -532.1],
  [54.3, -524.9],
])
const cream = ruler([
  [54.3, -524.9],
  [57.6, -520.2],
])
const grey = ruler([
  [57.6, -520.2],
  [63.5, -512.2],
])

function position(face: typeof timber, s: number, d: number) {
  return { at: face.at(s, d), yaw: face.yaw(0) }
}

// Align both pairs on the pavement, leaving the recessed strip beneath
// the timber jetty open all the way to the mouth of Jordan’s Yard.
export const tables = [
  position(timber, 6.964, 0.703),
  position(timber, 8.483, 0.703),
  position(cream, 2.446, 0.703),
  position(cream, 4.159, 0.703),
]
export const screens = [position(timber, 7.446, 1.36), position(cream, 3.329, 1.36)]
export const boards = [position(timber, 3.911, 0.692), position(grey, 1.375, 0.77)]
type Solid = NonNullable<PlacePlan['solids']>[number]
export default {
  bounds: [49, -530, 59, -517],
  solids: [
    ...tables.map(({ at, yaw }, i): Solid => ['table-' + i, boxAt(at, yaw, 1.486, 0.702), 0.837]),
    ...screens.map(({ at, yaw }, i): Solid => ['screen-' + i, boxAt(at, yaw, 1.684, 0.279), 0.949]),
    ...boards.map(({ at, yaw }, i): Solid => ['board-' + i, boxAt(at, yaw, 0.552, 0.461), 0.901]),
  ],
} satisfies PlacePlan
