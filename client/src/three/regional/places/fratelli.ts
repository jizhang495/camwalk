import { counter, lining } from '../../blocks/displayJoinery'
import { coat } from '../homeFinish'
import { paintWall } from '../homeFronts'
import { bayRing, homePlans } from '../homePlan'
import { terraceEaves, terraceOpening, terraceTrifles } from '../homeTerrace'
import { hairCare, planter, stylingChair } from '../millTenisonDisplays'
import { sheet } from '../placeParts'
import type { Place } from '../placePainters'
import { bayHeads, paintHome, threshold, type HomeWallPainter } from '../suburbanHome'

// 215 Mill Road. The salon occupies the house with the grey-trimmed canted
// bay. The positions of the two mirrors and the basin inside are estimates.
// https://capturingcambridge.org/mill-road-area/mill-road/215-mill-road/
const frontage: HomeWallPainter = (k, plan, edge, wall) => {
  const { bay, options } = plan
  if (edge.face !== 'front' || !bay) return false
  const centre = bay.centre - edge.p[0]
  const head = bayHeads(plan, bay).lower
  const sill = head - (options.tall?.[0] ?? 1.65) - 0.02
  const step = threshold(plan, k.scope === 'district')
  paintWall(k, {
    ...wall,
    holes: [
      ...wall.holes,
      { kind: 'passage', x: centre, w: bay.wide - 0.09, low: sill, top: head, deep: 0, lights: 0 },
    ],
  })
  for (const o of wall.holes) terraceOpening(k, plan, o, wall.paint, true, o.kind === 'round')
  terraceTrifles(k, plan, edge.p[0], wall.holes, step - 0.07)
  if (options.dentil) terraceEaves(k, plan, wall.w, plan.eaves, coat(options.dentil), wall.phase ?? 0)

  const mid = wall.w / 2
  k.at(mid, step, 0, 0, () => lining(k, wall.w - 0.08, 2.75, 4.65, '#dfd6c5', '#ab8770'))
  // Close the top and bottom of the projection back to the cut in the wall.
  const corners = bayRing(bay, centre)
  sheet(
    k,
    corners.map(([x, z]) => [x, sill, z]),
    '#afa491'
  )
  sheet(
    k,
    corners.reverse().map(([x, z]) => [x, head, z]),
    '#e9ddcf'
  )
  planter(k, centre - 0.44, sill, 0.27, 0.106, 1, 0.4)
  for (const [i, x] of [centre - 0.35, centre + 1.07].entries())
    k.at(x, step, -4.6, 0, () => stylingChair(k, false, i ? -0.58 : 0.31))
  k.at(centre + 1.25, step, -1.37, 0, () => counter(k, 1.12, '#5c6766', '#e9ddc7'))
  k.at(centre, step, -0.32, 0, () => hairCare(k, false))
  // White backwash bowl with a chrome tap and a dark neck rest.
  const x = wall.w - 0.68
  k.box(x, step + 0.41, -4.16, 0.57, 0.82, 0.56, '#333539')
  k.cyl(x, step + 0.9, -4.16, 0.347, 0.25, 0.17, '#eeeade', 12)
  k.cyl(x, step + 0.988, -4.16, 0.282, 0.282, 0.009, '#a6acac', 12)
  k.box(x, step + 0.996, -3.862, 0.19, 0.06, 0.09, '#333539')
  k.box(x, step + 1.058, -4.422, 0.054, 0.171, 0.052, 'metal:#c7cdce')
  k.box(x, step + 1.125, -4.36, 0.054, 0.041, 0.123, 'metal:#c7cdce')
  return true
}

export default {
  homes: {
    w757286119(k, site) {
      for (const plan of homePlans.get(site.id)!) {
        const bay = plan.bay && { ...plan.bay, clearLower: true }
        paintHome(k, { ...plan, bay }, false, frontage)
      }
    },
  },
} satisfies Place
