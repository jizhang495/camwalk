import { arched, cornice } from '../regional/pumpingStationLights'
import { along } from '../regional/wallFrame'
import type { BuildingDetail } from './types'

// 1894–96 boiler house. Historic England 1006896, 10 August 2026.
// https://historicengland.org.uk/listing/the-list/list-entry/1006896
// Only the recessed south door remains exposed. The north end abuts
// w115606600. Estimate a slightly shorter window bank on that side.
export default {
  id: 'w115606599',
  name: 'Museum of Technology boiler house',
  partOf: 'w115607786',
  view: [1748.4, -958, 1749, -963, 4.6],
  extra(k, { points: p }) {
    for (const i of [1, 3])
      along(k, p[i], p[(i + 1) % 4], (w) => {
        cornice(k, w, 7.2, 3)
        for (let j = 0; j < 3; j++) arched(k, ((j + 0.5) * w) / 3, 3.6, 5.78, 1.37, 3)
        // Brick annulus and the slatted louvre above the middle light.
        const x = w / 2
        k.cyl(x, 8.13, 0.046, 0.627, 0.627, 0.136, '#ac5b43', 20, Math.PI / 2)
        k.cyl(x, 8.13, 0.104, 0.48, 0.48, 0.054, '#302e2c', 20, Math.PI / 2)
        for (let n = -3; n <= 3; n++) {
          const dy = n * 0.119
          k.box(x, 8.13 + dy, 0.148, 2 * Math.sqrt(0.22 - dy * dy), 0.065, 0.057, '#695647')
        }
        if (i === 1) return
        arched(k, x, 0.02, 2.65, 1.96, 2, true)
        for (const s of [-1, 1]) {
          k.box(x + 1.57 * s, 1.74, 0.035, 0.74, 1.76, 0.087, 'glass:#3e494b')
          for (const t of [0.9, 1.7, 2.58]) k.box(x + 1.57 * s, t, 0.097, 0.75, 0.08, 0.076, '#d8d0bc')
        }
        for (let j = 0; j < 10; j++) k.box(x - 0.87 + j * 0.194, 1.28, 0.14, 0.183, 2.5, 0.041, '#6d6050')
      })
  },
} satisfies BuildingDetail
