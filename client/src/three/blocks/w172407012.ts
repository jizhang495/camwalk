import type { BuildingDetail } from './types'
import { walls } from '../regional/placeParts'

// The former La Mimosa, at the point where Richmond Terrace meets
// Jesus Green. Two sides of the pub are visible on the approach from
// the lock. Green joinery and the high light board carry round the bend.
// https://camra.org.uk/pubs/byrons-bear-cambridge-198836
// https://byronsbear.co.uk/
const green = '#204535'
const cream = '#f4edda'
const gold = '#d4ae69'
const model: BuildingDetail = {
  id: 'w172407012',
  name: "Byron's Bear",
  view: [83.6, -824.7, 76.5, -827.75, 3.25],
  extra(k, site, h) {
    walls(k, site, h, ({ w }, _, i) => {
      if (i !== 2 && i !== 3) return
      k.box(0, h - 0.18, 0.065, w, 0.19, 0.155, cream)
      k.box(0, 3.34, 0.063, w, 0.1, 0.171, green)
      // The darker moulding goes behind the broad painted fascia.
      const x = i === 2 ? 0 : -w / 4
      const wide = i === 2 ? 7.14 : 5.63
      k.box(x, 2.951, 0.089, wide + 0.16, 0.645, 0.19, green)
      k.sign(x, 2.95, 0.191, wide, 0.569, "BYRON'S BEAR", cream, '#1f3025', 0, {
        font: 'Georgia',
        weight: 700,
        tracking: 0.078,
      })
      for (const u of [x - wide * 0.33, x, x + wide * 0.33]) {
        k.box(u, 3.404, 0.24, 0.046, 0.052, 0.47, green)
        k.cyl(u, 3.35, 0.43, 0.047, 0.169, 0.14, green, 8)
        k.cyl(u, 3.278, 0.43, 0.151, 0.153, 0.025, '#ffdb9d', 8)
      }
      if (i === 3) {
        // Small servery facing Jesus Green. Keep the serving ledge and
        // folded blind tight to the wall beside the east door.
        const hatch = w / 4
        k.box(hatch, 1.281, 0.126, 2.2, 1.03, 0.2, green)
        k.box(hatch, 1.336, 0.234, 1.94, 0.817, 0.042, '#363128')
        k.box(hatch, 0.926, 0.272, 2.31, 0.108, 0.548, '#96653f')
        // Small brass dispense font on the counter. Leave the other
        // half of the counter open to serve over.
        k.cyl(hatch + 0.49, 1.13, 0.34, 0.039, 0.052, 0.31, gold, 8)
        k.cyl(hatch + 0.49, 1.29, 0.34, 0.04, 0.04, 0.48, gold, 8, 0, 0, Math.PI / 2)
        for (const offset of [0.33, 0.49, 0.65]) {
          k.box(hatch + offset, 1.3, 0.395, 0.035, 0.034, 0.13, gold)
          k.cyl(hatch + offset, 1.363, 0.445, 0.024, 0.018, 0.125, '#1e2722', 6)
          k.cyl(hatch + offset, 1.249, 0.445, 0.021, 0.012, 0.088, gold, 6)
        }
        k.box(hatch, 2.746, 0.195, 2.57, 0.34, 0.42, green)
        k.sign(hatch, 2.735, 0.413, 2.48, 0.291, 'BEAR HATCH', green, cream, 0, { font: 'Georgia' })
        return
      }
      // Free-hanging board with a bear motif drawn in relief on both
      // sides. The low edge clears the walk by more than three metres.
      const bracket = w / 2 - 0.46
      k.box(bracket, 4.14, 0.123, 0.137, 1.39, 0.26, green)
      k.box(bracket, 4.78, 0.789, 0.098, 0.094, 1.63, green)
      for (const v of [0.41, 1.32]) k.box(bracket, 4.62, v, 0.038, 0.335, 0.041, gold)
      k.box(bracket, 3.89, 0.862, 0.121, 1.18, 1.18, green)
      for (const side of [-1, 1]) {
        k.at(bracket + side * 0.064, 3.89, 0.862, (side * Math.PI) / 2, () => {
          const disc = (u: number, y: number, z: number, r: number, colour: string) =>
            k.cyl(u, y, z, r, r, 0.024, colour, 12, Math.PI / 2)
          for (const u of [-0.219, 0.219]) disc(u, 0.308, 0.005, 0.106, gold)
          disc(0, 0.126, 0.012, 0.271, gold)
          disc(0, 0.054, 0.03, 0.136, cream)
          disc(0, 0.094, 0.047, 0.057, green)
          for (const u of [-0.113, 0.113]) disc(u, 0.193, 0.032, 0.028, green)
          k.sign(0, -0.32, 0.015, 1.11, 0.185, "BYRON'S BEAR", green, cream, 0, { font: 'Georgia' })
        })
      }
    })
  },
}
export default model
