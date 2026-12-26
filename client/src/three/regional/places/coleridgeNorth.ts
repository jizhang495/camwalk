import { broadTree } from '../castleEndTrees'
import { across, signal, zigzag } from '../coleridgeRoadParts'
import * as plan from '../coleridgeRoadPlan'
import type { Place } from '../placePainters'
import { edge, noWaiting, stripe } from '../yardParts'
import { offset } from '../yardPlan'

// The signal crossing on the cycle route near Greville Road, the magnolia with its neighbours, and
// the shrubs before 66 and 68. See coleridgeRoadPlan.ts for the photographs and for estimates.
const { greville } = plan

export default {
  *paint(k) {
    for (const { at, faces, go } of plan.crossingSignals) signal(k, at, faces, go)
    yield
    for (const [span, r] of plan.zigzags) zigzag(k, greville, span, r)
    for (const s of plan.studs)
      stripe(k, [offset(greville, s, 0), offset(greville, s, 1)], [-2.8, 2.8], 0, {
        wide: 0.1,
        dash: 0.1,
        gap: 0.4,
      })
    for (const s of plan.stops) across(k, greville, s, s < 168 ? [-2.8, -0.05] : [0.05, 2.8], 0.2)
    for (const [line, span, side] of plan.kerbLines)
      if (line === greville) noWaiting(k, line, span, side * 2.95)
    yield
    broadTree(k, plan.magnolia)
    yield
    for (const bush of plan.northBushes) {
      edge(k, bush)
      yield
    }
  },
} satisfies Place
