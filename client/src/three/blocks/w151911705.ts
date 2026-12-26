import { band, corner, lid } from '../regional/forumFrame'
import { walls } from '../regional/placeParts'
import { panel } from './botolphMasonry'
import type { BuildingDetail } from './types'

// Between College House and Oldham Hall. The 2022 EA composite surface here
// is close to the surrounding paving. The college map and 2026 garden view
// show no tall block in this gap. The finish of the low enclosure is inferred.
const brick = 'brick:#d8b6a0',
  coping = 'stone:#b6a88e',
  top = 0.94

export default {
  id: 'w151911705',
  name: 'Garden court enclosure, Lucy Cavendish College',
  partOf: 'w130068004',
  view: [-500.961, -782.31, -493.796, -784.073, 0.72],
  wall: brick,
  roof: coping,
  eaves: top,
  roofRise: 0,
  mass(k, site) {
    const p = site.points
    walls(k, site, top, ({ w }, base) => {
      panel(k, 0, (base + 0.83) / 2, 0, w, 0.83 - base, brick, 0.71, 1)
    })
    const cap = p.map((v, i) => corner(p[(i + 3) % 4], v, p[(i + 1) % 4], 0.045, 0.045))
    lid(k, cap, 0.83, '#5f5048', true)
    band(k, cap, 0.83, top, coping)
    lid(k, cap, top, coping)
    return true
  },
} satisfies BuildingDetail
