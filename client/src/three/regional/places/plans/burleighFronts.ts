import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { wayFrame } from '../../sturtonEdges'

// Glass of the display windows in Burleigh Street which stand 0.3 m before the mapped walls: Primark
// (blocks/w104591113.ts) and Gibson House (blocks/w972913152.ts). Walkers stay in front of it. The doors stay open.
type Quad = [Vec2, Vec2, Vec2, Vec2]
/** Strip before a front from A to B, between two distances from its middle. */
function strip(a: Vec2, b: Vec2, l: number, r: number): Quad {
  const on = wayFrame([a, b]),
    mid = Math.hypot(b[0] - a[0], b[1] - a[1]) / 2
  // The street lies on the right on the way from A to B.
  return [on(mid + l, -0.05).at, on(mid + r, -0.05).at, on(mid + r, 0.31).at, on(mid + l, 0.31).at]
}
const store: [Vec2, Vec2] = [[1027.5, -233.2], [973, -285.9]],
  house: [Vec2, Vec2] = [[1044.6, -217.1], [1027.5, -233.2]]
/** Each of the four shops of Gibson House has its door at one end, beside a window. */
const lobby = 2.36,
  unit = (Math.hypot(house[1][0] - house[0][0], house[1][1] - house[0][1]) - lobby) / 4,
  door = 1.228
const shops = [-1.5, -0.5, 0.5, 1.5].map((n, i): Vec2 => {
  const middle = n * unit + (Math.sign(n) * lobby) / 2,
    reach = unit / 2 - 0.209,
    edge = unit / 2 - door - 0.243
  return i % 2 ? [middle - reach, middle + edge] : [middle - edge, middle + reach]
})

export default {
  solids: [
    // Between the entrance under the tower and both ends
    ['store-east', strip(...store, -37.4, -8.9), 3.4],
    ['store-west', strip(...store, -1.8, 37.4), 3.4],
    ...shops.map(([l, r], i): [string, Quad, number] => ['shop-' + i, strip(...house, l, r), 2.8]),
  ],
} satisfies PlacePlan
