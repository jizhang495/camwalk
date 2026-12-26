import type { Vec2 } from '../../geo'
import { lodgeRed, lodgeTile } from '../regional/mastersLodgeParts'
import { stables } from '../regional/mastersStables'
import { pierced } from '../regional/selwynStone'
import { along } from '../regional/wallFrame'
import type { BuildingDetail } from './types'

const eave = 5.1,
  crown = 8.9
const half = (a: Vec2, b: Vec2): Vec2 => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]

/** The stable range towards the river. Its evidence is given in mastersStables.ts. */
export default {
  id: 'w965374921',
  name: "Master's Lodge Stables, second range",
  partOf: 'w158913946',
  view: [-68.6, -582.4, -80.2, -590.4, 3.4],
  wall: lodgeRed,
  roof: lodgeTile,
  eaves: eave,
  mass(k, site) {
    const p = site.points
    if (p.length !== 5) return false
    const base = k.scope === 'building' ? -0.12 : -0.6
    stables(
      k,
      [
        { a: p[0], b: p[1], dormer: 6.9, doors: [3], windows: [{ x: 6.9, lights: 2, sill: 1.1, head: 2.4 }] },
        { a: p[2], b: p[3], end: true, windows: [{ x: 3.05, lights: 2, sill: 4.7, head: 6.2 }] },
        { a: p[3], b: p[4], windows: [2, 7.6].map((x) => ({ x, lights: 2, sill: 1.4, head: 2.6 })) },
        {
          a: p[4],
          b: p[0],
          end: true,
          round: [3.45, 6.4],
          windows: [2, 4.9].map((x) => ({ x, lights: 2, sill: 1.2, head: 2.5 })),
        },
      ],
      base,
      eave,
      crown,
      [half(p[4], p[0]), half(p[2], p[3])]
    )
    along(k, p[1], p[2], (w) => pierced(k, 0, w, base, eave, lodgeRed))
    return true
  },
} satisfies BuildingDetail
