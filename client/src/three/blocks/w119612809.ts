import { wallProfile } from '../foundations'
import { later, type Kit } from '../kit'
import { bow, casementDetails, coping, head, sill } from '../regional/causewaysideBays'
import { paintBlockPlan } from '../regional/homeBlockPaint'
import { blockPlans } from '../regional/homeBlockPlan'
import { coat } from '../regional/homeFinish'
import type { BuildingDetail } from './types'

// Causewayside 31–42 across the leat. Mr Ignavy, 1 August 2023.
// https://www.geograph.org.uk/photo/7559601
// Three groups of tall red flues interrupt the coping. The stacks
// are mostly hidden from across the water, so their setback is inferred.
function flues(k: Kit, width: number, top: number) {
  for (const x of [1.75, width / 2, width - 1.75]) {
    const z = -1.72
    k.box(x, top - 0.15, z, 0.49, 0.6, 0.94, 'brick:#c59383')
    k.box(x, top + 0.18, z, 0.57, 0.07, 1.01, '#937368')
    for (const side of [-1, 1]) {
      const at = z + side * 0.2
      const height = side === 1 && x === 1.75 ? 0.48 : 1.05
      const lip = top + 0.21 + height
      k.cyl(x, lip - height / 2, at, 0.103, 0.121, height, '#b55d46', 8)
      k.cyl(x, lip, at, 0.12, 0.12, 0.05, '#974c3c', 8)
    }
  }
}

export default {
  id: 'w119612809',
  name: 'Causewayside 31–42, Darwin College',
  view: [-211, 578, -224.8, 603.9, 3.9],
  eaves: 8.6,
  roofRise: 0,
  mass(k, site) {
    const plan = blockPlans.get(site.id)!
    const [main, ...rest] = plan.volumes
    const front = main.walls.find((w) => w.source.includes(1))!
    const [a, b] = [site.points[1], site.points[2]]
    const base = k.scope === 'district' ? wallProfile(a, b, plan.datum, -0.12).base : 0
    const brick = coat(front.patches[0].finish)
    // Keep the surveyed shell, roof, rear entrance and actual window
    // reveals. Suppress only the kit's metal-hipped bays on this face.
    const openings = front.openings
      .filter((o) => o.letter !== 'C')
      .map((o) => ({
        ...o,
        w: o.letter === 'W' ? 2.06 : 1.02,
        lights: o.letter === 'W' ? 3 : 2,
        low: o.level + sill,
        top: o.level + head,
      }))
    const patches = front.patches.map((p) => ({ ...p, y0: base }))
    const walls = main.walls.map((w) => (w === front ? { ...w, openings, patches } : w))
    paintBlockPlan(k, { ...plan, volumes: [{ ...main, walls }, ...rest] })
    k.at(a[0], 0, a[1], Math.atan2(a[1] - b[1], b[0] - a[0]), () => {
      const bows = front.openings.filter((o) => o.letter === 'C')
      bows.forEach(({ x }, i) =>
        later(k, () => bow(k, x, main.options.bay!, main.floors, base, brick, i === 1 || i === 2))
      )
      for (const o of openings) casementDetails(k, o, brick)
      const { x1, y0 } = front.stretches[0]
      coping(k, x1, y0)
      flues(k, x1, y0)
    })
    return true
  },
} satisfies BuildingDetail
