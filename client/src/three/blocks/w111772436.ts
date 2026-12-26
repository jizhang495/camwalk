import { door, pane, range, side, spaced } from '../regional/matthewSchoolOld'
import { axes } from '../regional/quaysidePlan'
import type { BuildingDetail } from './types'

// St Matthew's Primary School, the steep range beside the play court. No
// photograph shows it. Its pitch of 46 degrees suggests a Victorian schoolroom,
// but no source confirms that. Openings are estimates, see matthewSchoolOld.ts.
const model: BuildingDetail = {
  id: 'w111772436',
  name: 'St Matthew’s Primary School, west schoolroom',
  partOf: 'w200575098',
  view: [1178.6, -86.2, 1183, -58.3, 3.4],
  wall: 'stock:#b59b78',
  roof: 'slate:#797c80',
  eaves: 3.9,
  roofRise: 3.75,
  mass(k, site) {
    const p = site.points
    if (p.length !== 4) return false
    const f = axes(p[1], p[2]),
      [w, d] = [f.w, f.local(p[0])[1]],
      eaves = 3.9
    side(k, site, f, [0, 0], [w, 0], eaves, (g, n) =>
      spaced(n, 5, (x) => pane(x, g(x) + 1.15, 1.2, 1.95, { leaves: 2, rows: 3 }))
    )
    side(k, site, f, [w, 0], [w, d], eaves, (g) => [
      pane(d / 2, g(d / 2) + 1.1, 2.2, 2.1, { leaves: 3, rows: 3 }),
    ])
    side(k, site, f, [w, d], [0, d], eaves, (g) => [
      door(1.8, g(1.8)),
      ...[4.6, 7.4, 10.2, 13].map((x) => pane(x, g(x) + 1.15, 1.2, 1.95, { leaves: 2, rows: 3 })),
    ])
    side(k, site, f, [0, d], [0, 0], eaves)
    range(k, f, { box: [0, 0, w, d], run: 's', ridge: d / 2, high: 7.65, eaves: [eaves, eaves], over: 0.2 })
    return true
  },
}
export default model
