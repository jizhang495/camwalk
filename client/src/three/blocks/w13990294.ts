import { length, yawOf } from '../roadPlan'
import { boatDoors, chalk, riverDeck } from '../regional/cutterFerryJoinery'
import type { BuildingDetail } from './types'

// Listed description, 2 August 1996, and Cambridge Boathouses (2010).
// https://britishlistedbuildings.co.uk/101268361-clare-college-boathouse-cambridge-west-chesterton-ward
export default {
  id: 'w13990294',
  name: 'Clare College Boathouse',
  aliases: ['Clare Boat Club'],
  view: [1088, -700.02, 1088.4, -732.3, 3.4],
  extra(k, { points }) {
    const a = points[3],
      b = points[0],
      w = length(a, b),
      bay = (w - 4) / 2
    k.at(a[0], 0, a[1], yawOf(a, b), () => {
      boatDoors(k, 2, 3.15, 2.48, chalk)
      for (const c of [4 + bay / 2, 4 + 1.5 * bay]) {
        boatDoors(k, c, bay - 0.67, 2.43, chalk)
        // Shallow basket arches under the main beam.
        const r = (bay - 0.53) / 2
        for (let i = -6; i <= 6; i++) {
          const u = (2 * i) / 13,
            h = 0.31 * Math.sqrt(1 - u * u)
          k.box(c + r * u, 2.41 + h / 2, 0.092, (2 * r) / 13 + 0.004, h + 0.045, 0.1, chalk)
          k.box(c + r * u, 2.5 + h, 0.15, (2 * r) / 13 + 0.019, 0.132, 0.11, 'brick:#a15c43', 0, 0, -0.48 * u)
        }
      }
      riverDeck(k, 4.08, w - 0.15, 3.07, 1.19, 10, chalk)
      // Keep the supports against the jambs, clear of the riverside lane.
      // Estimate stepped brackets under the projecting deck.
      for (const x of [4.12, 4 + bay, w - 0.19]) {
        k.box(x, 1.45, 0.085, 0.17, 2.9, 0.19, chalk)
        k.box(x, 2.77, 0.57, 0.19, 0.18, 1.14, chalk)
        k.box(x, 2.58, 0.32, 0.16, 0.2, 0.64, chalk)
      }
      for (let i = 0; i < 5; i++) {
        const x = 4.31 + (i * (w - 4.62)) / 4
        for (const offset of [-0.18, 0, 0.18]) {
          const h = offset === 0 ? 0.43 : 0.29
          k.box(x + offset, 5.65 - h / 2, 0.34, 0.087, h, i === 0 || i === 4 ? 0.26 : 0.13, chalk)
        }
      }
      for (let i = 0; i < 10; i++) {
        const x = 4.08 + ((w - 4.23) * (i + 0.5)) / 10
        for (const s of [-1, 1]) {
          k.box(x + s * 0.155, 3.61, 1.24, 0.045, 0.344, 0.045, chalk)
          k.box(x, 3.61 + s * 0.15, 1.24, 0.344, 0.045, 0.045, chalk)
        }
      }
    })
  },
} satisfies BuildingDetail
