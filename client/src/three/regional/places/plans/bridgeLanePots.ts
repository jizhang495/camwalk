import type { PlacePlan } from '../../places'
import { boxAt, ruler } from '../../laidStreet'

// The pots flank the restaurant steps in the June 2025 photograph. Keep
// the walk to the right across the whole width of the covered way clear.
// https://commons.wikimedia.org/wiki/File:1331842_II_25_AND_26,_BRIDGE_STREET_Cambridge_20250614_0001.jpg
const front = ruler([
  [-19.6, -609.5],
  [-10.2, -601.3],
])
export const pots = [5.41, 7.502].map((s) => front.at(s, 0.384))
export const yaw = front.yaw(0)
type Solid = NonNullable<PlacePlan['solids']>[number]
export default {
  bounds: [-17, -607, -13, -603],
  solids: pots.map((at, i): Solid => ['planter-' + i, boxAt(at, yaw, 0.437, 0.437), 1.671]),
} satisfies PlacePlan
