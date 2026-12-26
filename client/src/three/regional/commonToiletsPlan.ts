import type { Vec2 } from '../../geo'
import { frameAt, solidPost, type Solid } from './solidSpans'

// Oval pavilion with public toilets on Midsummer Common: a drum with posts all
// round it under a wider dome. Metres from the middle, east then south.
export const toilets = {
  id: 'w224655792',
  middle: [680.8, -538.2] as Vec2,
  /** Half the width and half the length of the dome at its foot. */
  half: [3.85, 6.15] as Vec2,
  foot: 2.72,
  high: 3.6,
  /** The walls stand back this far below the rim. */
  back: 0.92,
  facets: 14,
  posts: 14,
}
export const toiletsAt = frameAt(toilets.middle, 0)
const oval = (n: number, inset: number, turn = 0): Vec2[] =>
  Array.from({ length: n }, (_, i) => {
    const t = ((i + turn) * 2 * Math.PI) / n
    return [(toilets.half[0] - inset) * Math.sin(t), (toilets.half[1] - inset) * Math.cos(t)]
  })
/** Corners of the drum, from the south towards the east. */
export const drum = oval(toilets.facets, toilets.back, 0.5)
export const posts = oval(toilets.posts, 0.2)
/** Walkers may step under the rim as far as the drum. */
export const drumRing: Vec2[] = drum.map(([u, v]) => toiletsAt(u, v)).reverse()
export const toiletSolids: Solid[] = posts.map(([u, v], i) =>
  solidPost('common-toilets-' + i, toiletsAt(u, v), 0.18, toilets.foot)
)
