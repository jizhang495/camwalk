import type { Vec2 } from '../../geo'
import { plot, rect, side } from '../regional/fitzroyParts'
import { deck, light, wall } from '../regional/fitzroySouthParts'
import { toward } from '../regional/fitzroySouthPlan'
import { pitch, plate } from '../regional/magdaleneRiver'
import { newsagent } from './fitzSouthGrocers'
import { pane } from './fitzSouthRooms'
import type { BuildingDetail } from './types'
import { aqua, brick, colonnade, corner, crown, head, high, joint, lantern, mullion, panels, roofline, stone } from './w93900073'

// 4 Fitzroy Street, the west end of the same building as 6 to 14: a second
// glazed box turns the corner towards New Square.
// https://www.geograph.org.uk/photo/3815342 (26 October 2013)
// The wall behind the box is brick in that view. Its south side is an estimate.
const model: BuildingDetail = {
  id: 'w1037979573',
  name: '4 Fitzroy Street',
  partOf: 'w93900073',
  view: [817, -300.5, 827, -292.4, 5.2],
  wall: brick,
  eaves: roofline,
  roofRise: 0,
  mass(k, site) {
    if (site.points.length !== 4) return false
    plot(k, site, 1, (p) => {
      const { w, ring: r, base } = p,
        top = () => high,
        from = 3,
        turn = toward(r[1], r[2], 3.4)
      pitch(k, r.map(([s, d]) => [s, roofline - 0.12, -d]), deck)
      side(k, r[0], r[1], () => {
        plate(k, rect(0, head, w, high), [], stone)
        panels(k, 0, w, head, 4.32, 1.1, 3.2)
        panels(k, 0, from, 4.36, high, 0.86, 4)
        k.box(w / 2, 4.34, 0.04, w, 0.05, 0.05, joint)
        crown(k, 0, from)
      })
      colonnade(k, p, [2.7], 0, 2.9, { 1: 1.6 }, 0)
      const start: Vec2 = [2.9, 0]
      corner(k, p, start, r[1], 2, w, pane)
      corner(k, p, r[1], turn, 2, w, pane)
      newsagent(k, p, turn)
      lantern(k, [[from, 0], r[1], turn], [2, 2])
      wall(k, turn, r[2], base, head, brick)
      wall(k, r[1], r[2], head, top, brick)
      side(k, r[1], r[2], (q) => {
        panels(k, 0, 3.4, head, 4.32, 1.1, 3.4)
        crown(k, 3.4, q)
      })
      wall(k, r[2], r[3], base, top, brick, [
        { l: 1.8, r: 3.8, b: 5.3, t: 6.7, paint: light({ cols: 2, paint: mullion, jamb: brick, sill: stone, glass: aqua }) },
      ])
      side(k, r[2], r[3], (q) => crown(k, 0, q, 0.25))
      wall(k, r[3], r[0], base, top, brick)
    })
    return true
  },
}
export default model
