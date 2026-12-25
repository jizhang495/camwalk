import { onEdge } from '../regional/gwydirParts'
import {
  casements,
  front,
  inYard,
  newSlate,
  north,
  outer,
  outside,
  plainDoor,
  ridgeLine,
  run,
  skylight,
  slates,
  west,
  type Run,
} from '../regional/sturtonYardParts'
import { chamfer } from '../regional/sturtonYardPlan'
import type { BuildingDetail } from './types'

// The corner of the two painted ranges round The Courtyard. A short wall cuts
// across the inner corner under its own gable, with a loft window over a plain
// door. New dark slates on both slopes. Seen in the letting brochures named in
// sturtonYardParts.ts. The outer sides are not on a photograph.
const model: BuildingDetail = {
  id: 'w37802810',
  name: 'The Courtyard, north-west corner',
  partOf: 'w37802809',
  tenantUnverified: true,
  view: [1547.6, 258.2, 1538.6, 248.4, 3.4],
  mass(k, building) {
    inYard(k, building, (s) => {
      front(k, s, run('north', 0, 0, 6.78), { eaves: north.eaves, coats: [outer] })
      front(k, s, run('west', 0, 0, 7.4), { eaves: west.eaves, coats: [outer] })
      const inner = run('east', 5.5, 6.6, 7.4)
      front(k, s, inner, { eaves: west.eaves })

      const [p, q] = chamfer
      const w = Math.hypot(q[0] - p[0], q[1] - p[1])
      const cut: Run = { side: 'east', line: 0, from: 0, to: w, p, q, x: (at) => at }
      const door = plainDoor(w / 2 - 0.5, w / 2 + 0.5, 2.35, '#34424b')
      front(k, s, cut, {
        eaves: north.eaves,
        // Sloping mean of the two main roofs behind the ends of this wall.
        rise: 0.58,
        items: [
          { ...door, low: outside(s, inner, 6.7) + 0.03 },
          {
            from: w / 2 - 0.48,
            to: w / 2 + 0.48,
            low: 3.58,
            top: 4.92,
            deep: 0.08,
            paint: (kit, o) => {
              casements(kit, o, { parts: 1, bar: 4.27, frame: '#1f2529' })
              kit.box(o.x, o.low - 0.045, 0.01, o.w + 0.14, 0.09, 0.12, '#e4e7e6')
            },
          },
        ],
        dormers: [
          { at: w / 2, half: w / 2, reach: 1.12, apex: 6.5, foot: 5.32, out: 0.3, tile: newSlate, bury: 0.8 },
        ],
      })

      slates(k, s, run('south', 5.05, 6.75, 6.78), north, newSlate, {
        ring: [
          [5.5, 0],
          [6.78, 0],
          [6.78, north.span],
          [2.75, north.span],
        ],
      })
      slates(k, s, run('north', 0, 0, 6.78), north, newSlate, {
        ends: [0.18, 0],
        ring: [
          [0, 0],
          [6.78, 0],
          [6.78, north.span],
          [2.75, north.span],
        ],
      })
      slates(k, s, run('east', 5.5, 6.6, 7.4), west, newSlate, {
        ring: [
          [5.05, 0],
          [7.4, 0],
          [7.4, west.span],
          [2.5, west.span],
        ],
      })
      slates(k, s, run('west', 0, 0, 7.4), west, newSlate, {
        ends: [0.16, 0],
        ring: [
          [0, 0],
          [7.4, 0],
          [7.4, west.span],
          [2.5, west.span],
        ],
      })
      const top = north.eaves + north.rise * north.span
      ridgeLine(k, [2.75, 2.5], [6.78, 2.5], top, '#5b5f66')
      ridgeLine(k, [2.75, 2.5], [2.75, 7.4], top, '#5b5f66')
      k.rod(-0.17, north.eaves - 0.1, -0.15, 2.75, top, 2.5, 0.08, '#5b5f66', 6)
      const back = run('north', 0, 0, 6.78)
      onEdge(k, back.p, back.q, () => skylight(k, back.x(4.3), 1.2, north))
    })
    return true
  },
}
export default model
