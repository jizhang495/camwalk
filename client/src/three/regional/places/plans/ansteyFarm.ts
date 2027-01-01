import type { Vec2 } from '../../../../geo'
import type { OpenFloor } from '../../homePlan'
import { boxAt } from '../../laidStreet'
import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'

// Grantchester Road and the former yard turns of Anstey Hall Farm.
// The mapped rectangles cross the survey near the lane and miss the
// projecting west wing. Use the same limits for walls and navigation.
// Local X goes west at the house and north in the yard. Positive Z
// faces outwards, towards the road and the farm drive respectively.
export function axis(origin: Vec2, yaw: number) {
  return { origin, yaw, at: frameAt(origin, yaw) }
}
export const farm = axis([-680.3, 3327.2], 2.89926)
export const court = axis(farm.at(26.824, -11.937), 1.37518)
export type Range = [left: number, right: number, back: number, front: number]
export const house: Range[] = [
  [-1.753, 6.123, -19.987, -2.574],
  [6.123, 18.042, -8.779, -3.179],
  [6.123, 11.213, -17.423, -11.341],
]
export const stable: Range[] = [
  [-9.538, 0, -5.858, 0],
  [0, 5.744, -5.677, 0.042],
]
export const barn: Range[] = [
  [-22.24, -9.538, -6.549, 0.126],
  [-41.595, -22.24, -8.701, 0.234],
  [-29.854, -23.408, -10.018, -8.701],
  [-44.049, -41.595, -8.487, -0.472],
]
export const north: Range = [26.761, 34.185, -75.041, -57.221]
export const dove: Range = [28.642, 33.698, -81.528, -76.244]
export const south: Range = [28.36, 34.211, -97.074, -83.117]

// The Dovecote is joined to the converted range on its north side.
// The glazing is private and spans the gap between the two envelopes.
export const link: Range = [29.986, 32.365, dove[3], north[2]]

function floor(frame: typeof farm, parts: Range[]): OpenFloor {
  return {
    solid: parts.map(([a, b, c, d]) => boxAt(frame.at((a + b) / 2, (c + d) / 2), frame.yaw, b - a, d - c)),
    ceilings: [],
    walks: [],
  }
}
export const ansteyGround = new Map<string, OpenFloor>([
  ['w150904761', floor(farm, house)],
  ['w179316432', floor(court, stable)],
  ['w179316401', floor(court, barn)],
  ['w179316448', floor(farm, [north, link])],
  ['w179316454', floor(farm, [dove])],
  ['w179316413', floor(farm, [south])],
])

// Pale double gates appear in the council's October 2025 appraisal,
// p.13. The service drive w802095455 still runs between these piers.
// Leave both gate leaves folded back to retain its full walking line.
const line = (...points: Vec2[]) => points.map(([u, v]) => farm.at(u, v))
export const houseWall = line([-19.3, 7.6], [-11.6, 4.57], [-3.63, 1.29], [-2.31, 0.478], [-1.753, -2.574])
export const pots = line([-1.057, -1.527], [1.297, -2.189], [5.501, -2.199], [6.629, -2.762])
export const wicket = line([18.042, -3.179], [18.875, -3.4])
export const curve = line(
  [18.875, -3.4],
  [19.526, -3.49],
  [20.127, -3.609],
  [20.502, -3.902],
  [20.726, -4.288],
  [20.538, -4.826],
  [20.315, -5.214]
)
export const gateLeft = line([20.315, -5.214], [19.58, -7.13])
export const gateRight = line([24.514, -6.246], [24.171, -8.32])
export const laneWall = line(
  [24.514, -6.246],
  [25.148, -5.651],
  [25.724, -5.487],
  [27.23, -5.694],
  [32.69, -6.32],
  [34.03, -7.78]
)
export const ivy = line([28.077, -5.25], [32.002, -5.902], [34.44, -7.506])
export const meadow = line([38.4, -56.1], [38.64, -68.86], [38.877, -79.95], [38.34, -98.1])

// Small private gardens along the returning east side. The service
// roads stop short of both strips of pale gravel.
export const barnScreen = [court.at(-40.191, 0.234), court.at(-40.191, 4.163)]
export const lowRail = line([27.976, -82.983], [23.994, -82.983])
export const tubs = line([27.571, -87.57], [27.58, -86.657], [25.965, -61.514], [25.945, -60.114])

type Solid = NonNullable<PlacePlan['solids']>[number]

export default {
  bounds: [-742, 3323, -659, 3416],
  homes: [...ansteyGround.keys()],
  // Small tree against the timber gables in the 2025 court view.
  trees: [[...court.at(-22.872, 0.993), 8.76, 3.96, 'Betula']],
  solids: [
    ...pots.map((p, i): Solid => ['pot-' + i, boxAt(p, farm.yaw, 0.489, 0.489), 0.427]),
    ...tubs.map((p, i): Solid => ['box-' + i, boxAt(p, farm.yaw, 0.441, 0.441), 0.389]),
  ],
  walls: [
    ['garden', houseWall, 0.31, 1.59],
    ['wicket', wicket, 0.12, 1.45],
    ['turn', curve, 0.32, 1.52],
    ['left', gateLeft, 0.127, 1.52],
    ['right', gateRight, 0.127, 1.52],
    ['lane', laneWall, 0.31, 1.44],
    ['ivy', ivy, 0.81, 2.56],
    ['boarded-screen', barnScreen, 0.132, 1.786],
    ['post-rail', lowRail, 0.094, 0.834],
    ['meadow', meadow, 0.73, 1.28],
  ],
} satisfies PlacePlan
