import type { Vec2 } from '../../geo'
import { villa, villaAt } from './newSquarePlan'
import { frameAt } from './solidSpans'

// Walking outlines and small solids for models north of the Kite whose drawn walls leave the map.

// The carport of Denmore Lodge: a back, two half sides and six posts, as denmoreCarport.ts draws them.
const port = frameAt([844, -480.9], Math.atan2(-480.9 + 471.8, 845.3 - 844))
const [l, r, far, wall] = [0.15, 5.1, -7.6, 0.13]
const corners: Vec2[] = [[l, far * 0.47], [l, far], [r, far], [r, far * 0.47], [r - wall, far * 0.47], [r - wall, far + wall], [l + wall, far + wall], [l + wall, far * 0.47]] // prettier-ignore

/** Walking outline by building. */
export const kiteRings: [string, Vec2[]][] = [
  ['w158062010', corners.map(([u, v]) => port(u, v))],
  // The upper floors of 49 New Square stand back from the west end of its outline.
  [villa.id, ([[villa.l, 0], [villa.r, 0], [villa.r, -villa.deep], [villa.l, -villa.deep]] as Vec2[]).map(([u, v]) => villaAt(u, v))], // prettier-ignore
]

type Quad = [Vec2, Vec2, Vec2, Vec2]
type Solid = [name: string, quad: Quad, height: number]
const box = (at: (u: number, v: number) => Vec2, u: number, U: number, v: number, V: number): Quad => [at(u, v), at(U, v), at(U, V), at(u, V)]
export const carportPosts: Solid[] = [0.25, 2.625, 5].flatMap((u, i) =>
  [-0.15, far / 2].map((v, j): Solid => ['port-' + i + j, box(port, u - 0.07, u + 0.07, v - 0.07, v + 0.07), 2.4])
)
/** Both sides of the iron porch on No 49. */
export const villaPorch: Solid[] = [-1, 1].map((s) => {
  const u = villa.l + (villa.r - villa.l) / 2 + s * 0.82
  return ['porch-' + (s < 0 ? 'west' : 'east'), box(villaAt, u - 0.04, u + 0.04, 0, 1.05), 2.5]
})
export const maidsEnds: Solid[] = [
  // The side of No 24 stands square to its front, a little outside the map.
  ['side-24', [[802, -414.6], [802.52, -405.5], [803.1, -405.5], [802.4, -414.6]], 9], // prettier-ignore
  // The last yard room of No 50.
  ['yard-50', [[886.95, -408.9], [887.88, -408.72], [887.84, -408.5], [886.91, -408.66]], 3], // prettier-ignore
]
