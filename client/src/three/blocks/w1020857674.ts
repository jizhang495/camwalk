import { flatRoof } from '../regional/bandedWall'
import { onFront, opening, wall } from '../regional/gwydirParts'
import { cycleStore } from '../regional/hardwickPlan'
import { courses as bands, frame, yellow } from './hardwickHouse'
import type { BuildingDetail } from './types'

// Darwin College’s sheltered cycle parking lies between Blocks A and B.
// John Sutton, 24 March 2024. The broad pale gate is in a blue-grey steel frame.
// https://www.geograph.org.uk/photo/7733679
const eaves = 3.177,
  metal = 'metal:#a0b6bb'
export default {
  id: 'w1020857674',
  name: 'Hardwick House cycle store',
  partOf: 'w1020857676',
  view: [-588.43, 855.16, -578.14, 856.95, 1.91],
  wall: yellow,
  roof: '#514f4b',
  eaves,
  roofRise: 0,
  mass(k, building) {
    if (building.points.length !== 4) return false
    onFront(k, { ...building, points: cycleStore }, 0, (s) => {
      const [a, b, c, d] = s.ring
      const gate = opening(s.width / 2, s.width - 0.556, 0.02, 2.41, 0.129)
      wall(k, s, a, b, { tops: eaves, bands, ops: [gate] }, (w) => {
        k.box(gate.x, 1.215, -0.109, gate.w, 2.39, 0.054, '#898980')
        const pitch = gate.w / 30
        for (let i = 0; i < 30; i++)
          k.box(gate.x + gate.w * ((i + 0.5) / 30 - 0.5), 1.22, -0.061, pitch - 0.012, 2.352, 0.084, '#e4dfcd')
        for (const side of [-1, 1]) {
          k.box(gate.x + (side * gate.w) / 2, 1.218, 0.023, 0.119, 2.438, 0.177, metal)
          k.box(gate.x + side * 0.083, 1.032, 0.046, 0.034, 0.341, 0.067, '#665950')
        }
        k.box(w - 0.138, 1.382, 0.057, 0.118, 0.216, 0.091, '#4f4f47')
        k.box(w / 2, 2.536, 0.227, w, 0.197, 0.623, frame)
        k.box(w / 2, 2.633, 0.242, w, 0.049, 0.672, '#52575d')
        k.box(w / 2, 2.864, 0.022, 0.524, 0.227, 0.057, metal)
        k.box(w / 2, eaves, -0.052, w, 0.117, 0.246, metal)
        k.box(w / 2, eaves + 0.102, -0.05, w, 0.097, 0.281, '#444d50')
      })
      wall(k, s, c, d, { tops: eaves, bands })
      // The adjoining gables close both sides in the district.
      if (k.scope === 'building') {
        wall(k, s, b, c, { tops: eaves, bands })
        wall(k, s, d, a, { tops: eaves, bands })
      }
      flatRoof(k, s.ring, eaves, '#4f5657')
    })
    return true
  },
} satisfies BuildingDetail
