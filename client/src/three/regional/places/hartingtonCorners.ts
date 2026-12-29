import type { Feature } from '../../../geo'
import { foldedPane } from '../../blocks/collegeGlazing'
import { foundationLevel } from '../../foundations'
import type { Kit } from '../../kit'
import { panel } from '../../wallPanel'
import { onFacet } from '../homeFronts'
import { bayRing, homePlans, type HomePlan } from '../homePlan'
import { placeDormer } from '../homeVillaPlan'
import type { Place } from '../placePainters'
import { bayHeads, openings, paintHome, threshold } from '../suburbanHome'

// John Sutton, looking across Rock Road on 26 May 2024.
// https://www.geograph.org.uk/photo/7782442
// The pale curtains show behind both rails, with a little clear glass
// between the two leaves. The side lights follow the same canted plan.
function curtains(k: Kit, x: number, w: number, low: number, top: number, deep: number) {
  const mid = (low + top) / 2
  const span = (w - 0.11) * 0.46
  for (const edge of [x - w / 2 + 0.055, x + w / 2 - 0.055 - span]) {
    const tint = 'glass:#c8cbcb'
    foldedPane(k, edge, (low + 0.075 + mid) / 2, -deep - 0.002, span, mid - low - 0.075, tint)
    foldedPane(k, edge, (mid + top - 0.03) / 2, -deep + 0.028, span, top - mid - 0.08, tint)
  }
}

function redFront(k: Kit, plan: HomePlan) {
  const street = k.scope === 'district'
  const front = plan.main.edges.find((e) => e.face === 'front')!
  for (const o of openings(plan, plan.main, front, street))
    if (o.kind === 'window' && o.low > 3) curtains(k, front.p[0] + o.x, o.w, o.low, o.top, o.deep)
  const bay = plan.bay!
  const { upper } = bayHeads(plan, bay)
  const sill = upper - plan.options.tall![1]
  const ring = bayRing(bay, bay.centre)
  for (let i = 1; i < ring.length; i++)
    onFacet(k, ring[i - 1], ring[i], (w) => {
      curtains(k, w / 2, w - bay.pier!, sill, upper, 0.07)
      k.box(w / 2, sill - 0.086, 0.019, w, 0.034, 0.087, '#b5a680')
    })
  // Three long lights above the letter plate, under the half-round fan.
  const y = threshold(plan, street) + 1.425
  const z = -plan.options.porchSize![1] + 0.035
  panel(k, plan.door, y, z, 0.184, 0.89, 'glass:#4b5a66')
  for (const s of [-1, 1]) k.box(plan.door + s * 0.114, y, z, 0.048, 0.89, 0.032, plan.options.paint!)
}

function dormerRail(k: Kit, plan: HomePlan) {
  const dormer = plan.options.dormers?.[0]
  if (!dormer || Array.isArray(dormer)) return
  const light = placeDormer(plan, dormer)
  if (!light) return
  const { u0, u1, base, low, front } = light
  // Complete the four lights without covering the casement stiles.
  const pane = (u1 - u0 - 0.16 - 0.11 - 0.062) / 2
  for (const s of [-1, 1]) {
    const x = (u0 + u1 + s * (pane + 0.062)) / 2
    k.box(x, (base + low + 0.04) / 2, -front - 0.009, pane, 0.047, 0.067, '#eeece4')
  }
}

function corners(k: Kit, site: Feature) {
  for (const plan of homePlans.get(site.id)!) {
    paintHome(k, plan)
    if (plan.id !== 'w172167344-8' && plan.id !== 'w176979193') continue
    const { frame, datum } = plan
    k.at(frame.x, datum - foundationLevel(site), frame.z, Math.atan2(-frame.dz, frame.dx), () => {
      if (plan.id === 'w172167344-8') redFront(k, plan)
      else dormerRail(k, plan)
    })
  }
}

export default {
  homes: { w172167344: corners, w176979193: corners },
} satisfies Place
