import { door, flatRoof, pane, range, side, spaced } from '../regional/matthewSchoolOld'
import { axes } from '../regional/quaysidePlan'
import type { BuildingDetail } from './types'

// St Matthew's Primary School, the hipped building towards Norfolk Street with
// a flat porch on its west side. No photograph shows it. Openings are
// estimates, see matthewSchoolOld.ts.
const model: BuildingDetail = {
  id: 'w111772864',
  name: 'St Matthew’s Primary School, north building',
  partOf: 'w200575098',
  view: [1206.8, -100.4, 1203.9, -74, 2.8],
  wall: 'stock:#b59b78',
  roof: 'slate:#797c80',
  eaves: 2.7,
  roofRise: 2.45,
  mass(k, site) {
    const p = site.points
    if (p.length !== 8) return false
    const f = axes(p[0], p[1]),
      q = p.map(f.local),
      [w, d] = [f.w, q[2][1]],
      eaves = 2.7,
      low = 2.95
    const window = (g: (x: number) => number) => (x: number) =>
      pane(x, g(x) + 0.95, 1.8, 1.4, { head: undefined })
    side(k, site, f, [0, 0], [w, 0], eaves, (g, n) => spaced(n, 5, window(g)))
    side(k, site, f, [w, 0], [w, d], eaves, (g, n) => spaced(n, 3, window(g)))
    side(k, site, f, [w, d], [0, d], eaves, (g, n) => [2.4, n - 5, n - 2].map(window(g)))
    side(k, site, f, [0, d], [0, 0], eaves, (g, n) => spaced(n, 3, window(g)))
    range(k, f, {
      box: [0, 0, w, d],
      run: 's',
      ridge: d / 2,
      high: 5.15,
      eaves: [eaves, eaves],
      ends: [4.4, 3],
      over: 0.3,
    })
    const porch: [number, number][] = [q[6], q[3], q[4], q[5]]
    side(k, site, f, porch[1], porch[2], low)
    side(k, site, f, porch[2], porch[3], low, (g, n) => [door(n / 2, g(n / 2), 'enamel:#2f4a86', 1.7)])
    side(k, site, f, porch[3], porch[0], low)
    // The flat roof runs back into the slope.
    flatRoof(k, f, [[q[6][0], d - 0.75], [q[3][0], d - 0.75], q[4], q[5]], low, [1, 2, 3])
    return true
  },
}
export default model
