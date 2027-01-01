import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { plot } from '../../yardPlan'

// Eddington Avenue runs north from the junction of the two hotels.
// The doorway is set behind the mapped face. Only the last part of
// each metal return projects into the footway.
// https://www.breaksandbites.co.uk/2024/04/25/take-a-look-at-this-aparthotel-in-cambridge/
export const entry = { at: 11.62, width: 4.13, side: 0.283, out: 0.724, height: 2.51 }
const yaw = Math.atan2(16.1, -0.5)
function post(sign: number) {
  const u = entry.at + (sign * (entry.width - entry.side)) / 2
  const v = entry.out / 2
  const centre: Vec2 = [
    -2029.1 + u * Math.cos(yaw) + v * Math.sin(yaw),
    -1738.7 - u * Math.sin(yaw) + v * Math.cos(yaw),
  ]
  return plot(centre, yaw, entry.side, entry.out)
}
export default {
  solids: [
    ['left', post(-1), entry.height],
    ['right', post(1), entry.height],
  ],
} satisfies PlacePlan
