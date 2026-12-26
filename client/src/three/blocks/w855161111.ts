import type { Vec2 } from '../../geo'
import {
  casement,
  covering,
  flank,
  frontOf,
  groundAt,
  holeOf,
  manorBrick,
  manorSlate,
  type Light,
  type Section,
} from '../regional/manorPlaceStreet'
import type { BuildingDetail } from './types'

// Single-storey north end of the flank on Manor Street, with two windows to
// the street in the view of 22 February 2008 and of 17 August 2017. The other
// sides are an estimate.
const flat: Section = [
  [0, 3.3],
  [14, 3.3],
]
export default {
  id: 'w855161111',
  name: 'Manor Place, Manor Street, North End',
  partOf: 'w855161113',
  view: [412.5, -408, 423.4, -403.8, 1.9],
  wall: manorBrick,
  roof: manorSlate,
  mass(k, site) {
    const ring = site.points as Vec2[],
      f = frontOf(site, ring[5], ring[0])
    covering(k, f, ring, flat)
    const west: Light[] = [
      { x: 2.9, y: 1.12, w: 1.45, h: 1.32, lights: 2, veil: true },
      { x: 5.35, y: 1.42, w: 0.62, h: 1.02 },
    ]
    const step = groundAt(k, f, [(ring[2][0] + ring[3][0]) / 2 + 0.5, (ring[2][1] + ring[3][1]) / 2])
    const east: Light[] = [
      { x: 1.2, y: step, w: 0.95, h: 2.1, back: 0.12 },
      { x: 3.1, y: 1.1, w: 1.3, h: 1.2, lights: 2 },
    ]
    for (let i = 0; i < 5; i++) {
      const lights = i === 4 ? west : i === 2 ? east : []
      flank(k, f, flat, ring[i], ring[i + 1], lights.map(holeOf), () => {
        lights.forEach((o) => casement(k, o))
        if (i !== 2) return
        k.box(1.2, step + 1.05, -0.09, 0.84, 2, 0.05, '#47565c')
        k.box(1.2, step + 2.22, 0.2, 1.4, 0.12, 0.6, 'portland:#cfc8b8')
      })
    }
    return true
  },
} satisfies BuildingDetail
