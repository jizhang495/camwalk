import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { plot } from '../../yardPlan'

// Along the detached house at 236, U to the right and V into its
// garden. The mapped cycleway runs between V=-15 and V=-14.
// Keep the planting behind it and take the drives up to the track.
const yaw = Math.atan2(-6.3, -6.8)
const frame = frameAt([1243.6, -1966.8], yaw)
export const frontage = (u: number, v: number) => frame(u, -v)
const f = frontage
export const hedgeLine = [f(-1.821, -11.65), f(1.88, -11.597), f(4.454, -11.61)]
export const hedgeSize = { h: 2.631, d: 1.285 }
export const fir = f(2.259, -10.14)
export const lamp = f(4.62, -10.656)
export const car = {
  centre: f(3.684, -3.745),
  yaw: yaw - 0.521,
  scale: 0.896,
  height: 0.947,
  paint: 4,
}

// Garden edges beyond the copper beech. Estimate their length to
// follow the property divisions, stopping before the low porches.
export const divisions = [
  [f(-30.69, -12.693), f(-30.64, -1.411)],
  [f(-19.728, -12.555), f(-19.685, -0.176)],
  [f(-9.81, -12.329), f(-9.81, -0.127)],
  [f(-1.194, -11.876), f(-1.067, -0.142)],
]
const walls: NonNullable<PlacePlan['walls']> = [['beech', hedgeLine, hedgeSize.d, hedgeSize.h]]
divisions.forEach((line, i) => walls.push(['divider-' + i, line, 0.656, 0.836]))

export default {
  bounds: [1227, -2003, 1273, -1959],
  // EA TL4560 places the taller crown just inside the garden at 234.
  trees: [[...f(11.58, -4.235), 13.849, 7.729]],
  walls,
  solids: [
    ['hatchback', plot(car.centre, car.yaw, 1.8, 4.4 * car.scale), 1.412],
    ['conifer', plot(fir, yaw, 1.218, 1.182), 5.885],
    ['lantern', plot(lamp, yaw, 0.14, 0.14), 4.217],
  ],
} satisfies PlacePlan
