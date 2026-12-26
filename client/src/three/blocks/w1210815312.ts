import type { BuildingDetail } from './types'
import { casement, courtDoor } from './dolbyCourt'
import { archedHead, limestone, rainpipe } from './millLaneJoinery'
import { buff, cartEntrance, dormer, mansard, parapet, yardSash } from './millersYard'

// The original cart opening sits just east of centre on this parcel.
// The retained front terminates in a raised segmental brick pediment.
// https://www.greatercambridgeplanning.org/media/fe1ii40k/mill-lane-historic-environment-analysis.pdf#page=45
// https://www.pricemyers.com/projects/mill-lane-pembroke-college-225
// https://www.haworthtompkins.com/work/pembroke-college-cambridge
const level = 0.0023

export default {
  id: 'w1210815312',
  name: 'Miller’s Yard pediment',
  view: [-47.43, 259.45, -52.09, 267.289, 4.85],
  eaves: 8.57 + level,
  roofRise: 0,
  roof: 'metal:#6d5d4e',
  wall: buff,
  facade(k, { z, w }) {
    k.at(0, level, 0, 0, () => {
      if (z < 269) {
        parapet(k, w)
        const x = -1.866
        k.box(x, 6.173, 0.031, 3.717, 4.817, 0.147, buff)
        k.at(0, 0, 0.102, 0, () => {
          yardSash(k, x, true)
          k.box(x, 7.842, 0.053, 3.929, 0.141, 0.2, limestone)
          archedHead(k, x, 8.508, 3.463, 1.044, 0.143, 'stock:#bdab8d', buff, 0.034)
          k.box(x, 8.763, 0.086, 0.329, 0.701, 0.112, 'stock:#c7b695')
          k.box(x, 9.143, 0.109, 0.454, 0.135, 0.148, limestone)
        })
        cartEntrance(k, x, 2.927, false)
        for (const x of [0.874, 2.922]) yardSash(k, x, true)
        for (const x of [0.981, 2.979]) yardSash(k, x, false)
        rainpipe(k, 0.211, 7.803)
        dormer(k, -2.036, 2.107)
        dormer(k, 1.633, 2.107)
      } else if (z > 277) {
        // A single stair door and paired window to the west gallery.
        courtDoor(k, -0.823, 1.591)
        casement(k, -2.648, 5.669, 1.728, 2.144, false)
        casement(k, 1.464, 5.669, 1.728, 2.144, false)
        dormer(k, -1.736, 2.072)
        dormer(k, 1.763, 2.072)
      }
    })
    return true
  },
  extra(k, { points: p }) {
    mansard(k, p[0], p[1], p[2], p[3], level)
  },
} satisfies BuildingDetail
