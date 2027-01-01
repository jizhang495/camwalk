import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'

// Figure 3 places two disused barns either side of a low pigsty.
// The two outlets behind the shelters in the photograph on sheet 30
// line up best when looking along the south-east row towards the drive.
// Row attribution and the short partition lengths are estimates.
// https://eddington-cambridge.co.uk/wp-content/uploads/NWC.08_ENVIRONMENTAL-STATEMENT_VOLUME-3_SEPTEMBER-2025_part_3.pdf#page=116
const north = frameAt([-2777.7, -2751.4], Math.atan2(11.2, 9.3))
const south = frameAt([-2772.7, -2748.2], Math.atan2(10.2, 8.3))
export const divisions: Vec2[][] = []
for (const x of [0.09, 3.64, 7.27, 10.91, 14.47]) divisions.push([north(x, 0), north(x, 1.86)])
divisions.push([north(0.09, 1.86), north(14.47, 1.86)])
for (const x of [2.48, 5.77, 9.05, 13.07]) divisions.push([south(x, 0), south(x, 2.08)])
divisions.push([south(2.48, 2.08), south(13.07, 2.08)])
divisions.push([south(1.75, 0.612), south(1.75, 2.065)])
// Sheet 28 shows a low return at the far end of the other row,
// reaching across the gap to the scrub in front of Barn 1.
divisions.push([north(14.55, -2.98), [-2772.74, -2766.23]])

const walls: NonNullable<PlacePlan['walls']> = divisions.map((line, i) => ['pen-' + i, line, 0.12, 1.145])
export default {
  homes: ['w155194948', 'w155194949', 'w155194958', 'w155194963', 'w1117582357'],
  bounds: [-2779, -2773, -2761, -2747],
  // The photographed small tree at the left jamb of Barn 1.
  trees: [[-2771.25, -2767.32, 4.47, 3.11]],
  walls,
} satisfies PlacePlan
