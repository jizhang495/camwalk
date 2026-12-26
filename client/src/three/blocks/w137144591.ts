import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { block, ground, on, slope, wall } from '../regional/defrevilleParts'
import { glassShade, mottled, shop, sited, tiles, warm, yardLook } from '../regional/napierParts'
import { court, posts } from '../regional/napierPlan'
import { wallIvy } from '../regional/wallIvy'
import type { BuildingDetail } from './types'

// Cobble Yard: low pantiled shops round a paved court between Napier Street and Wellington Street.
//
// Seen: https://www.geograph.org.uk/photo/744036 (30 March 2008), the corner shop from the forecourt.
// https://www.geograph.org.uk/photo/2126453 (April 2007), the same corner with its ivy.
// https://www.geograph.org.uk/photo/8401511 (September 2025), the tall east wall and the south gable.
// Measured: every roof plane in the Environment Agency 1 m survey of 11 December 2019.
// Estimates: the shopfronts inside the court. The Post Office of 2008 has left the corner, so no
// tenant is named.
const eave = 2.9,
  pitch = 0.46,
  rise = 0.36,
  top = 5.07
const black = '#262321',
  board = '#2c2825'
/** Roofs that fall west and south, and the one of the east range that falls west. */
const west = (v: number) => eave + pitch * v,
  south = (u: number) => eave + pitch * (8.5 - u),
  east = (v: number) => eave + rise * (v - 13.3)
const ridgeU = 8.5 - (top - eave) / pitch,
  valley = 13.3 + (top - eave) / rise
const over = 0.62

function roofs(k: Kit) {
  const out = 8.5 + over,
    front = -over,
    back = 4.55
  // The hip runs up from the corner of the forecourt.
  slope(k, [[-0.15, west(front), over], [out, west(front), over], [ridgeU, west(back), -back], [-0.15, west(back), -back]], tiles) // prettier-ignore
  slope(k, [[out, south(out), over], [out, south(out), -13.3 + over], [ridgeU, top, -valley], [ridgeU, top, -back]], tiles) // prettier-ignore
  slope(k, [[ridgeU, top, -back], [ridgeU, top, -19.1], [2.95, 4.4, -19.1], [2.95, 4.4, -back]], tiles) // prettier-ignore
  slope(k, [[out, east(13.3 - over), -13.3 + over], [25.5, east(13.3 - over), -13.3 + over], [25.5, east(19), -19], [ridgeU, east(19), -19]], tiles) // prettier-ignore
  // Boarded soffits and black gutters.
  const low = west(front)
  const eaves = (a: Vec2, b: Vec2) =>
    on(k, a, b, (w) => {
      k.box(w / 2, low - 0.02, -over / 2, w, 0.03, over, board)
      k.box(w / 2, low + 0.0, 0.05, w, 0.1, 0.11, black)
    })
  eaves([0, front], [out, front])
  eaves([out, front], [out, 13.3 - over])
  eaves([out, 13.3 - over], [25.4, 13.3 - over])
  // Hip and ridge tiles, and the lead of the valley.
  const line = (a: [number, number, number], b: [number, number, number], r: number, tint: string) => k.rod(...a, ...b, r, tint, 6) // prettier-ignore
  line([out, west(front) + 0.03, over], [ridgeU, top + 0.02, -back], 0.1, '#7d5a45')
  line([ridgeU, top + 0.02, -back], [ridgeU, top + 0.02, -19], 0.1, '#7d5a45')
  line([out, low + 0.02, -13.3 + over], [ridgeU, top, -valley], 0.07, '#7c8286')
}

/** Climber over the corner of the shop, as in both photographs. */
const ivy = (k: Kit, seed: number, x0: number, x1: number, y0: number, y1: number) =>
  wallIvy(k, seed, [[x0, y0], [x1, y0 + 0.1], [x1 - 0.04, y1], [x0 + 0.05, y1 - 0.08]], '#6f8a4c', { size: 0.34, each: 3 }) // prettier-ignore

function walls(k: Kit) {
  const look = yardLook
  wall(k, [0, 0], [8.5, 0], eave, look, {
    more: () => {
      shop(k, 4.35, 1.9, 5)
      // The former recessed entrance, cream inside.
      k.box(7.0, 1.2, 0.01, 1.0, 2.3, 0.05, '#ddd6c1')
      k.box(7.05, 1.05, 0.05, 0.82, 2.0, 0.05, '#4b4038')
      k.box(7.05, 1.35, 0.08, 0.56, 1.1, 0.02, glassShade)
      ivy(k, 3, 5.4, 6.5, 0.4, 2.75)
      ivy(k, 5, 7.55, 8.52, 0.35, 2.75)
    },
  })
  // South side to the path through the court.
  wall(k, [8.5, 0], [8.5, 13.3], eave, look, {
    more: () => {
      ivy(k, 8, 0, 1.15, 0.35, 2.75)
      shop(k, 2.6, 2.6)
      shop(k, 6.9, 3.6)
      shop(k, 11, 3.0)
    },
  })
  wall(k, [8.5, 13.3], [25.3, 13.3], eave, look, {
    more: () => {
      shop(k, 2.3, 2.8)
      shop(k, 6.0, 3.0)
    },
  })
  // South gable to the car park, with the brick band of the photograph.
  wall(k, [25.3, 13.3], [25.3, 19.1], [[0, eave], [5.8, 5.2]], look, {
    more: () => {
      k.box(1.0, 1.05, 0.01, 1.05, 2.1, 0.08, '#e4e1d8')
      k.box(1.0, 1.0, 0.05, 0.86, 1.95, 0.05, '#59666b')
      k.box(2.6, 1.55, 0.02, 0.6, 1.0, 0.04, '#e4e1d8')
      k.rod(5.7, 0, 0.12, 5.7, 4.4, 0.12, 0.05, '#7f8486', 8)
      k.box(5.7, 4.42, 0.4, 0.2, 0.09, 0.6, '#7f8486')
    },
  }) // prettier-ignore
  wall(k, [25.3, 19.1], [3, 19.1], 5.3, look, {
    more: (w) => {
      k.box(w / 2, 5.34, -0.06, w + 0.1, 0.09, 0.34, '#4d5154')
      // Two cooling units on brackets.
      for (const x of [5.2, 7.6]) {
        k.box(x, 2.6, 0.24, 0.85, 0.62, 0.36, '#dcdcd6')
        k.cyl(x - 0.1, 2.6, 0.43, 0.22, 0.22, 0.02, '#8b8f8f', 14, Math.PI / 2)
      }
    },
  })
  // North side to Tredgold Lane.
  wall(k, [3, 19.1], [3, 4.8], 4.4, look)
  wall(k, [3, 4.8], [0, 4.8], 4.6, look)
  wall(k, [0, 4.8], [0, 0], [[0, west(4.8)], [4.8, eave]], look) // prettier-ignore
  // The tall brick wall behind the corner shop.
  block(k, [0, 4.3], [4.45, 4.78], [0, 5.65], mottled)
  k.box(2.15, 5.68, -4.62, 4.42, 0.08, 0.45, warm.tint)
}

const slabs = 'pavement:#c9c2b0'
/** Concrete slabs of the forecourt and the court. */
function yard(k: Kit) {
  ground(k, [[0, -14.6], [16.5, -14.6], [16.5, 0], [0, 0]], slabs) // prettier-ignore
  ground(k, [[8.5, 0], [16.4, 0], [16, 13.3], [8.5, 13.3]], slabs) // prettier-ignore
  for (const [u, v] of posts) {
    k.box(u, 1.36, -v, 0.13, 2.72, 0.13, black)
    k.box(u, 0.1, -v, 0.2, 0.2, 0.2, warm.tint)
  }
}

export default {
  id: court.id,
  name: 'Cobble Yard',
  view: [1136.5, -404.5, 1147.2, -410.5, 2],
  eaves: eave,
  roofRise: top - eave,
  mass: (k) => {
    sited(k, court, () => {
      yard(k)
      walls(k)
      roofs(k)
    })
    return true
  },
} satisfies BuildingDetail
