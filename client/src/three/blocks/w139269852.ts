import type { Feature } from '../../geo'
import type { Kit } from '../kit'
import { plane, side } from '../regional/catharineParts'
import { casement } from '../regional/castleStreetHouses'
import { redBrick } from '../regional/clareCourtParts'
import { door } from '../regional/clareDoor'
import { onFront } from '../regional/gwydirParts'
import { coat } from '../regional/homeFinish'
import type { BuildingDetail } from './types'

// Outbuilding between the lodge and the drive of Castle Court. Trees hide it in every
// photograph and spoil the height survey, so all of it is an estimate from its outline.
const slates = coat('slate:#6d7072')

export default {
  id: 'w139269852',
  name: 'Outbuilding of Castle Court',
  partOf: 'w137995633',
  view: [-112.8, -850.3, -119.2, -849.5, 1.8],
  wall: redBrick.tint,
  roof: slates.tint,
  mass: (k: Kit, b: Feature) => {
    if (b.points.length !== 4) return false
    onFront(k, b, 0, (s) => {
      const p = s.ring,
        y = Math.max(...p.map(([x, z]) => s.grade(x, z))) + 0.1,
        eaves = y + 2.5
      const bands: [number, typeof redBrick][] = [[99, redBrick]]
      side(k, s, p[0], p[1], {
        tops: eaves,
        bands,
        items: [
          casement(1.5, 1.1, y + 0.95, y + 2.05),
          { from: 3.4, to: 4.4, top: y + 2.15, deep: 0.12, paint: (kit, o) => door(kit, o, { paint: '#33453c', kind: 'boards' }) },
        ],
      }) // prettier-ignore
      side(k, s, p[1], p[2], { tops: eaves, bands })
      side(k, s, p[2], p[3], { tops: eaves, bands, items: [casement(3.2, 1.1, y + 1.15, y + 2.05)] })
      side(k, s, p[3], p[0], { tops: eaves, bands })
      const top: [number, number, number] = [3.18, y + 3.75, -2.9]
      const out = [
        [-0.2, 0.2],
        [6.67, 0.2],
        [6.53, -6.04],
        [-0.27, -5.96],
      ].map(([x, z]): [number, number, number] => [x, eaves - 0.08, z])
      out.forEach((a, i) => {
        const c = out[(i + 1) % 4]
        plane(k, s, slates, eaves - 0.08, a, c, top)
        k.rod(...a, ...top, 0.06, '#6a6d70', 6)
        k.rod(a[0], a[1] - 0.05, a[2], c[0], c[1] - 0.05, c[2], 0.06, '#2b2c2c', 6)
      })
    })
    return true
  },
} satisfies BuildingDetail
