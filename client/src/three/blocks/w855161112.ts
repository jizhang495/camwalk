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

// Lower part of the flank on Manor Street. Its top falls from two storeys to
// one in a sloping cut. Measured from the view of 22 February 2008, see the
// shared range. The side to the court is an estimate.
const cut: Section = [
  [0, 5.9],
  [2.6, 5.9],
  [5.2, 3.3],
  [14, 3.3],
]
export default {
  id: 'w855161112',
  name: 'Manor Place, Manor Street',
  partOf: 'w855161113',
  view: [411.5, -399, 421.8, -396.6, 2.6],
  wall: manorBrick,
  roof: manorSlate,
  mass(k, site) {
    const [a, b, c, d] = site.points as Vec2[],
      f = frontOf(site, d, a)
    covering(k, f, [a, b, c, d], cut)
    const west: Light[] = [
      { x: 7.1, y: 4.2, w: 0.72, h: 1.02 },
      { x: 7.05, y: 1.42, w: 0.72, h: 1.02 },
      { x: 5.75, y: 1.42, w: 0.72, h: 1.02 },
      { x: 2.55, y: 0.98, w: 1.45, h: 1.48, lights: 2, veil: true },
    ]
    flank(k, f, cut, c, d, west.map(holeOf), (w, base) => {
      west.forEach((o) => casement(k, o))
      k.cyl(1.5, (base + 3.3) / 2, 0.06, 0.04, 0.04, 3.3 - base, '#dcd6c6', 6)
      void w
    })
    const step = groundAt(k, f, [a[0] + 0.6, a[1] - 3])
    const east: Light[] = [
      { x: 1.3, y: 3.8, w: 1.2, h: 1.05, lights: 2 },
      { x: 1.3, y: 1.2, w: 1.2, h: 1.15, lights: 2 },
      { x: 3.4, y: step, w: 0.95, h: 2.1, back: 0.12 },
      { x: 5.6, y: 1.2, w: 1.2, h: 1.15, lights: 2, veil: true },
    ]
    flank(k, f, cut, a, b, east.map(holeOf), () => {
      east.forEach((o) => casement(k, o))
      k.box(3.4, step + 1.05, -0.09, 0.84, 2, 0.05, '#47565c')
      k.box(3.4, step + 2.22, 0.25, 1.5, 0.12, 0.7, 'portland:#cfc8b8')
    })
    return true
  },
} satisfies BuildingDetail
