import {
  buffPot,
  door,
  eavesGutter,
  house,
  iron,
  pierced,
  redPot,
  sash,
  scanOf,
  stack,
} from '../regional/johnStreetParts'
import { leanTo, rearSash } from '../regional/johnStreetRow'
import { axes } from '../regional/quaysidePlan'
import { downpipe } from '../regional/quaysideParts'
import { slate } from '../regional/tramYardParts'
import type { BuildingDetail } from './types'

// 17 John Street, between the villa and the Old Stables. No photograph shows its front, so
// the openings follow the other gault houses of the street: a door and a sash under two
// sashes. The height survey of 2019 has the ridge along the street and a low part behind.
const eaves = 6.5,
  ridge = 9,
  brick = 'gault:#a89b7c',
  deep = 7.6
const model: BuildingDetail = {
  id: 'w171282504',
  name: '17 John Street',
  view: [1007.1, -82.5, 1004.6, -76, 3.8],
  wall: scanOf(brick),
  roof: scanOf(slate),
  eaves,
  mass(k, site) {
    const p = site.points
    if (p.length !== 4) return false
    const f = axes(p[1], p[2]),
      w = f.w
    house(k, site, f, [0, 0, w, deep], { eaves, ridge, ends: 0.05 }, (side, { ring, ground, w: wide }) => {
      if (side === 'front') {
        const foot = ground(1.25) + 0.12
        pierced(k, ring, brick, [
          door(1.25, foot, 0.92, 2.8 - foot, '#2f4038', { light: 0.42, stone: 0.34 }),
          sash(4.5, 0.95, 1.15, 1.85, { stone: 0.34 }),
          sash(1.4, 3.95, 1, 1.75, { stone: 0.34 }),
          sash(4.5, 3.95, 1.05, 1.75, { stone: 0.34 }),
        ])
        downpipe(k, wide - 0.14, ground(wide - 0.2), eaves - 0.12, iron, 0.08)
        eavesGutter(k, [-0.02, wide + 0.02], eaves)
      } else if (side === 'rear') {
        pierced(k, ring, brick, [rearSash(1.9, 4, 0.95, 1.6), rearSash(4.8, 4, 0.95, 1.6)])
        eavesGutter(k, [-0.02, wide + 0.02], eaves)
      } else pierced(k, ring, brick, [])
    })
    leanTo(k, site, f, [0.05, w - 0.05], [deep, 10.08], [3.5, 2.5], brick, [
      rearSash(1.9, 0.9, 1.5, 1.3),
      rearSash(4.9, 0.3, 1, 2),
    ])
    stack(k, f, [0.44, deep / 2], [7.8, 10.1], [0.76, 1.3], 'gault:#94886c', [redPot, buffPot, redPot], 3)
    return true
  },
}
export default model
