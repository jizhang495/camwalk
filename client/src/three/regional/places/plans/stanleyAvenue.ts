import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { guards, post, type Yard } from '../../yardPlan'

// Corner of Stanley Avenue. The long exposed gable and balconies
// identify the turn from w8066461 to w206266813 in the Cheffins image.
export const yaw = Math.atan2(-15.1, 11.7)
export const corner = frameAt([273.4, -3382], yaw)
export const positions = [1.925, 17.172]
export const returnBay = 18.872
export const gardens: Yard = {
  edges: [
    {
      kind: 'leaves',
      line: [corner(0.116, 1.592), corner(18.976, 1.592)],
      height: 0.679,
      depth: 0.818,
      tint: '#83913f',
    },
    {
      kind: 'leaves',
      line: [corner(20.577, 0.51), corner(20.577, -6.146)],
      height: 0.742,
      depth: 0.946,
      tint: '#727f47',
    },
    {
      kind: 'leaves',
      line: [corner(20.577, -9.931), corner(20.577, -20.894)],
      height: 0.619,
      depth: 0.807,
      tint: '#718447',
    },
    {
      kind: 'leaves',
      line: [corner(20.432, -24.984), corner(20.432, -27.641)],
      height: 0.875,
      depth: 0.794,
      tint: '#747f42',
    },
  ],
}
const { walls } = guards(gardens)
const props = [...positions.map((u) => corner(u, 1.064)), corner(20.164, -returnBay)]
export default {
  homes: ['w869928303', 'w869928302'],
  bounds: [270, -3385, 310, -3364],
  walls,
  solids: props.map((p, i): NonNullable<PlacePlan['solids']>[number] => ['prop-' + i, post(p, 0.086), 5.54]),
  // The first returns pick up only a few short branches. Place the
  // two and four street trees from the photograph inside the kerbs.
  trees: [
    [275.7, -3373.16, 5.67, 3.51],
    [280.18, -3367.31, 5.29, 3.26],
    [290.67, -3366.42, 6.78, 3.84],
    [296.92, -3371.38, 6.05, 3.66],
    [303.1, -3376.29, 5.93, 3.71],
    [308.36, -3380.72, 5.47, 3.32],
  ],
} satisfies PlacePlan
