import type { Kit } from '../kit'
import { stack } from '../regional/magdaleneStreet'
import { fronts, gault, gaultArch, sectionEnd, sectionRoof, type Quad } from '../regional/portugalDoors'
import { brick, crown, eaves, edge, hytheFront, leadFlat, plateTop, slope, tile } from '../regional/portugalHythe'
import { fronts as plan } from '../regional/portugalPlan'
import { downpipe } from '../regional/quaysideParts'
import { along } from '../regional/wallFrame'
import type { Vec2 } from '../../geo'
import type { BuildingDetail } from './types'

// 22 Portugal Place, the middle house of the Hythe House row. Its door and small
// casement stand on the left of the bay, beside those of No. 22A.
// https://www.geograph.org.uk/photo/1012119 (Sebastian Ballard, 11 October 2008)
// The nearer white bay and dormer are visible above the hedge. The door colour is estimated.
// The lidar surface of 2022 shows one height from the front slope to the rear
// wall, 16 m behind it. The rear windows are estimates.
const model: BuildingDetail = {
  id: 'w172401329',
  name: '22 Portugal Place',
  partOf: 'w172401330',
  view: [86.5, -629.6, 80.9, -630.6, 3.6],
  wall: brick,
  roof: tile,
  eaves,
  mass(k: Kit, site) {
    const p = site.points
    if (p.length !== 4) return false
    const base = k.scope !== 'building' ? -0.6 : -0.12,
      quad: Quad = [p[0], p[1], p[2], p[3]],
      deep = 16.3,
      side: Vec2[] = [
        [0, plateTop],
        [edge / deep, crown],
        [0.72, crown],
        [0.72, 8.2],
        [1, 8.2],
      ]
    along(k, p[0], p[1], (w) => {
      hytheFront(k, { w, base, b: plan.hythe22.bays[0], door: 0.98, paint: 'enamel:#25303f' })
      slope(k, 0, w)
      stack(k, 0.1, -3.4, 0.75, 1.9, 7.6, 10.5, brick, 5)
      stack(k, 3.9, -12.4, 0.7, 1.4, 7.6, 9.9, 'stock:#c2b9a8', 3)
    })
    sectionRoof(k, quad, side.slice(1), leadFlat)
    sectionEnd(k, p[0], p[3], side, base, gault, false)
    sectionEnd(k, p[1], p[2], side, base, gault, true)
    along(k, p[2], p[3], (w) => {
      fronts(
        k,
        base,
        8.2,
        [{ l: 0, r: w, tint: gault, head: gaultArch }],
        [1.3, 3.5].flatMap((x) => [1.2, 4, 6.35].map((sill) => ({ x, sill, w: 0.9, h: 1.3, lights: 2 as const })))
      )
      k.box(w / 2, 8.22, -0.06, w, 0.1, 0.24, 'stone:#a9a294')
      downpipe(k, w - 0.2, 0, 8.1, '#2a2c2b', 0.07)
    })
    return true
  },
}
export default model
