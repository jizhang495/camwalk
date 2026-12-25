import type { Vec2 } from '../../geo'
import { onEdge } from '../regional/gwydirParts'
import {
  front,
  inYard,
  letterBox,
  newSlate,
  outer,
  outside,
  ridgeLine,
  run,
  skylight,
  slates,
  west,
  windowAt,
  yardDoor,
} from '../regional/sturtonYardParts'
import { boardedFence, leanEnd, leanTo, wing } from '../regional/sturtonYardWings'
import { stores } from '../regional/sturtonYardPlan'
import type { BuildingDetail } from './types'

// West range of The Courtyard, middle part: the second half of the tiled
// lean-to with its double glass door and the southern wing, and the slated
// range behind them. Seen in the letting brochures named in sturtonYardParts.ts.
const from = 15.3,
  to = 21.5
const model: BuildingDetail = {
  id: 'w37802808',
  name: 'The Courtyard, west range with the south wing',
  partOf: 'w37802809',
  tenantUnverified: true,
  view: [1550.8, 266.5, 1542.9, 261.9, 2.2],
  mass(k, building) {
    inYard(k, building, (s) => {
      const inner = run('east', 5.5, from, to),
        back = run('west', 0, from, to)
      front(k, s, inner, { eaves: west.eaves, base: 4 })
      front(k, s, back, { eaves: west.eaves, coats: [outer] })
      onEdge(k, inner.p, inner.q, () => skylight(k, inner.x(17.25), 1.3, west))
      onEdge(k, back.p, back.q, () => skylight(k, back.x(20.05), 1.3, west))
      slates(k, s, inner, west, newSlate)
      slates(k, s, back, west, newSlate)
      ridgeLine(k, [2.75, from], [2.75, to], west.eaves + west.rise * west.span, '#5b5f66')

      leanTo(k, s, {
        from,
        to: 21.55,
        gaps: [{ at: 19.07, half: 1.47 }],
        lights: [17.2, 20.6],
        items: [yardDoor(15.65, 17.1, 2.06, { hinge: 1, side: 0.42 })],
        fittings: (x, [a]) => {
          if (a > 16) return
          const low = outside(s, run('east', 9.05, from, 17.6), 16)
          letterBox(k, x(15.42), low + 1.12)
          k.box(x(16.25), 2.4, 0.06, 0.12, 0.2, 0.1, '#5a5f60')
          k.cyl(x(17.02), 2.38, 0.05, 0.17, 0.17, 0.07, '#e0a92a', 6, Math.PI / 2)
        },
      })
      leanEnd(k, s, 'south', [windowAt(5.75, 6.65, 1.05, 2.3), windowAt(7.2, 8.4, 1.05, 2.3)])
      wing(k, s, {
        from: 17.6,
        to: 20.54,
        panes: [
          [18.14, 18.78],
          [19.4, 20.03],
        ],
        vents: [18.45, 19.72],
        pipe: 17.7,
      })
      const { u, v } = stores[1]
      const ring: Vec2[] = [
        [u[1], v[0]],
        [u[1], v[1]],
        [u[0], v[1]],
        [u[0], 21.55],
      ]
      for (let i = 1; i < ring.length; i++) boardedFence(k, s, ring[i], ring[i - 1])
    })
    return true
  },
}
export default model
