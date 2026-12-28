import type { Kit } from '../kit'
import { blockPlans, type Wall } from '../regional/homeBlockPlan'
import { sheet } from '../regional/homeFinish'
import { alongEdge } from '../regional/homeRoof'
import type { BuildingDetail } from './types'

// 13–15 Hills Road, four storeys of offices built in 1982 and refurbished in 2005.
// https://www.loopnet.co.uk/Listing/13-15-Hills-Rd-Cambridge/21390088/
// N Chadwick, St Paul's Rd, 5 June 2021. See regional/streets/w513367070.ts for the survey.
// https://commons.wikimedia.org/wiki/File:St_Paul%27s_Rd_-_geograph.org.uk_-_7061639.jpg
// Three charcoal blades above each sill. Estimate the projection and panel joints.
function sunshades(k: Kit, wall: Wall, bay: boolean, parapet: number) {
  const edge = wall.source[0]
  if (edge === 2 || (!bay && edge === 1)) return
  const depth = 0.36
  alongEdge(k, wall.p, wall.q, () => {
    let start = 0
    for (const [index, opening] of wall.openings.entries()) {
      const { floor, low, top, level, lights, cell } = opening
      if (!floor) continue
      const [left, right] = cell
      // Line up the fine vertical joints of the silver panels with the mullions.
      for (let i = left ? 0 : 1; i < lights; i++) {
        const x = left + ((right - left) * i) / lights
        const seam = (a: number, b: number) => sheet(k, x - 0.011, x + 0.011, a, b, 0.012, '#858e92')
        if (floor === 1) seam(level - 0.1, low)
        seam(top, Math.min(parapet, low + 3.2))
      }
      const upright = (x: number) => k.box(x, (low + top) / 2, 0.09, 0.055, top - low, 0.18, 'metal:#455159')
      if (wall.openings[index - 1]?.cell[1] !== left) {
        start = left
        upright(left + 0.09)
      } else upright(left)
      if (wall.openings[index + 1]?.cell[0] === right) continue
      upright(right - 0.09)

      // One run per uninterrupted ribbon. The front blades cover the outside
      // corners. Stop the returns where they meet the recessed run behind.
      let end = right
      if (edge === 0) {
        if (start === 0) start -= depth
        if (bay) end += depth
      } else if (bay && edge === 3) start = depth + wall.p[1]
      else if (bay && edge === 1) end -= depth + wall.q[1]
      for (const offset of [0.52, 0.96, 1.4])
        k.box((start + end) / 2, low + offset, depth / 2, end - start, 0.076, depth, 'enamel:#39444b')
    }
  })
}

const model: BuildingDetail = {
  id: 'w45826776',
  name: 'Terrington House',
  view: [783.5, 709, 796, 690.5, 6.5],
  extra(k, site, eaves) {
    const plan = blockPlans.get(site.id)!
    if (plan.far) return
    const { x, z, dx, dz } = plan.frame
    k.at(x, 0, z, Math.atan2(-dz, dx), () => {
      for (const volume of plan.volumes)
        for (const wall of volume.walls)
          sunshades(k, wall, volume !== plan.volumes[0], eaves + plan.options.parapet!)
    })
  },
}
export default model
