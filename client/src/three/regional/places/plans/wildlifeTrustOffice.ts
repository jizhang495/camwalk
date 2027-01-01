import type { OpenFloor } from '../../homePlan'
import type { PlacePlan } from '../../places'
import { plot, post } from '../../yardPlan'
import { axis } from './ansteyFarm'

// The EA roof ridge runs nearly two degrees closer to north–south
// than the map, about three metres west of its centre.
export const barn = axis([-813.372, 3429.068], 1.340963)
const p = barn.at
export const end = 24.108,
  front = 4.693,
  south = -0.398,
  porch = 5.947
export const supports = [p(-0.218, 6.131), p(5.721, 6.131)]
export const fence = [p(end, front), p(end, 10.047)]

export const wildlifeTrustOfficeGround = new Map<string, OpenFloor>([
  [
    'w459594298',
    {
      solid: [plot(p((end + south) / 2, 0), barn.yaw, end - south, front * 2)],
      ceilings: [plot(p((south + porch) / 2, 5.562), barn.yaw, porch - south, 1.732)],
      walks: [],
    },
  ],
])

export default {
  bounds: [-814, 3393, -796, 3434],
  walls: [['screen', fence, 0.117, 1.907]],
  solids: supports.map((at, i): [string, ReturnType<typeof post>, number] => [
    'porch-' + i,
    post(at, 0.101),
    2.721,
  ]),
} satisfies PlacePlan
