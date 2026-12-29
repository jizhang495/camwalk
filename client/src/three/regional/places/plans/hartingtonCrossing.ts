import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { post } from '../../yardPlan'

// John Sutton, 26 May 2024. https://www.geograph.org.uk/photo/7782442
// Local x runs east towards the junction along w3993178. Positive z is
// south. The westward walks occupy 2.95 to 4.43 m either side of the axis.
export const yaw = Math.atan2(33.4, 183)
export const corner = frameAt([1656.9, 1886.9], yaw)
export const southLamp = corner(-11.36, 4.86)
export const northLamp = corner(-30.15, -4.71)
export const southPost = corner(-3.2, 6.92)
export const cyclePost = corner(-5.96, -4.57)
export const namePlate = corner(-5.21, -4.98)

// Leave the two tiled walks centred near z = 6.0 and -11.0 m. The bay
// windows are on the house side of the planting. Keep the rear tracks
// w23726004 and w1464094712 clear around x = -46 m.
export const southReturn = [corner(-11.69, 5.11), corner(-4.72, 5.11)]
export const southWall = [corner(-4.72, 6.93), corner(-4.72, 11.1)]
export const northWall = [corner(-12.12, -5.35), corner(-4.73, -5.35), corner(-4.73, -9.93)]
export const northBack = [corner(-25.85, -5.45), corner(-19.25, -5.6)]
export const gardenWallLine = [corner(-43.29, -5.06), corner(-25.85, -5.45)]
export const boards = [corner(-26.62, 5.36), corner(-33.38, 5.55), corner(-39.98, 6.26)]

type Planting = [name: string, line: Vec2[], depth: number, height: number]
// Rough heights from EA 1 m first returns. The north corner reaches
// 3.5–4.1 m above ground, with the south hedge nearer 2.5–3 m.
export const planting: Planting[] = [
  ['north', [corner(-10.86, -6.18), corner(-5.67, -6.18), corner(-5.67, -9.43)], 1.51, 3.89],
  ['south', [corner(-5.51, 7.34), corner(-5.7, 10.6), corner(-8.18, 10.58)], 1.33, 2.68],
  ['north-back', [corner(-42.72, -6.16), corner(-37.02, -6.2)], 1.46, 2.32],
  ['south-back', [corner(-41.38, 7.43), corner(-35.04, 7.17), corner(-28, 6.64)], 1.84, 2.6],
]

export default {
  bounds: [1612, 1876, 1657, 1904],
  ways: ['w3993179', 'w23911368', 'w58073482'],
  walls: [
    ['south-return', southReturn, 0.22, 1.02],
    ['south-front', southWall, 0.22, 0.69],
    ['north-front', northWall, 0.23, 0.6],
    ['north-return', northBack, 0.24, 2.22],
    ['garden-wall', gardenWallLine, 0.23, 1.04],
    ['boards', boards, 0.1, 1.73],
    ['street-plate', [corner(-5.88, -4.96), corner(-4.54, -4.96)], 0.09, 1.13],
    ...planting,
  ],
  solids: [
    ['south-lamp', post(southLamp, 0.17), 5.75],
    ['north-lamp', post(northLamp, 0.17), 5.7],
    ['south-post', post(southPost, 0.126), 3.76],
    ['cycle-post', post(cyclePost, 0.125), 3.45],
  ],
} satisfies PlacePlan
