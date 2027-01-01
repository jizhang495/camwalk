import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { plot } from '../../yardPlan'

// The five bays on the north side of Market Square run west to east
// along the south wall of Block 2B. Here Z is out towards the square.
// https://homes.bidwells.co.uk/properties/eddington-cambridge-cb3-0qz/341190/
export const piers = [0, 8.04, 15.74, 23.42, 31.12, 38.83]
export const yaw = Math.atan2(2, 45.1)
const s = Math.sin(yaw),
  c = Math.cos(yaw)
function point(u: number, z: number): Vec2 {
  return [-2097.1 + u * c + z * s, -1608.3 - u * s + z * c]
}

// La Pizzica’s photograph places the glazed dining area to the right of
// its doors. Green Nest’s produce display has its own awning. The pale
// green troughs border the seats. Their depths are estimates.
// https://www.lapizzicacambridge.com/
// https://eddington-cambridge.co.uk/shops-and-services
export const dining = { x: 28.43, z: 2.042, width: 4.93, depth: 4.014 }
export const fruit = { x: 20.79, z: 0.49, width: 3.47, depth: 0.946 }
export const troughs: [x: number, z: number, width: number, depth: number][] = [
  [20.41, 2.32, 2.26, 0.5],
  [23.38, 1.47, 0.48, 1.98],
  [28.36, 4.37, 1.87, 0.47],
  [30.46, 4.37, 1.87, 0.47],
]
export const pots: [number, number][] = [
  [23.49, 3.58],
  [26.99, 4.35],
]
const outline = ({ x, z, width, depth }: typeof dining) => plot(point(x, z), yaw, width, depth)
const solids: NonNullable<PlacePlan['solids']> = [
  ['dining', outline(dining), 3.04],
  ['fruit', outline(fruit), 1.42],
]
troughs.forEach(([x, z, w, d], i) => solids.push(['trough' + i, plot(point(x, z), yaw, w, d), 0.48]))
pots.forEach(([x, z], i) => solids.push(['pot' + i, plot(point(x, z), yaw, 0.53, 0.53), 0.53]))
export default {
  bounds: [-2098, -1625, -2051, -1604],
  solids,
} satisfies PlacePlan
