import type { Feature, Vec2 } from '../../../../geo'
import type { OpenFloor } from '../../homePlan'
import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { plot, type Quad } from '../../yardPlan'

// Project the edge of the porters' lobby from the west end of edge 3.
// Both doors need cards. Only the weather shelter is open.
// https://www.accessable.co.uk/girton-college/access-guides/porters-lodge
export const lodge = { left: 10.36, right: 26.47, inset: 1.39 }

export function swirlesGround({ points }: Feature): OpenFloor {
  const [x, z] = points[3],
    [u, v] = points[4]
  const pt = frameAt(points[3], Math.atan2(z - v, u - x))
  const { left, right, inset } = lodge
  const entry = [pt(left, 0), pt(left, -inset), pt(right, -inset), pt(right, 0)]
  return {
    solid: [[...points.slice(0, 4), ...entry, ...points.slice(4)]],
    walks: [],
    ceilings: [entry],
  }
}

// w501347271 inside the card-controlled garden. A narrow margin on
// the west keeps the border off the existing paths and steps.
export const lawn: Quad = [
  [-2200.73, -1698.63],
  [-2176.87, -1699.5],
  [-2189.45, -1725.98],
  [-2202.04, -1725.4],
]

// Three backless seats sit end-on to the raised border in the RHP
// courtyard view. Centre them between the existing row of trees.
export const seats: Vec2[] = [
  [-2193.55, -1696.53],
  [-2190.9, -1696.63],
  [-2188.45, -1696.72],
]
export const seatYaw = Math.PI / 2 + Math.atan2(0.87, 23.86)
const solids: NonNullable<PlacePlan['solids']> = [['lawn', lawn, 0.388]]
seats.forEach((p, i) => solids.push(['seat-' + i, plot(p, seatYaw, 2.38, 0.52), 0.466]))

export default {
  homes: ['w501347168', 'w501347169', 'w501347170', 'w501347171'],
  bounds: [-2260, -1743, -2145, -1633],
  solids,
} satisfies PlacePlan
