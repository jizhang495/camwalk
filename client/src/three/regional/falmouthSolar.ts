import type { Kit } from '../kit'
import { atHome } from './atHome'
import { heightAt } from './homePlan'

// The array sits on the south-west slope beside the buff rear gable,
// across the usual front-to-back run of a roof light. Estimate six modules.
// Hugh Venables, 8 June 2023. https://www.geograph.org.uk/photo/7718318
export function falmouthSolar(k: Kit) {
  atHome(k, 'w860344402', ({ main, wide, depth }) => {
    const slope = main.planes.find(([rise]) => rise > 0.1)
    if (!slope) return
    const tilt = Math.atan(slope[0])
    const u = wide / 4
    for (let i = 0; i < 6; i++) {
      const v = depth / 2 + (i - 2.5) * 0.98
      const y = heightAt(slope, [u, v]) + 0.09 / Math.cos(tilt)
      k.box(u, y, -v, 1.68, 0.05, 0.96, 'glass:#1d2a44', 0, 0, tilt)
    }
  })
}
