import { foundationLevel, wallProfile } from '../foundations'
import { flatRoof } from '../regional/bandedWall'
import { brick, coping, facing, flat } from '../regional/westRoadMusic'
import { masonry } from './botolphMasonry'
import type { BuildingDetail } from './types'

// Small plant store beside West-Bye Lane, not photographed. The 2022 surface
// gives its height. Plain walls in the brick of the larger store next to it
// are an estimate, and its door is unknown.
const high = 2.2

const model: BuildingDetail = {
  id: 'w133765513',
  name: 'Faculty of Music garden store',
  partOf: 'w112682562',
  view: [-717, 231, -710.6, 229.2, 1.4],
  eaves: high,
  roofRise: 0,
  mass(k, site) {
    const p = site.points,
      level = foundationLevel(site)
    flatRoof(k, p, high - 0.05, flat)
    p.forEach((a, i) => {
      const b = p[(i + 1) % p.length]
      const low = k.scope === 'building' ? -0.12 : wallProfile(a, b, level, -0.12).base
      facing(k, a, b, (w) => {
        masonry(k, w, low, high, brick)
        k.box(0, high + 0.02, -0.1, w + 0.08, 0.1, 0.3, coping)
      })
    })
    return true
  },
}
export default model
