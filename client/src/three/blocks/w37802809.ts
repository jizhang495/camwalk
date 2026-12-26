import type { Vec2 } from '../../geo'
import { onEdge } from '../regional/gwydirParts'
import {
  aerial,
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
  type Dormer,
} from '../regional/sturtonYardParts'
import { yardGround, yardSeats } from '../regional/sturtonYardGround'
import { boardedFence, leanEnd, leanTo, wing } from '../regional/sturtonYardWings'
import { stores } from '../regional/sturtonYardPlan'
import type { BuildingDetail } from './types'

// West range of The Courtyard, north part: two storeys of white painted brick
// under new slates, with a small blind dormer, and in front of it the tiled
// lean-to with its northern wing. Seen in the letting brochures named in
// sturtonYardParts.ts. The outer side is known only from the floor plan.
const from = 7.4,
  to = 15.3
const blind: Dormer = { at: 11.85, half: 0.66, reach: 0.95, apex: 6.1, foot: 5.3, tile: newSlate, boarded: 5.3 }

const model: BuildingDetail = {
  id: 'w37802809',
  name: 'The Courtyard, Sturton Street',
  aliases: ['The Courtyard, 11 to 19 Sturton Street'],
  tenantUnverified: true,
  view: [1552.5, 260.5, 1543.9, 255.8, 2.6],
  mass(k, building) {
    inYard(k, building, (s) => {
      const open = run('east', 5.5, from, 8.85)
      front(k, s, open, { eaves: west.eaves, items: [windowAt(7.72, 8.62, 1.05, 2.25)] })
      const above = run('east', 5.5, 8.85, to)
      front(k, s, above, { eaves: west.eaves, rise: west.rise, dormers: [blind], base: 4 })
      const inner = run('east', 5.5, from, to)
      onEdge(k, inner.p, inner.q, () => {
        for (const v of [8.75, 14.45]) skylight(k, inner.x(v), 1.3, west)
      })
      const back = run('west', 0, from, to)
      front(k, s, back, {
        eaves: west.eaves,
        coats: [outer],
        items: [windowAt(9.3, 10.5, 1.2, 2.3)],
      })
      onEdge(k, back.p, back.q, () => skylight(k, back.x(11.65), 1.3, west))
      slates(k, s, inner, west, newSlate, { gaps: [blind] })
      slates(k, s, back, west, newSlate)
      const top = west.eaves + west.rise * west.span
      ridgeLine(k, [2.75, from], [2.75, to], top, '#5b5f66')
      aerial(k, 2.3, 9.6, top - 0.3, top + 1.15)

      leanTo(k, s, {
        from: 8.85,
        to,
        gaps: [{ at: 11.56, half: 1.41 }],
        lights: [10.5, 13.9],
        items: [yardDoor(13.38, 14.68, 2.06, { hinge: -1, side: 0.38 })],
        fittings: (x, [a]) => {
          if (a < 12) return
          const low = outside(s, run('east', 9.05, 12.97, to), 14)
          letterBox(k, x(14.95), low + 1.12)
          k.box(x(13.85), 2.34, 0.05, 0.28, 0.08, 0.09, '#eceeed')
          k.box(x(13.12), low + 0.72, 0.06, 0.12, 0.7, 0.11, '#eceeed')
        },
      })
      leanEnd(k, s, 'north', [windowAt(7.3, 8.5, 1.1, 2.1)])
      wing(k, s, {
        from: 10.15,
        to: 12.97,
        panes: [
          [10.62, 11.19],
          [11.83, 12.4],
        ],
        vents: [11.32, 11.72],
        pipe: 12.88,
      })
      // Boarded store in the corner by the stair.
      const { u, v } = stores[0]
      const ring: Vec2[] = [
        [9.3, 8.85],
        [u[0], v[0]],
        [u[1], v[0]],
        [u[1], v[1]],
      ]
      for (let i = 1; i < ring.length; i++) boardedFence(k, s, ring[i], ring[i - 1])
      if (k.scope === 'district') yardSeats(k, s)
    })
    if (k.scope === 'district') yardGround(k)
    return true
  },
}
export default model
