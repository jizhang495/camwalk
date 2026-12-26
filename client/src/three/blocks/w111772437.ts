import { door, flatRoof, pane, range, side, trim, white } from '../regional/matthewSchoolOld'
import { axes } from '../regional/quaysidePlan'
import type { BuildingDetail } from './types'

// St Matthew's Primary School, the hall on Broad Street. Two low gables of pale
// brown brick stand one behind the other, with white boards along the pavement
// and a metal cowl on the front roof. David Hallam-Jones, 27 August 2018:
// https://www.geograph.org.uk/photo/5914071
// The boards are only seen from the west end of the street, so their number is
// an estimate, and so is everything on the north and east sides.
const model: BuildingDetail = {
  id: 'w111772437',
  name: 'St Matthew’s Primary School, hall',
  partOf: 'w200575098',
  view: [1163.6, -10.6, 1179, -12.6, 2.8],
  wall: 'stock:#b59b78',
  roof: 'slate:#797c80',
  eaves: 4.4,
  roofRise: 2.8,
  mass(k, site) {
    const p = site.points
    if (p.length !== 14) return false
    const f = axes(p[1], p[2]),
      q = p.map(f.local),
      [w, back] = [f.w, 12.4],
      // The hall and the lower room in front of it.
      [near, far] = [4.36, 4.83],
      [west, room] = [-7.4, 8.2],
      small = 3.55
    /** White boarded panel between the brick piers. */
    const board = (x: number, foot: number, wide: number, high: number) => {
      k.box(x, foot + high / 2, 0.012, wide, high, 0.06, white)
      for (let i = 1; i < 4; i++)
        k.box(x + (i / 4 - 0.5) * wide, foot + high / 2, 0.045, 0.02, high - 0.1, 0.012, '#c5c3bb')
      k.box(x, foot + high + 0.05, 0.03, wide + 0.1, 0.1, 0.1, trim)
    }
    side(k, site, f, [0, 0], [w, 0], near, (g) => {
      for (const x of [2.1, 5.7, 9.3, 12.9]) board(x, g(x) + 0.25, 2.5, 3.3)
      return []
    })
    side(k, site, f, q[2], q[3], 3, (g, n) =>
      [15, 18.5, 22, 24.6].filter((x) => x < n - 1).map((x) => pane(x, g(x) + 0.95))
    )
    side(k, site, f, [w, 0], [w, back], near, () => [], 2.9)
    side(k, site, f, [w, back], [0, back], far, (g) => [door(13.6, g(13.6))])
    side(k, site, f, [0, back], [0, 0], near, (g) => [pane(2.2, g(2.2) + 1.2, 1.4, 1)])
    range(k, f, { box: [0, 0, w, back], run: 's', ridge: 6.75, high: 7.2, eaves: [near, far], over: 0.18 })
    side(k, site, f, [west, 0.45], [0, 0.45], small, (g) => {
      for (const x of [1.9, 5.2]) board(x, g(x) + 0.25, 2.3, 2.85)
      return []
    })
    side(k, site, f, [0, room], [west, room], small, (g) => [door(4.9, g(4.9)), pane(2, g(2) + 1.1, 1.4, 1.2)])
    side(k, site, f, [west, room], [west, 0.45], small, (g) => [
      pane(2.6, g(2.6) + 1, 0.95, 0.75, { leaves: 1, rails: [], head: undefined }),
      pane(4.7, g(4.7) + 1, 0.95, 0.75, { leaves: 1, rails: [], head: undefined }),
    ])
    range(k, f, {
      box: [west, 0.45, 0.4, room],
      run: 's',
      ridge: 3.9,
      high: 5.2,
      eaves: [small, small],
      over: 0.18,
    })
    const [cx, cz] = f.map([-1.5, 2.9])
    k.box(cx, 5.15, cz, 0.95, 1.5, 0.95, 'metal:#8b9195', 0, 0.32)
    k.box(cx, 5.93, cz, 1.15, 0.12, 1.15, 'metal:#6f757a', 0, 0.32)
    // North wing: one slope to the east with upper lights towards the court, and flat roofs below them.
    const ridge = 8,
      crown = 5.3,
      flat = 3.75,
      end = q[3][1]
    range(k, f, {
      box: [ridge, back, w + 0.2, end],
      run: 'd',
      ridge: 0.02,
      high: crown,
      eaves: [crown - 0.01, 3.05],
      over: 0.12,
    })
    side(
      k,
      site,
      f,
      [ridge, end],
      [ridge, back],
      crown - 0.02,
      (_, n) =>
        [2, 5, 8, 11]
          .filter((x) => x < n - 1)
          .map((x) => pane(x, flat + 0.35, 2.2, 0.85, { rails: [], head: undefined, leaves: 3 })),
      flat - 0.3
    )
    side(k, site, f, [w + 0.2, end], [ridge, end], 3.05, (g) => [pane(3.4, g(3.4) + 0.95, 2.2, 1.35)])
    side(k, site, f, [ridge, end], q[4], flat, (g) => [pane(2.2, g(2.2) + 1.05)])
    side(k, site, f, q[4], q[5], flat, (g) => [door(2.5, g(2.5))])
    side(k, site, f, q[5], q[6], flat)
    side(k, site, f, q[6], q[7], flat, (g) => [pane(1.7, g(1.7) + 1.05), pane(4.3, g(4.3) + 1.05)])
    side(k, site, f, q[7], q[8], flat)
    side(k, site, f, q[8], q[9], flat, (g) => [door(1.8, g(1.8)), pane(3.6, g(3.6) + 1.05, 1.2)])
    flatRoof(k, f, [q[9], [ridge + 0.1, back], [ridge + 0.1, end], q[4]], flat, [2, 3])
    flatRoof(k, f, [q[7], q[8], q[5], q[6]], flat - 0.01, [0, 2, 3])
    return true
  },
}
export default model
