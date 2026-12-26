import { deck } from '../regional/observatoryParts'
import { sheet, threshold, walls } from '../regional/placeParts'
import { hutBoards, rainpipe } from './solarInstruments'
import type { BuildingDetail } from './types'

// The south footprint T022.3 is offset east of T022.2. Its elevations are
// concealed in the 2026 field views. Estimate a low outbuilding using the
// adjacent hut's lapped siding. https://www.openstreetmap.org/way/137226455
const trim = '#d3cec1'
export default {
  id: 'w137226455',
  name: 'Spectrograph Huts, south outbuilding',
  partOf: 'w23439371',
  view: [-1565.727, -1014.691, -1558.79, -1014.498, 1.39],
  eaves: 2.381,
  roofRise: 0.53,
  mass(k, site) {
    walls(k, site, 2.381, (face, base, i) => {
      const { w, h } = face
      hutBoards(k, w, base, h, 0.187)
      k.box(0, h - 0.081, 0.02, w + 0.123, 0.126, 0.124, '#9b9383')
      k.box(0, h - 0.004, 0.061, w + 0.295, 0.082, 0.217, 'metal:#57554d')
      for (const side of [-1, 1])
        k.box(side * (w / 2 - 0.049), (h + 0.102) / 2, 0.028, 0.083, h - 0.19, 0.091, '#6b5a4c')
      if (i === 2) {
        const y = threshold(k, site, face, 0) + 0.096
        k.at(0, y, 0.029, 0, () => {
          k.box(0, 1.032, 0.021, 1.146, 2.064, 0.046, '#312921')
          for (let i = -3; i <= 3; i++) k.box(i * 0.142, 1.01, 0.059, 0.135, 2.004, 0.052, trim)
          for (const x of [-0.56, 0.56]) k.box(x, 1.03, 0.074, 0.099, 2.06, 0.135, '#bbb5a8')
          k.box(0, 2.091, 0.076, 1.29, 0.1, 0.148, trim)
          for (const y of [0.377, 1.65]) k.box(-0.391, y, 0.102, 0.375, 0.053, 0.052, 'metal:#433b32')
          k.box(0.398, 1.072, 0.116, 0.122, 0.064, 0.076, 'metal:#48443d')
          k.box(0, -0.079, 0.062, 1.23, 0.167, 0.232, 'stone:#968d7a')
        })
        rainpipe(k, 1.39, base, 2.208)
      } else if (i === 3) {
        k.box(0, 1.852, 0.053, 0.581, 0.327, 0.072, '#413932')
        for (let j = -2; j <= 2; j++)
          k.box(0, 1.852 + j * 0.056, 0.099, 0.542, 0.028, 0.079, 'metal:#aba69a', 0.32)
      }
    })
    deck(k, site.points, 2.331)
    site.points.forEach(([x, z], i) => {
      const [u, v] = site.points[(i + 1) % site.points.length]
      sheet(
        k,
        [
          [x, 2.381, z],
          [u, 2.381, v],
          [-1557.1, 2.911, -1014.54],
        ],
        'metal:#6a6962'
      )
      k.rod(x, 2.405, z, -1557.1, 2.929, -1014.54, 0.025, 'metal:#89887f', 6)
    })
    return true
  },
} satisfies BuildingDetail
