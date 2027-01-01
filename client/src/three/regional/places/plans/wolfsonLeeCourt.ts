import { boxAt, ruler } from '../../laidStreet'
import type { PlacePlan } from '../../places'

// The white bay at the west end of Selwyn Gardens House faces Lee Court.
// Bench position estimated down the passage from East Court.
// https://www.cambridge-colleges.co.uk/wp-content/uploads/2020/12/IMG_3786-1024x683.jpg
export const front = ruler([
  [-1070.5, 593.9],
  [-1057.1, 596.3],
])
export const seat = front.at(-6.52, 1.87)
export const seatYaw = front.yaw(0) + 0.04

export default {
  bounds: [-1088, 589, -1056, 599],
  homes: ['w137260087'],
  solids: [['seat', boxAt(seat, seatYaw, 1.58, 0.59), 0.9]],
} satisfies PlacePlan
