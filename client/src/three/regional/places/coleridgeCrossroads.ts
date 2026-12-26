import { across, redSurface, scallopedWall, signal } from '../coleridgeRoadParts'
import * as plan from '../coleridgeRoadPlan'
import type { Place } from '../placePainters'
import { edge, noWaiting, stand, stripe } from '../yardParts'

// Signals, waiting boxes and planting where Coleridge Road crosses Davy Road and Radegund Road.
// See coleridgeRoadPlan.ts for the photographs and for what is an estimate.
const { rec, north } = plan
const plate = { font: 'Arial,sans-serif', weight: 700, height: 0.6, border: false }

export default {
  *paint(k) {
    for (const { at, faces, go } of plan.crossSignals) signal(k, at, faces, go)
    stand(k, plan.fingerpost.at, plan.fingerpost.yaw, () => {
      k.cyl(0, 1.45, 0, 0.04, 0.045, 3, 'metal:#24272a', 10)
      k.box(0, 2.72, 0.05, 0.92, 0.5, 0.03, '#e9e8e2')
      k.box(0, 2.72, 0.068, 0.87, 0.45, 0.006, '#1b1d1e')
      const line = { font: 'Arial,sans-serif', height: 0.72, border: false } as const
      for (const [i, text] of ['Leisure Park  Station', 'City Centre', 'Perne Rd'].entries())
        k.sign(0, 2.86 - i * 0.14, 0.074, 0.8, 0.12, text, '#1b1d1e', '#f1f0ea', 0, line)
    })
    yield
    edge(k, plan.cornerFence)
    edge(k, plan.cornerShrub)
    for (const line of plan.scallops) scallopedWall(k, line, plan.scallopHigh)
    stand(k, plan.radegundPlate.at, plan.radegundPlate.yaw, () => {
      for (const s of [-1, 1]) k.box(s * 0.46, 0.35, -0.03, 0.07, 0.75, 0.05, '#3f4243')
      k.box(0, 0.6, 0.005, 1.25, 0.24, 0.02, '#efeee9')
      k.sign(0, 0.6, 0.018, 1.2, 0.2, 'RADEGUND ROAD', '#efeee9', '#1f2021', 0, plate)
    })
    yield
    for (const [line, span, side] of plan.kerbLines) if (line === north) noWaiting(k, line, span, side * 2.95)
    // Traffic keeps left, so the northbound half is west of the axis.
    redSurface(k, rec, [204, 243.4], [-2.45, -1.45])
    redSurface(k, rec, [243.6, 247.4], [-2.45, -0.1])
    redSurface(k, north, [19, 47], [1.45, 2.45])
    redSurface(k, north, [14.8, 18.6], [0.1, 2.45])
    yield
    stripe(k, rec, [206, 243], -1.4, { dash: 4, gap: 2, y: 0.001 })
    stripe(k, north, [19, 46], 1.4, { dash: 4, gap: 2, y: 0.001 })
    for (const s of [243.5, 247.6]) across(k, rec, s, [-2.5, -0.05], 0.2)
    for (const s of [14.6, 18.7]) across(k, north, s, [0.05, 2.5], 0.2)
    across(k, plan.davy, 82.4, [-2.8, -0.05], 0.2)
    across(k, plan.radegund, 14.4, [0.05, 2.8], 0.2)
  },
} satisfies Place
