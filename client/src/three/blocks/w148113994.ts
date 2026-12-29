import { light, masonry, opening, stone } from '../regional/barnabasChurch'
import { cavendishRear } from '../regional/cavendishRear'
import { yawOf } from '../streetPlan'
import type { BuildingDetail } from './types'

// The single castellated tower is on the west side of the Great Hall.
// EA P_10771, 11 Dec 2019, places the crown near (1249, 2001), above
// the return of the long lawn wall. The street study supplies that wall.
// https://www.homerton.cam.ac.uk/sites/default/files/2025-09/Whole-Newsletter-revised-23-Sep-25-compressed.pdf#page=33
const brick = 'brick:#aa5c48'
const model: BuildingDetail = {
  id: 'w148113994',
  name: 'Homerton College Cavendish Tower',
  partOf: 'w148113995',
  view: [1238.4, 2027.6, 1249.4, 2004.5, 12.25],
  extra(k, { points }) {
    cavendishRear(k, points)
    const end = points[6]
    k.at(end[0], 0, end[1], yawOf(points[5], end), () => {
      const radius = 2.25
      const half = radius * Math.tan(Math.PI / 8)
      const window = { x: 0, sill: 17.3, spring: 19.76, w: 1, splay: 0.12, lights: 2, n: 4 }
      for (let i = 0; i < 8; i++) {
        k.at(1.17, 0, -2.28, (i * Math.PI) / 4, () => {
          k.at(0, 0, radius, 0, () => {
            masonry(
              k,
              [
                [-half, 12.9],
                [half, 12.9],
                [half, 21.76],
                [-half, 21.76],
              ],
              [opening(window)],
              brick
            )
            light(k, window)
            // Coloured lights beneath the tracery, behind the stone mullion.
            for (const s of [-1, 1]) {
              const glass = s < 0 ? 'leaded:#546877' : 'leaded:#806353'
              k.box(s * 0.25, 18.52, -0.174, 0.42, 2.28, 0.016, glass)
            }
            for (const y of [16.86, 21.28, 21.75]) k.box(0, y, 0, 2 * half + 0.12, 0.15, 0.3, stone)
            k.tri([-half, 21.6, 0], [half, 21.6, 0], [0, 21.6, -radius], 'metal:#626766')
            for (const x of [-half, 0]) {
              k.box(x, 22.1, 0, 0.53, 0.6, 0.31, brick)
              k.box(x, 22.46, 0, 0.58, 0.12, 0.39, stone)
            }
          })
        })
      }
    })
  },
}
export default model
