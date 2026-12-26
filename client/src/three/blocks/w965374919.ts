import type { Vec2 } from '../../geo'
import { lodgeRed, lodgeTile } from '../regional/mastersLodgeParts'
import { stables } from '../regional/mastersStables'
import { pierced } from '../regional/selwynStone'
import { along } from '../regional/wallFrame'
import type { BuildingDetail } from './types'

const eave = 5,
  crown = 8.6
const half = (a: Vec2, b: Vec2): Vec2 => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]

/** The stable range nearer to Bridge Street. Its evidence is given in mastersStables.ts. */
export default {
  id: 'w965374919',
  name: "Master's Lodge Stables",
  partOf: 'w158913946',
  view: [-60, -588, -70.8, -593.6, 3.4],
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
        { a: p[0], b: p[1], end: true, windows: [{ x: 2.85, lights: 2, sill: 4.6, head: 6.1 }] },
        {
          a: p[1],
          b: p[2],
          round: [1.8, 3.35],
          dormer: 4.8,
          doors: [8],
          windows: [{ x: 4.8, lights: 2, sill: 1.1, head: 2.4 }],
        },
        { a: p[2], b: p[3], end: true, windows: [{ x: 3.2, lights: 2, sill: 4.6, head: 6.1 }] },
        { a: p[3], b: p[4], windows: [2, 7.6].map((x) => ({ x, lights: 2, sill: 1.4, head: 2.6 })) },
      ],
      base,
      eave,
      crown,
      [half(p[0], p[1]), half(p[2], p[3])]
    )
    along(k, p[4], p[0], (w) => pierced(k, 0, w, base, eave, lodgeRed))
    return true
  },
} satisfies BuildingDetail
