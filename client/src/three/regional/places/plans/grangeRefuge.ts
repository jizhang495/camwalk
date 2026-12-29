import { boxAt, ruler, solids } from '../../laidStreet'
import type { PlacePlan } from '../../places'

// Grange Road at Old Field, Stephen Craven, 25 August 2025.
// https://www.geograph.org.uk/photo/8138657
// Metres south on w3997905, then west. The college drive crosses at 438.7 m.
export const grange = ruler([
  [-749.2, -797.2],
  [-795.8, -160],
])
export const oldFieldPaint = { road: 'w3997905', from: 425, to: 474 }
export const nearLamp = grange.at(455.25, 4.65),
  farLamp = grange.at(431.3, 3.16),
  timber = grange.at(446.9, 5.45),
  marker = grange.at(449.1, 2.9)
export const south = grange.yaw(0) + Math.PI / 2

export default {
  bounds: [-788, -375, -777, -324],
  solids: [
    ...solids.posts('lamp', [nearLamp, farLamp], 0.18, 6),
    ...solids.posts('pole', [timber], 0.2, 7.2),
    ['keep-right', boxAt(marker, south, 0.44, 0.17), 1.1],
  ],
} satisfies PlacePlan
