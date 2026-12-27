import { louvres } from '../regional/babbageParts'
import { sheet, threshold, walls } from '../regional/placeParts'
import { panel } from '../regional/westCambridgeLabs'
import { closedBay, rim, verge, zinc } from './highCrossYard'
import type { BuildingDetail } from './types'

// Isolated light roof in the gap between the two dark bay rows.
// https://basclub.org/wp-content/uploads/2021/09/MOU_Orchard_BAS_-_BAS_club_March_21-signed.pdf#page=1
const top = 2.312
const casing = 'metal:#878e8c'
export default {
  id: 'w164348300',
  name: 'British Antarctic Survey inner yard outbuilding',
  partOf: 'r2192010',
  view: [-2612.21, -973.288, -2614.52, -966.743, 1.256],
  eaves: top,
  roofRise: 0,
  wall: casing,
  roof: zinc,
  mass(k, site) {
    sheet(
      k,
      site.points.map(([x, z]) => [x, top, z]),
      'metal:#cbd3d3'
    )
    walls(k, site, top, (face, base, i) => {
      const { w } = face
      panel(k, 0, (base + top) / 2, 0, w, top - base, casing)
      k.box(0, (0.176 + base) / 2, 0.023, w, 0.176 - base, 0.067, 'stone:#85827a')
      verge(k, w, top, 0.19)
      k.box(-w / 2 + 0.053, 1.143, 0.017, 0.105, 2.076, 0.104, rim)
      if (i === 2) {
        closedBay(k, -0.24, threshold(k, site, face, -0.24), 2.56, top, 'metal:#666c69')
        louvres(k, 1.491, 1.555, 0.619, 0.713, 6, rim)
      } else {
        for (const s of [-1, 1]) {
          const x = (s * w) / 4
          k.box(x, 1.158, 0.023, w / 2 - 0.117, 1.912, 0.051, 'metal:#a3a8a2')
          if (i === 1 || (i === 3 && s < 0))
            k.at(x, 0, 0.043, 0, () => louvres(k, 0, i === 1 ? 1.48 : 0.72, w / 2 - 0.396, 0.674, 6, rim))
        }
      }
    })
    return true
  },
} satisfies BuildingDetail
