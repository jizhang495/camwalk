import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'

// Merton Street, from the flank of The Porch to the Hardwick Street
// junction. One mapped footprint contains all four Stanley Terrace homes.
export const homes = [
  'w174752210',
  'w175664016',
  'w175664014',
  'w175664019',
  'w175664018',
  'w174752219',
  'w174752223',
  'w174752193',
  'w174752227',
]

// Every front except Daisy Cottage opens straight onto the pavement.
// The mapped north edge here follows the pickets. Step the brickwork back
// inside the plot and bring the three faces of the little bay forward.
// https://www.cambridge.gov.uk/media/e2zlk1ns/south-newnham-neighbourhood-plan-street-appraisal-area-a.pdf#page=7
const plot = frameAt([-552.6, 988.4], Math.atan2(-0.7, -4.6))
export const garden = 1.47
export const bay: Vec2[] = [
  [0.29, 0],
  [0.87, 0.83],
  [2.39, 0.83],
  [2.97, 0],
]
export const daisy = (x: number, z: number) => plot(x, z - garden)
const front = [daisy(0, 0), ...bay.map(([x, z]) => daisy(x, z)), daisy(Math.hypot(4.6, 0.7), 0)]
export const daisyWalls = { corners: 6, cuts: [[3, 0, ...front.flat()]] }
export const rail = [plot(0.075, -1.41), plot(0.075, -0.05), plot(3.021, -0.05)]
export const gate = plot(4.415, -0.05)
export default {
  homes,
  bounds: [-558, 987, -552, 991],
  walls: [['pickets', rail, 0.087, 0.852]],
} satisfies PlacePlan
