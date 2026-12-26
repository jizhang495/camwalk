import { broadTree } from '../castleEndTrees'
import { across } from '../coleridgeRoadParts'
import * as plan from '../coleridgeSouthPlan'
import { parked } from '../parkerFurniture'
import type { Place } from '../placePainters'
import { edge, stand } from '../yardParts'

// The mouth of Fanshawe Road and the gardens to the south. See coleridgeSouthPlan.ts for the
// photographs and for what is an estimate.
const font = { font: 'Arial,sans-serif', weight: 700, height: 0.6, border: false }

export default {
  *paint(k) {
    stand(k, plan.plate.at, plan.plate.yaw, () => {
      for (const s of [-1, 1]) k.box(s * 0.46, 0.35, -0.03, 0.07, 0.75, 0.05, '#3f4243')
      k.box(0, 0.6, 0.005, 1.25, 0.24, 0.02, '#efeee9')
      k.sign(0, 0.6, 0.018, 1.2, 0.2, 'FANSHAWE ROAD', '#efeee9', '#1f2021', 0, font)
    })
    for (const [at, high, tint] of plan.cabinets)
      stand(k, at, plan.cabinetYaw, () => {
        k.box(0, high / 2 - 0.05, 0, 0.72, high + 0.1, 0.32, tint)
        k.box(0, high, 0, 0.76, 0.05, 0.36, tint)
        k.box(0, high / 2, 0.162, 0.012, high - 0.16, 0.008, '#4c5250')
      })
    yield
    for (const [line, s, [from, to]] of plan.giveWay)
      for (const row of [0, 0.36])
        for (let r = from; r + 0.5 <= to; r += 0.9)
          across(k, line, line === plan.close ? s + row : s - row, [r, Math.min(to, r + 0.6)], 0.16)
    yield
    for (const item of plan.shrubs) edge(k, item)
    yield
    broadTree(k, plan.purple)
    yield
    parked(k, plan.cars)
  },
} satisfies Place
