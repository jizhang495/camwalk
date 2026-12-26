import { door, pane, range, side } from '../regional/matthewSchoolOld'
import { axes } from '../regional/quaysidePlan'
import type { BuildingDetail } from './types'

// St Matthew's Primary School, office and reception (OpenStreetMap), a small
// gabled room at the south end of the east schoolroom. The door on its west
// side is mapped. No photograph shows it, see matthewSchoolOld.ts.
const model: BuildingDetail = {
  id: 'w200576556',
  name: 'St Matthew’s Primary School, office and reception',
  partOf: 'w200575098',
  view: [1171, -7.7, 1189.9, -34.3, 2.2],
  wall: 'stock:#b59b78',
  roof: 'slate:#797c80',
  eaves: 3.3,
  roofRise: 2.5,
  mass(k, site) {
    const p = site.points
    if (p.length !== 4) return false
    const f = axes(p[0], p[1]),
      q = p.map(f.local),
      [w, d] = [f.w, q[2][1]],
      eaves = 3.3
    side(k, site, f, [0, 0], [w, 0], eaves, (g) => [pane(1.9, g(1.9) + 1.05)])
    side(k, site, f, [w, 0], [w, d], eaves)
    side(k, site, f, [w, d], [0, d], eaves, (g) => [door(2.2, g(2.2)), pane(0.85, g(0.85) + 1.05, 0.9, 1.35)])
    side(k, site, f, [0, d], [0, 0], eaves, (g) => [pane(3, g(3) + 1.05, 2.2, 1.35)])
    range(k, f, { box: [0, 0, w, d], run: 's', ridge: d / 2, high: 5.8, eaves: [eaves, eaves], over: 0.12 })
    return true
  },
}
export default model
