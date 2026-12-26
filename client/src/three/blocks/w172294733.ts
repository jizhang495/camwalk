import { yawOf } from '../streetPlan'
import type { BuildingDetail } from './types'

// Old Swiss, north side. The entrance looks across Cherry Hinton Road.
// The 2025 photographs show a projecting charcoal upper floor, the brick
// lettering band, warm-coloured reveals and the reinstated pale chimney.
// Use the service-side roof for the stack. Its precise location is unknown.
export default {
  id: 'w172294733',
  name: 'Old Swiss',
  aliases: ['Swiss Laundry', 'Old Swiss Laundry'],
  view: [1802.8, 1759, 1805.2, 1749.85, 4.92],
  extra(k, { points: p }) {
    k.at(p[17][0], 0, p[17][1], yawOf(p[17], p[0]), () => {
      const iron = 'metal:#373b3d'
      const copper = 'metal:#b97143'
      k.box(9.22, 3.18, 0.63, 18.45, 0.145, 1.35, iron)
      k.box(9.22, 3.78, 0.11, 18.43, 1.08, 0.28, 'brick:#a66348')
      k.sign(9.22, 3.79, 0.26, 5.75, 0.7, 'OLD SWISS', 'transparent', '#f4ead7', 0, {
        font: 'Arial,sans-serif',
        weight: 600,
        tracking: 0.1,
      })
      for (const x of [1.54, 4.61, 10.74, 13.81, 16.89]) {
        const wide = x < 2 || (x > 10 && x < 11) || x > 16 ? 2.21 : 1.45
        for (const s of [-1, 1]) k.box(x + (s * wide) / 2, 5.48, 0.077, 0.123, 2.21, 0.23, copper)
        for (const y of [4.37, 6.57]) k.box(x, y, 0.077, wide + 0.13, 0.108, 0.23, copper)
      }
      for (let i = 0; i <= 6; i++) k.box(i * 3.066, 1.54, 0.098, 0.115, 3.14, 0.146, iron)
      // Circular flue and corbelled head, set back on the works.
      const buff = 'gault:#bfac85'
      k.cyl(1.15, 14.19, -28.5, 0.774, 1.17, 16.94, buff, 16)
      for (const [y, r] of [
        [21.65, 0.897],
        [22.09, 0.954],
        [22.46, 1.031],
      ]) {
        k.cyl(1.15, y, -28.5, r, r - 0.054, 0.24, buff, 16)
      }
      k.cyl(1.15, 22.68, -28.5, 0.64, 0.65, 0.065, '#3f3b36', 16)
    })
  },
} satisfies BuildingDetail
