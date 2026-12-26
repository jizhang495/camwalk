import type { Vec2 } from '../../geo'
import { frameOf, solidBox, type Solid } from './solidSpans'

// Parts of Paradise Street, Grafton Street and James Street that stand outside
// the mapped outlines, and the ways that lead under their upper floors. Plans
// hold no drawing code, because the route planner loads them first. The
// painters use the same figures.

/** The six columns of Guthrie Court: their middles along the front, their width, and how far they stand out. */
export const columns = { at: [0.46, 2.92, 5.2, 13.91, 16.19, 18.65], w: 0.9, out: 0.32 }
const guthrie: [Vec2, Vec2] = [[1006.6, -176.2], [989.2, -184.1]]

export const paradiseSolids: Solid[] = columns.at.map((x, i) =>
  solidBox(`w171152273-column-${i}`, frameOf(...guthrie), x - 19.11 / 2, columns.out / 2 - 0.1, columns.w, columns.out + 0.2, 7)
)
