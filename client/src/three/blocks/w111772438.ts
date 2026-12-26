import { door, flatRoof, pane, range, side, spaced } from '../regional/matthewSchoolOld'
import { axes } from '../regional/quaysidePlan'
import type { BuildingDetail } from './types'

// St Matthew's Primary School, the cross range between the two schoolrooms:
// a gable from north to south with flat-roofed rooms on its east side. No
// photograph shows it. Openings are estimates, see matthewSchoolOld.ts.
const model: BuildingDetail = {
  id: 'w111772438',
  name: 'St Matthew’s Primary School, cross range',
  partOf: 'w200575098',
  view: [1182.6, -88.2, 1194, -58.5, 3.2],
  wall: 'stock:#b59b78',
  roof: 'slate:#797c80',
  eaves: 3.1,
  roofRise: 4,
  mass(k, site) {
    const p = site.points
    if (p.length !== 6) return false
    const f = axes(p[3], p[4]),
      q = p.map(f.local),
      [r, d] = [f.w, q[5][1]],
      [l, step] = [1.4, q[1][1]],
      eaves = 3.1,
      low = 3.2
    side(k, site, f, [l, 0], [r, 0], eaves, (g, n) => [pane(n / 2, g(n / 2) + 1.1, 2.4, 1.6, { leaves: 3 })])
    side(k, site, f, [r, 0], [r, d], eaves, (g, n) => spaced(n, 2, (x) => pane(x, g(x) + 1.1, 1.4, 1.6)))
    side(k, site, f, [r, d], [l, d], eaves)
    side(k, site, f, [l, d], [l, 0], eaves + 0.1, () => [], 2.6)
    range(k, f, {
      box: [l, 0, r, d],
      run: 'd',
      ridge: (r - l) / 2,
      high: 7.1,
      eaves: [eaves, eaves],
      over: 0.15,
    })
    // Lower rooms to the east.
    side(k, site, f, [0, 0], [l, 0], low)
    side(k, site, f, q[2], [0, 0], low, (g) => [door(2.6, g(2.6))])
    side(k, site, f, q[1], q[2], low, (g) => [pane(1.7, g(1.7) + 1.1)])
    side(k, site, f, q[0], q[1], low, (g) => [pane(2.1, g(2.1) + 1.1)])
    side(k, site, f, [l, d], q[0], low)
    flatRoof(k, f, [[0, 0], [l + 0.05, 0], [l + 0.05, step], q[2]], low, [0, 3])
    flatRoof(k, f, [q[1], [l + 0.05, step], [l + 0.05, d], q[0]], low, [0, 2, 3])
    return true
  },
}
export default model
