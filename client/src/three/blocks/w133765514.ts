import type { Vec2 } from '../../geo'
import { foundationLevel, wallProfile } from '../foundations'
import { flatRoof } from '../regional/bandedWall'
import { blade, brick, coping, dark, facing, flat, joinery } from '../regional/westRoadMusic'
import { masonry } from './botolphMasonry'
import type { BuildingDetail } from './types'

// Plant store on the south side of the Faculty of Music. No photograph shows
// it. Its brick follows the hall next door, the 2022 surface gives the height.
const high = 2.4

const model: BuildingDetail = {
  id: 'w133765514',
  name: 'Faculty of Music plant store',
  partOf: 'w112682562',
  view: [-722, 222.5, -714.8, 223.4, 1.6],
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
        k.box(0, high + 0.02, -0.12, w + 0.08, 0.1, 0.34, coping)
        // Louvred doors open onto the yard.
        if (i !== 1) return
        k.box(-1.6, 1.02, 0.02, 2, 2.08, 0.08, dark)
        for (const s of [-1, 1]) {
          for (const e of [-1, 1]) k.box(-1.6 + s * 0.5 + e * 0.46, 1.02, 0.07, 0.07, 2.08, 0.08, joinery)
          for (const y of [0.05, 1.02, 2]) k.box(-1.6 + s * 0.5, y, 0.07, 0.94, 0.09, 0.08, joinery)
          for (let j = 0; j < 14; j++) {
            const y = 0.16 + j * 0.135
            if (Math.abs(y - 1.02) > 0.05) k.box(-1.6 + s * 0.5, y, 0.07, 0.86, 0.018, 0.11, blade, 0.6)
          }
        }
      })
    })
    return true
  },
}
export default model
