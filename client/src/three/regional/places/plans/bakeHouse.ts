import type { Vec2 } from '../../../../geo'
import type { OpenFloor } from '../../homePlan'
import { boxAt } from '../../laidStreet'
import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'

// The street corner of the L lies about 2.3 m east and 4.1 m south of
// w150904765's old corner. Fit the two ridges in EA TL4050 and the view
// west to the church window, Geograph 8270657. Keep the paved apron open.
export const bakeOrigin: Vec2 = [-575.5, 3338.94]
export const bakeYaw = 2.93466
export const front = frameAt(bakeOrigin, bakeYaw)
export const bakeHouseGround: OpenFloor = {
  solid: [
    [
      front(-12.61, 0),
      front(0, 0),
      front(2.118, -11.46),
      front(-2.206, -11.46),
      front(-3.781, -6.032),
      front(-12.61, -6.032),
    ],
  ],
  walks: [],
  ceilings: [],
}

export const pier = front(-5.57, 4.18)
export const yardWall = [front(-12.47, 2.911), pier]
export const porchPost = front(-9.494, 2.238)

// The adjacent grade II vicarage faces the church across the drive.
// Surveyed profile of the main range, northern outshot and canted bay.
export const houseOrigin: Vec2 = [-579.59, 3362.81]
export const houseYaw = -1.83158
export const house = frameAt(houseOrigin, houseYaw)
export const vicarageGround: OpenFloor = {
  solid: [
    boxAt(house(8.26, -4.245), houseYaw, 16.52, 8.49),
    boxAt(house(-1.69, -2.891), houseYaw, 3.38, 4.279),
    [house(5.392, -8.49), house(6.371, -10.13), house(9.973, -10.13), house(10.953, -8.49)],
  ],
  walks: [],
  ceilings: [],
}
export const green = [house(-8.647, -0.068), house(-4.094, 1.561), house(-1.203, 2.127)]
export const driveHedge = [front(10.996, -7.627), front(13.518, -18.969), front(14.662, -23.773)]
export const bed = [house(1.226, 2.491), house(2.517, 2.697), house(3.55, 2.416)]
export const garden = [house(9.732, 0.06), house(9.732, 7.646), house(19.484, 8.861)]

export default {
  bounds: [-596, 3330, -561, 3384],
  walls: [
    ['yard', yardWall, 0.31, 1.337],
    ['porch', [front(-12.463, 0), front(-12.463, 2.335)], 0.283, 2.461],
    ['garden', garden, 0.284, 2.101],
    ['green', green, 1.526, 2.791],
    ['drive', driveHedge, 0.859, 1.421],
    ['bed', bed, 0.946, 0.693],
  ],
  solids: [
    ['pier', boxAt(pier, bakeYaw - 0.182, 0.471, 0.47), 1.99],
    ['post', boxAt(porchPost, bakeYaw, 0.118, 0.118), 2.52],
    ['landing', boxAt(house(3.925, 0.973), houseYaw, 4.371, 2.077), 1.05],
    ['steps', boxAt(house(6.682, 0.986), houseYaw, 1.685, 1.683), 0.96],
  ],
} satisfies PlacePlan
