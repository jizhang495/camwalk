import type { Vec2 } from '../../geo'
import { coat, sheet } from '../regional/homeFinish'
import { onFront, opening, pitch, ridge, verge, wall, type Bands } from '../regional/gwydirParts'
import { brick, leadGrey, stone } from '../regional/newParkHouses'
import type { BuildingDetail } from './types'

// Garage court behind the 1996 houses of New Park Street and Portugal Street. No photograph was found.
// The length, the low pitched roof and its ridge at 3.9 m come from the map and the height survey. The
// six doors, the brick and the roof are estimates that follow the houses beside them.
const eaves = 2.35,
  rise = 1.55
const bricks: Bands = [[99, brick]]
const slates = coat('slate:#5f646b')
const model: BuildingDetail = {
  id: 'w356499923',
  name: 'Garage court, Portugal Street',
  tenantUnverified: true,
  view: [108.4, -716.6, 103.4, -720.2, 1.4],
  mass(k, site) {
    onFront(k, site, 0, (s) => {
      const w = s.width,
        d = Math.max(...s.ring.map(([, z]) => -z)),
        bay = w / 6
      const ops = Array.from({ length: 6 }, (_, i) => opening((i + 0.5) * bay, 2.2, 0.03, 2.05, 0.14))
      wall(k, s, [0, 0], [w, 0], { tops: eaves, bands: bricks, ops }, () => {
        for (const [i, o] of ops.entries()) {
          const [l, r] = [o.x - o.w / 2, o.x + o.w / 2]
          sheet(k, l, r, o.low, o.top, -0.13, '#2a2b2c')
          k.box(
            o.x,
            (o.low + o.top) / 2,
            -0.1,
            o.w - 0.1,
            o.top - o.low - 0.05,
            0.05,
            i % 3 === 1 ? '#d5d3c9' : '#dfddd4'
          )
          // Upright ribs of a pressed steel door, with its handle.
          for (let j = 1; j < 14; j++)
            k.box(l + (j * o.w) / 14, o.top / 2, -0.07, 0.035, o.top - 0.2, 0.016, '#c9c7bd')
          k.box(o.x, 0.86, -0.05, 0.13, 0.05, 0.05, '#5c5f61')
          k.box(o.x, o.top + 0.09, -0.02, o.w + 0.3, 0.18, 0.06, stone)
        }
      })
      wall(k, s, [w, -d], [0, -d], { tops: eaves, bands: bricks })
      const tops: Vec2[] = [
        [0, eaves],
        [d / 2, eaves + rise],
        [d, eaves],
      ]
      wall(k, s, [w, 0], [w, -d], { tops, bands: bricks }, () => verge(k, tops, 0.04, leadGrey, 0.14))
      wall(k, s, [0, -d], [0, 0], { tops, bands: bricks }, () => verge(k, tops, 0.04, leadGrey, 0.14))
      for (const [p, q] of [
        [
          [0, 0],
          [w, 0],
        ],
        [
          [w, -d],
          [0, -d],
        ],
      ] as [Vec2, Vec2][])
        pitch(k, s, p, q, {
          eaves,
          run: d / 2,
          rise,
          out: 0.22,
          ends: [0.08, 0.08],
          paint: slates,
          trim: '#4b4f54',
          gutter: leadGrey,
        })
      ridge(k, [-0.08, eaves + rise, -d / 2], [w + 0.08, eaves + rise, -d / 2])
    })
    return true
  },
}
export default model
