import type { Vec2 } from '../../geo'
import { garageDoor } from '../regional/placeParts'
import { onFront, wall, type Bands } from '../regional/gwydirParts'
import { coat, flat } from '../regional/homeFinish'
import { boxAlong, lid } from '../regional/sturtonParts'
import type { BuildingDetail } from './types'

// Three garages in the yard behind 72A Ainsworth Street. Outline and height are measured,
// brick and doors are estimates.
const bands: Bands = [[99, coat('brick:#8f5f48')]]
const top = 2.7

const model: BuildingDetail = {
  id: 'w435193948',
  name: 'Garages behind 72A Ainsworth Street',
  partOf: 'w37654910',
  view: [1716.9, 279.4, 1715.9, 272.9, 1.3],
  mass(k, building) {
    onFront(k, building, 0, (s) => {
      const ring = s.ring as Vec2[]
      ring.forEach((p, i) => {
        const q = ring[(i + 1) % ring.length]
        wall(k, s, p, q, { tops: top, bands, phase: 10 * i }, () => {
          if (i) return
          for (const x of [1.75, 4.85, 7.95]) {
            garageDoor(k, x, s.grade(x, 0.3), 2.3, x > 4 && x < 5 ? '#c9ccca' : '#5f7280')
            k.box(x, 2.44, 0.02, 2.9, 0.16, 0.05, '#b5afa3')
          }
        })
        boxAlong(k, p, q, top - 0.08, 0.14, 0.24, -0.06, '#8d9092', 0.05)
      })
      lid(k, ring, top, flat('#66696b'))
    })
    return true
  },
}
export default model
