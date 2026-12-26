import { pitchedCap } from '../regional/housing'
import { yardWalls } from './grangeYard'
import type { BuildingDetail } from './types'

// The skew building just short of the path to the courts. EA surface
// returns rise on both sides of a crest parallel to edges 1 and 3.
const eaves = 2.59,
  roofRise = 1.26
const wall = 'stock:#e4cea6',
  roof = 'slate:#858b8e'
export default {
  id: 'w133762436',
  name: 'Gabled outbuilding by the Grange Road tennis courts',
  partOf: 'w117934924',
  view: [-746, -125.7, -736.7, -127.95, 1.86],
  eaves,
  roofRise,
  wall,
  roof,
  mass(k, site) {
    if (!pitchedCap(k, site, 3, eaves, roofRise, wall, roof, true)) return false
    yardWalls(
      k,
      site,
      eaves,
      wall,
      {
        0: [{ kind: 'vent', x: 0, w: 0.78, h: 0.35, sill: 1.78 }],
        1: [{ kind: 'light', x: 0.83, w: 1.72, h: 0.84, sill: 1.27 }],
        2: [
          { kind: 'boards', x: -0.96, w: 1.15, h: 2.12, paint: '#465950' },
          { kind: 'light', x: 1.02, w: 1.39, h: 1.12, sill: 0.97 },
        ],
      },
      [1, 3]
    )
    return true
  },
} satisfies BuildingDetail
