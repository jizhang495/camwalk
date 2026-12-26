import type { Vec2 } from '../../../geo'
import { blockPlans } from '../homeBlockPlan'
import { toWorld } from '../homePlan'
import type { Place } from '../placePainters'
import { courtPoint } from '../selwynPlan'

// The mapped rectangle follows the jambs. Drawing a ribbon around its
// perimeter takes the path under the walls and across both approaches.
// The T in w138996721 already paves the full width of the opening at
// 12 mm above terrain. Only the two threshold joins remain.
type Point = [number, number, number]
const point = ([x, z]: Vec2, h: number): Point => [x, h, z]

export default {
  ribbon(k, _way, index) {
    if (index !== 0) return
    const gate = blockPlans.get('w112682573')!
    const passage = gate.under.find((item) => item.through)!
    const [nw, sw, se, ne] = passage.ring.map((p) => point(toWorld(gate.frame, p), 0.012))

    // Splay from the 1.64 m walk w138996722. Each pair of points is
    // on a long edge of its last segment, cut at the passage floor.
    // The splay starts an estimated 95 cm back from the west face.
    const flags = 'flags:#cfc8ba'
    k.tri([-818.19335, -0.021, 331.71862], [-817.30568, -0.021, 331.7778], nw, flags)
    k.tri([-817.42253, -0.021, 333.41365], [-818.30244, -0.021, 333.35499], sw, flags)

    // About 4 cm to the existing York stone at the head of w112685871.
    // Use the west edge of the fourth walk in selwynCourt.ts.
    const north = point(courtPoint(-32.3, 5.55), 0.008)
    const south = point(courtPoint(-32.3, 9.5), 0.008)
    const york = 'york:#e6d3b3'
    k.tri(ne, se, south, york)
    k.tri(ne, south, north, york)
  },
} satisfies Place
