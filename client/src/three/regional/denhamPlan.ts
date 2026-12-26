import type { Vec2 } from '../../geo'
import { frameOf } from './coleridgeVillasPlan'
import { solidLine, solidPost, type Solid } from './solidSpans'

// Denham Place and Redmond Court on Coleridge Road. U runs along the east front from its south
// end and v into the plot, in metres. This file holds no drawing code, because the route planner
// loads it.

export const denham = {
  id: 'w132705710',
  edge: 0,
  long: 27.3,
  deep: 13.7,
  /** Beech hedge behind a low railing on the back of the pavement, at its line, depth and height. */
  hedge: { u: [-0.6, 27.6] as Vec2, v: -2.22, deep: 0.72, high: 1.65 },
  /** Shared doors in the north and the west wall, as distances from their left ends. */
  north: 6.85,
  west: 13.65,
}
export const redmond = { id: 'w132705711', edge: 0, long: 22.6, deep: 8.55, doors: [5.65, 16.95] }
/** Posts of the canopies: beside the middle of the door and out from the wall. */
export const post = { side: 1.14, out: 1 }

const one = frameOf(denham),
  two = frameOf(redmond)
const pair = (name: string, at: (t: number) => Vec2) =>
  [-post.side, post.side].map((t, i) => solidPost(`${name}-${i}`, at(t), 0.1, 2.4))
export const denhamSolids: Solid[] = [
  ...(one
    ? [
        ...solidLine(
          'denham-hedge',
          denham.hedge.u.map((u) => one(u, denham.hedge.v)),
          denham.hedge.deep - 0.1,
          denham.hedge.high
        ),
        ...pair('denham-north', (t) => one(denham.long + post.out, denham.north + t)),
        ...pair('denham-west', (t) => one(denham.long - denham.west + t, denham.deep + post.out)),
      ]
    : []),
  ...(two ? redmond.doors.flatMap((u, i) => pair('redmond-' + i, (t) => two(u + t, -post.out))) : []),
]
