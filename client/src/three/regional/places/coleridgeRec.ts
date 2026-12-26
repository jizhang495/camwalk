import { broadTree } from '../castleEndTrees'
import { noticeBoard, parkBin, parkGate, shelter, tiledDormer } from '../coleridgeRoadParts'
import * as plan from '../coleridgeRoadPlan'
import { pave } from '../placeParts'
import type { Place } from '../placePainters'
import { railings } from '../trumpingtonFronts'
import { edge, noWaiting } from '../yardParts'

// The edge of the recreation ground on Coleridge Road. See coleridgeRoadPlan.ts for the
// photographs and for what is an estimate.
const tarmac = 'asphalt:#b0a49b'

export default {
  *paint(k) {
    for (const ring of plan.verge) pave(k, ring, -0.036, 'grass:#78a556')
    pave(k, plan.apron, -0.017, tarmac)
    pave(k, plan.shelterPad, -0.026, tarmac)
    yield
    for (const line of plan.railings) {
      railings(k, line, { high: plan.railingHigh, foot: 0.06, gap: 0.145 })
      yield
    }
    parkGate(k, plan.gateEnds, plan.intoPark)
    for (const { at, yaw } of plan.boards) noticeBoard(k, at, yaw)
    shelter(k, plan.shelter.at, plan.shelter.yaw)
    parkBin(k, plan.bin.at, plan.bin.yaw)
    yield
    for (const item of plan.thickets) edge(k, item)
    yield
    for (const tree of plan.plums) {
      broadTree(k, tree)
      yield
    }
    tiledDormer(k, plan.dormer)
    for (const [line, span, side] of plan.kerbLines)
      if (line === plan.rec) noWaiting(k, line, span, side * 2.95)
  },
} satisfies Place
