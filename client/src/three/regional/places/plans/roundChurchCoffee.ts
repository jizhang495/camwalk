import { boxAt, ruler } from '../../laidStreet'
import type { PlacePlan } from '../../places'

// 16 Round Church Street, w1288750542. Keep the seat under the awning
// and the clear space beside the door on w104019045.
// https://media.sociability.app/review/155244/6461_1767882781_image_0.jpg (January 2026)
const face = ruler([
  [69.4, -504.5],
  [82.6, -514],
])
export const seat = face.at(14.592, 0.406),
  span = 2.229,
  baskets = [face.at(12.153, 0.382), face.at(15.963, 0.421)],
  angle = face.yaw(0)
export default {
  bounds: [79, -515, 84, -510],
  solids: [
    ['bench', boxAt(seat, angle, span, 0.612), 0.948],
    ['left', boxAt(baskets[0], angle, 0.376, 0.376), 0.52],
    ['right', boxAt(baskets[1], angle, 0.396, 0.396), 0.52],
  ],
} satisfies PlacePlan
