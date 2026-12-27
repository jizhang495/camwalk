import type { Kit } from '../kit'
import { deck, onWall } from '../regional/matthewSchoolParts'
import { along } from '../regional/wallFrame'
import type { BuildingDetail } from './types'
import { doubleDoor, panel } from './aruCourt'
import { buff, casement, edge, pair, pipe, skin } from './aruPeterTaylor'

// Detached northern range on the September 2019 campus plan. The 5.8–7 m
// survey interval suggests two floors. The palette and openings are estimates
// from the photographed larger range opposite, not a survey of this wing.
const top = 5.8

function lobby(k: Kit, x: number, y: number) {
  doubleDoor(k, x, y, 1.68, edge)
  for (const s of [-1, 1]) {
    k.box(x + s * 1.16, y + 1.24, 0.041, 0.55, 2.27, 0.086, edge)
    panel(k, x + s * 1.16, y + 0.31, 0.096, 0.48, 1.99, 'glass:#505958')
  }
  k.box(x, y + 2.528, 0.392, 3.49, 0.117, 0.964, edge)
  for (const s of [-1, 1])
    k.rod(x + s * 1.29, y + 2.59, 0.78, x + s * 1.29, y + 2.85, 0.027, 0.025, 'metal:#abadb1', 6)
}

export default {
  id: 'w135077626',
  name: 'Peter Taylor House, north range',
  partOf: 'w135077619',
  view: [1267.37, 58.603, 1254.096, 51.923, 2.61],
  eaves: top,
  roofRise: 0,
  wall: buff,
  roof: 'matte:#777475',
  mass(k, site) {
    const p = site.points
    deck(k, p, top - 0.07, 'matte:#777475')
    // The angled end looks across the inside of the bend.
    const centres = [
      [2.27, 7.02, 12.06, 15.59],
      [2.44, 6.88, 11.38],
      [3.34],
      [2.09, 6.25],
      [1.94, 5.28],
      [2.45],
      [3.6],
      [2.44, 7.38, 12.32, 17.24, 22.18],
      [3.09, 8.75, 14.24, 19.59],
      [2.84],
    ]
    p.forEach((a, i) =>
      onWall(k, site, a, p[(i + 1) % p.length], (w, base, ground) => {
        skin(k, w, base, top, top)
        k.box(w / 2, 2.882, 0.047, w, 0.083, 0.128, 'metal:#77767a')
        k.box(w / 2, top - 0.17, 0.032, w, 0.125, 0.21, 'metal:#68646a')
        for (const [j, x] of centres[i].entries()) {
          const n = 3 * i + j
          const wide = i === 1 || i === 7 || i === 8 || (i === 0 && j < 3)
          if (i === 0 && j === 1) lobby(k, x, ground(x))
          else if (i === 3 && j === 0) doubleDoor(k, x, ground(x), 1.47, edge)
          else if (wide) {
            for (const s of [-1, 1]) casement(k, x + s * 0.839, 0.864, n + s + 1, 1.175)
          } else casement(k, x, 0.93, n, 1.38)
          if (wide || i === 6) pair(k, x, 3.75, n + 2)
          else casement(k, x, 3.75, n + 5)
        }
        if ([0, 1, 4, 7, 8].includes(i)) pipe(k, i === 0 ? 0.34 : w - 0.296, base, top - 0.14)
      })
    )
    // A low upstand over the elbow accounts for the high returns.
    along(k, p[7], p[8], () => {
      k.box(18.8, 6.28, -3.18, 4.57, 1.16, 3.87, 'metal:#797b7c')
      k.box(18.8, 6.92, -3.18, 4.77, 0.16, 4.02, edge)
      k.box(18.8, 6.28, -1.232, 2.79, 0.65, 0.06, 'metal:#4f555e')
    })
    return true
  },
} satisfies BuildingDetail
