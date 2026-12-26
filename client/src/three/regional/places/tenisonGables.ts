import type { Vec2 } from '../../../geo'
import type { Kit } from '../../kit'
import { roundHead, villaGables } from '../glissonGables'
import { bayFacets } from '../homeFronts'
import type { HomePlan } from '../homePlan'
import type { Place } from '../placePainters'

// 124 Tenison Road and 44 Lyndewode Road. October and July 2024 Street
// View looking west from Tenison and south from Lyndewode show convex
// shoulders, a step each side of a semicircle and matching square stone
// bays. Radii, stone colours and roofs behind are estimates.
const crown = (half: number, spring: number, high: number, r: number): Vec2[] => [
  [half, spring],
  ...Array.from({ length: 6 }, (_, i): Vec2 => {
    const a = (i * Math.PI) / 10
    const x = r + 0.2
    return [x + (half - 0.16 - x) * Math.cos(a), spring + (high - r - 0.2 - spring) * Math.sin(a)]
  }),
  [r + 0.2, high - r],
  ...roundHead(r, high),
]
const coping = 'stone:#d7c5a1'

// A broad middle light with a white glazing bar between two narrow lights.
// Use the glass, meeting rails and end piers of the existing square bays.
function bay(k: Kit, p: HomePlan) {
  const b = p.bay!,
    [, left, right] = bayFacets(b),
    quarter = (right[0] - left[0] - b.pier!) / 4,
    white = p.options.frame!
  p.options.heads!.forEach((top, i) => {
    const h = p.options.tall![i] + (i ? 0.02 : 0.05),
      y = top - h / 2
    k.box(0, y, b.out - 0.036, 0.05, h, 0.08, white)
    for (const x of [-quarter, quarter]) {
      k.box(x, y, b.out - 0.036, 0.14, h, 0.09, b.paint!)
      for (const side of [-1, 1]) k.box(x + side * 0.09, y, b.out - 0.041, 0.04, h, 0.065, white)
    }
  })
}

export default {
  *paint(k) {
    const front = { profile: crown(1.7, 7.82, 9.6, 0.73), coping, light: [0.7, 7.9, 0.9] as const, bay }
    yield* villaGables(k, ['w134700793'], front)
    yield* villaGables(k, ['w251670724'], front, { profile: crown(1, 7.72, 8.9, 0.43), coping })
  },
} satisfies Place
