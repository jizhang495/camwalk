import { ranges } from '../regional/girtonWaterhouse'
import { hole, pierced, quad } from '../regional/wychfieldParts'
import type { BuildingDetail } from './types'

// 2013, Allies and Morrison. Fixed lights and side louvres on Orchard Drive,
// external brise soleil and inset solar panels facing the court.
// https://www.ribaj.com/intelligence/ash-court-girton-college-cambridge/
export default {
  id: 'w273081498',
  name: 'Girton College Ash Court',
  partOf: 'w155223719',
  view: [-2343, -2845, -2338, -2822, 6],
  eaves: 10,
  roofRise: 3.3,
  mass(k, site) {
    const wall = 'brick:#b66147',
      metal = 'metal:#827568'
    return ranges(k, site, {
      eaves: 10,
      ridge: 13.3,
      bays: { 11: 1, 13: 2, 15: 2, 17: 2, 19: 3, 21: 5, 23: 1 },
      roofs: [
        [22, 6.84, 0, 0],
        [12, 11.3, 0, 0, 0, 2.46],
        [16, 11.36, 0, 0, 0, 2.46],
      ],
      side(k, f, base, i) {
        const court = i !== 22
        const count: Record<number, number> = { 12: 2, 14: 7, 16: 2, 18: 3, 22: 17, 24: 3 }
        const n = count[i]
        if (!n) return false
        const pitch = f.w / n,
          width = pitch * 0.71,
          apertures = []
        for (let floor = 0; floor < 3; floor++) {
          const low = 0.53 + floor * 3.25,
            high = low + 2.45
          for (let j = 0; j < n; j++) {
            const x = (j + 0.5 - n / 2) * pitch
            const pane = hole(x, width, low, high - low, 0.15)
            apertures.push(pane)
            const { l, r } = pane
            quad(k, l, r, low, high, -0.15, 'glass:#3c505b')
            k.box(x, low - 0.04, 0, width + 0.12, 0.08, 0.4, metal)
            for (const u of [l + 0.035, r - 0.035, r - width * 0.27])
              k.box(u, (low + high) / 2, -0.087, 0.071, high - low, 0.12, metal)
            if (!court) {
              quad(k, r - width * 0.27, r, low, high, -0.06, '#594838')
              for (let a = 0; a < 12; a++)
                quad(k, r - width * 0.27, r, low + 0.18 * a + 0.24, low + 0.18 * a + 0.31, 0.016, '#b2a086')
            } else {
              for (let a = 0; a < 4; a++)
                k.box(x, high - 0.03 - a * 0.18, 0.33, width + 0.3, 0.067, 0.53, metal, 0.24)
              for (const u of [l - 0.11, r + 0.11])
                k.box(u, (low + high) / 2, 0.35, 0.068, high - low, 0.07, metal)
            }
          }
        }
        pierced(k, [-f.w / 2, f.w / 2], [base, 10], apertures, wall)
        if (i === 22) {
          const angle = Math.atan2(3.3, 3.42)
          for (let j = 0; j < 33; j++) {
            const x = (j - 16) * 1.75
            if ((x > 13 && x < 24) || (x < -6 && x > -15)) continue
            k.box(x, 11.71, -5.2, 1.71, 0.084, 4.37, 'glass:#334450', -angle)
          }
        }
        return true
      },
    })
  },
} satisfies BuildingDetail
