import { flatRoof } from '../regional/bandedWall'
import { onFront, opening, wall, type Bands } from '../regional/gwydirParts'
import { cycleStore } from '../regional/hardwickPlan'
import { coat } from '../regional/homeFinish'
import { frame, yellow } from './hardwickHouse'
import type { BuildingDetail } from './types'

// Darwin College’s sheltered cycle parking lies between Blocks A and B.
// Two white steel doors and an open slot below the canopy, visible on page 3.
// https://www.greatercambridgeplanning.org/media/0zhbwsaq/south-newnham-street-appraisal-area-a.pdf
const eaves = 2.49,
  roof = 3.177,
  metal = 'metal:#939da2'
export default {
  id: 'w1020857674',
  name: 'Hardwick House cycle store',
  partOf: 'w1020857676',
  view: [-588.43, 855.16, -578.14, 856.95, 1.91],
  wall: yellow,
  roof: '#514f4b',
  eaves,
  roofRise: roof - eaves,
  mass(k, building) {
    if (building.points.length !== 4) return false
    onFront(k, { ...building, points: cycleStore }, 0, (s) => {
      const [a, b, c, d] = s.ring
      const ops = [
        opening(1.284, 0.931, 0.081, 2.348, 0.137),
        opening(s.width - 0.548, 0.913, 0.081, 2.348, 0.137),
      ]
      const bands: Bands = [[roof, coat(yellow)]]
      wall(k, s, a, b, { tops: eaves, bands, ops }, (w) => {
        for (const [i, o] of ops.entries()) {
          const side = i ? 1 : -1
          k.box(o.x, 1.209, -0.076, o.w, 2.274, 0.089, '#e6e8e8')
          for (const j of [-1, 1]) k.box(o.x + (j * o.w) / 2, 1.212, 0.014, 0.055, 2.423, 0.114, metal)
          k.box(o.x, o.top + 0.029, 0.014, o.w, 0.058, 0.114, metal)
          k.box(o.x, 0.048, -0.01, o.w, 0.098, 0.117, '#373334')
          k.box(o.x + side * 0.34, 1.12, 0.015, 0.025, 0.301, 0.097, metal)
          k.box(o.x + side * (o.w / 2 + 0.067), 1.144, 0.035, 0.099, 0.137, 0.07, '#353131')
        }
        k.box(w / 2, eaves, -0.116, w, 0.077, 0.357, '#dfd3bf')
        for (const x of [1.05, w - 1.27]) k.box(x, 1.54, -0.662, 0.088, 3.08, 0.088, '#423c3d')
        k.box(w / 2, roof - 0.161, -0.076, w, 0.134, 0.168, frame)
        k.box(w / 2, roof - 0.041, -0.07, w, 0.118, 0.216, '#343035')
      })
      wall(k, s, c, d, { tops: roof, bands })
      // The adjoining gables close both sides in the district.
      if (k.scope === 'building') {
        wall(k, s, b, c, { tops: roof, bands })
        wall(k, s, d, a, { tops: roof, bands })
      }
      flatRoof(k, s.ring, roof, '#4f5657')
    })
    return true
  },
} satisfies BuildingDetail
