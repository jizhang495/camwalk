import { door, flatRoof, pane, range, side, spaced } from '../regional/matthewSchoolOld'
import { axes } from '../regional/quaysidePlan'
import type { BuildingDetail } from './types'

// St Matthew's Primary School, the long schoolroom from north to south, with
// flat-roofed rooms towards the play court. No photograph shows it. The door
// on the west side is mapped. Other openings are estimates, see matthewSchoolOld.ts.
const model: BuildingDetail = {
  id: 'w111772863',
  name: 'St Matthew’s Primary School, east schoolroom',
  partOf: 'w200575098',
  view: [1169.6, -8.2, 1188.4, -46.4, 2.6],
  wall: 'stock:#b59b78',
  roof: 'slate:#797c80',
  eaves: 3.5,
  roofRise: 3.4,
  mass(k, site) {
    const p = site.points
    if (p.length !== 8) return false
    const f = axes(p[4], p[5]),
      q = p.map(f.local),
      [w, d, far] = [f.w, 7.1, q[6][1]],
      eaves = 3.5,
      low = 3.2
    side(k, site, f, [0, 0], [w, 0], eaves, (g, n) =>
      spaced(n, 4, (x) => pane(x, g(x) + 1.1, 1.8, 1.9, { rows: 3 }))
    )
    side(k, site, f, [w, 0], [w, d], eaves)
    side(k, site, f, [w, d], [0, d], eaves, (g, n) =>
      [n - 1.8, n - 4.7].map((x) => pane(x, g(x) + 1.1, 1.8, 1.9, { rows: 3 }))
    )
    side(k, site, f, [0, d], [0, 0], eaves, (g) => [pane(2.3, g(2.3) + 1.1, 1.6, 1.9, { rows: 3 })])
    range(k, f, { box: [0, 0, w, d], run: 's', ridge: 3.45, high: 6.9, eaves: [eaves, eaves], over: 0.2 })
    // Rooms in the corner towards the cross range.
    const ring = [q[2], [w + 0.2, d], q[6], q[7], q[0], q[1]] as [number, number][]
    side(k, site, f, q[1], q[2], low, (g) => [pane(2.3, g(2.3) + 1.1, 2.2, 1.35)])
    side(k, site, f, q[0], q[1], low, (g) => [pane(3.1, g(3.1) + 1.1)])
    side(k, site, f, q[7], q[0], low, (g) => [door(1.05, g(1.05))])
    side(k, site, f, q[6], q[7], low)
    side(k, site, f, [w, d], q[6], low)
    flatRoof(k, f, ring, low, [1, 2, 3, 4, 5])
    return true
  },
}
export default model
