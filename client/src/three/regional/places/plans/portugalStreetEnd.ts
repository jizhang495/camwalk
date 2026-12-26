import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { boxAt } from '../../laidStreet'

// End of Portugal Street at New Park Street: one lamp column between three black
// posts, which keep cars out. Places across the street are estimates from
// https://www.geograph.org.uk/photo/3928365 (20 March 2014)
const start: Vec2 = [114.1, -672.2]
/** Metres from the middle of New Park Street into Portugal Street, then towards the even numbers. */
const across = (out: number): Vec2 => [start[0] - 0.55 * 3.6 + 0.835 * out, start[1] + 0.835 * 3.6 + 0.55 * out]
/** Local X across the street, +Z towards New Park Street. */
export const yaw = Math.atan2(-0.55, 0.835) + Math.PI
export const column = across(1.1)
export const posts = [-2.2, -0.9, 2.8].map(across)

export default {
  bounds: [109, -672, 117, -665],
  solids: [
    ['column', boxAt(column, yaw, 0.24, 0.24), 4.4],
    ...posts.map((p, i): [string, ReturnType<typeof boxAt>, number] => ['post-' + i, boxAt(p, yaw, 0.2, 0.2), 1.05]),
  ],
} satisfies PlacePlan
