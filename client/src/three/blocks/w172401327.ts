import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { rect } from '../regional/bridgeLaneParts'
import { plate } from '../regional/magdaleneRiver'
import { stack } from '../regional/magdaleneStreet'
import { fronts, gault, gaultArch, sectionEnd, sectionRoof, type Quad } from '../regional/portugalDoors'
import { brick, crown, eaves, edge, hytheFront, leadFlat, plateTop, slope, tile } from '../regional/portugalHythe'
import { fronts as plan } from '../regional/portugalPlan'
import { along } from '../regional/wallFrame'
import type { BuildingDetail } from './types'

// 22A Portugal Place, the south-west end of the Hythe House row, set back from the
// painted fronts of 23 to 27. Behind the first 8 m it drops to two storeys.
// https://www.greatercambridgeplanning.org/media/1533/historic-core-appraisal-2016-portugal-place.pdf
// Pages 2–3 identify 22A as part of the pebble-dashed row.
// https://www.geograph.org.uk/photo/7602051 (John Sutton, 20 September 2023)
// The bay is partly visible beyond the scaffold. The doorway and panel colour
// are estimated from the adjoining houses.
// The depth and height of the lower part follow the lidar surface of 2022. Its
// windows and those of the side towards the gardens are estimates.
const low = 5.9

const model: BuildingDetail = {
  id: 'w172401327',
  name: '22A Portugal Place',
  partOf: 'w172401330',
  view: [84.7, -626.4, 78.7, -627.1, 3.6],
  wall: brick,
  roof: tile,
  eaves,
  mass(k: Kit, site) {
    const p = site.points
    if (p.length !== 4) return false
    const base = k.scope !== 'building' ? -0.6 : -0.12,
      quad: Quad = [p[0], p[1], p[2], p[3]],
      deep = 16.3,
      cut = 8.3 / deep,
      side: Vec2[] = [
        [0, plateTop],
        [edge / deep, crown],
        [cut, crown],
        [cut, low],
        [1, low],
      ]
    along(k, p[0], p[1], (w) => {
      hytheFront(k, { w, base, b: plan.hythe22A.bays[0], door: 3.08, paint: 'enamel:#5a2a2b' })
      slope(k, 0, w)
      stack(k, 0.45, -3.6, 0.7, 1.6, 7.6, 10.3, brick, 4)
    })
    sectionRoof(k, quad, side.slice(1), leadFlat)
    sectionEnd(k, p[0], p[3], side, base, 'stock:#d3cbba', false)
    sectionEnd(k, p[1], p[2], side, base, gault, true)
    const mix = (a: Vec2, b: Vec2): Vec2 => [a[0] + (b[0] - a[0]) * cut, a[1] + (b[1] - a[1]) * cut]
    along(k, mix(p[1], p[2]), mix(p[0], p[3]), (w) => {
      plate(k, rect(0, low - 0.1, w, crown), [], gault)
      k.box(w / 2, 7.35, 0.01, 1.05, 1.15, 0.05, '#e6e3da')
      k.box(w / 2, 7.35, 0.04, 0.88, 0.98, 0.02, 'glass:#39434d')
      k.box(w / 2, 7.35, 0.055, 0.9, 0.05, 0.02, '#e6e3da')
    })
    along(k, p[2], p[3], (w) => {
      fronts(
        k,
        base,
        low,
        [{ l: 0, r: w, tint: gault, head: gaultArch }],
        [1.2, 2.95].flatMap((x) => [1.2, 3.9].map((sill) => ({ x, sill, w: 0.9, h: 1.3, lights: 2 as const })))
      )
      k.box(w / 2, low + 0.02, -0.06, w, 0.1, 0.24, 'stone:#a9a294')
    })
    return true
  },
}
export default model
