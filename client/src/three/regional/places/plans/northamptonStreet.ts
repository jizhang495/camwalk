import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { plot } from '../../yardPlan'

// Pavement, lane and planting beside 21 to 30 Northampton Street. The painter in
// places/northamptonStreet.ts lists the photographs. Places were read from them in
// the frames of the two fronts below, to about 0.3 m.

type Frame = (u: number, out: number) => Vec2
const frame =
  ([x, z]: Vec2, [c, s]: Vec2): Frame =>
  (u, out) => [x + u * c - out * s, z + u * s + out * c]
/** Metres along the side of the almshouses from the porch to the street corner, then out. */
export const side = frame([-260.5, -704.2], [-0.6613, -0.7501])
/** Metres along 26 to 30 from the lane, then out towards the street. */
export const terrace = frame([-294.9, -700.9], [-0.9117, 0.4108])
/** Metres along 21 to 24 from the side road, then out towards the street. */
export const shops = frame([-273.9, -719.4], [-0.7478, 0.6639])

/** Low white planters against the side wall: from, to and their depth. */
export const planters: [from: number, to: number, out: number][] = [
  [9.9, 13.1, 1.05],
  [14.55, 19.2, 1.05],
]
export const planterHigh = 0.36
/** Clipped evergreen left of the door. */
export const clipped: Vec2[] = [side(10.2, 0.5), side(12.8, 0.5)]
/** Golden shrub on the other side of the door and lower green beside it: along the wall, width, height. */
export const golden: [along: number, wide: number, high: number][] = [
  [15.2, 0.52, 1.35],
  [16.1, 0.56, 1.45],
  [17, 0.54, 1.38],
  [17.85, 0.48, 1.2],
]
export const lowGreen: typeof golden = [[18.65, 0.44, 0.95]]

/** Pier on the east side of the drive and the wall that joins it to number 30. */
export const drivePier = { at: terrace(29.48, 0.17), wide: 0.75, height: 2.9 }
export const driveYaw = 0.6212
export const driveWall: Vec2[] = [terrace(27.78, -0.2), terrace(29.2, 0.05)]
/** Hedge behind a low wall with piers, south-east of the porch. */
export const gardenHedge: Vec2[] = [
  [-262.5, -698.4],
  [-258.9, -701.4],
]
export const cornerBush: Vec2 = terrace(-0.55, -0.95)
export const lamps: [at: Vec2, yaw: number][] = [
  [side(20.7, 1.05), -2.5],
  [shops(14.95, 0.75), -2.42],
  [terrace(20.2, 0.75), -2.72],
]

const plan: PlacePlan = {
  bounds: [-325, -724, -255, -684],
  ways: ['w158932460'],
  walls: [
    ['drive-wall', driveWall, 0.34, 2.3],
    ...planters.map(([a, b, out], i): NonNullable<PlacePlan['walls']>[number] => [
      'planter-' + i,
      [side(a, out / 2), side(b, out / 2)],
      out,
      planterHigh,
    ]),
    ['clipped', clipped, 0.8, 2],
    ['golden', [side(14.8, 0.55), side(18.9, 0.55)], 0.95, 1.3],
    ['garden-hedge', gardenHedge, 0.8, 1.5],
  ],
  solids: [
    ['drive-pier', plot(drivePier.at, driveYaw, drivePier.wide, drivePier.wide), drivePier.height],
    ['corner-bush', plot(cornerBush, 0, 0.9, 0.9), 1.5],
    ...lamps.map(([at, yaw], i): NonNullable<PlacePlan['solids']>[number] => [
      'lamp-' + i,
      plot(at, yaw, 0.2, 0.2),
      6,
    ]),
  ],
}
export default plan
