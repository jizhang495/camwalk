import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { plot } from '../../yardPlan'

// Bidwells, listing 341190, image 7. The three stone posts have square
// heads and a thin white band. The second stands in line with the first.
// Shift the eastern one about a metre east to clear w501347200 and follow
// the mapped south edge of the square round the bend.
export const posts: Vec2[] = [
  [-2097.69, -1572.28],
  [-2095.41, -1572.22],
  [-2092.34, -1572.62],
]
export const pitch = Math.atan2(2.7, 53.8)
const solids: NonNullable<PlacePlan['solids']> = posts.map((p, i) => [
  'bollard-' + i,
  plot(p, pitch, 0.16, 0.16),
  0.955,
])

// The hardstanding on Wileman Way and the east-facing stores on the square.
export default { bounds: [-2143, -1608, -2090, -1566], solids } satisfies PlacePlan
