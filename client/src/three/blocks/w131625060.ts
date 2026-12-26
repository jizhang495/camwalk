import { panel } from './botolphMasonry'
import { drain, grille, leanRoof, serviceBrick, storeEaves, storeHeight, trim, yardDoor } from './downingHuts'
import { downingRange } from './downingLabs'
import type { BuildingDetail } from './types'

// The white plate on the lane belongs to the western half of this low
// pair. Keep the rear service alley clear all the way to the booth.
export default {
  id: 'w131625060',
  name: 'Botany service yard west store',
  view: [285.044, 187.216, 282.521, 181.465, 1.63],
  wall: serviceBrick,
  roof: trim,
  eaves: storeEaves,
  mass(k, site) {
    const eaves = storeHeight(k, site)
    const face = downingRange(k, site, 'stone:#b49f81', eaves)
    face(
      2,
      1,
      (wall) => {
        const x = -0.487,
          y = 1.251
        k.box(x, y, 0.032, 0.387, 0.326, 0.051, '#eae6d7')
        panel(k, x, y + 0.071, 0.071, 0.272, 0.068, '#767779')
        for (const v of [-0.063, -0.014]) panel(k, x, y + v, 0.071, 0.196, 0.018, '#908c85')
        drain(wall, -1.047, eaves)
      },
      serviceBrick
    )
    face(3, 2, (wall) => grille(wall, -0.081, 1.874, 0.812), serviceBrick)
    face(0, 3, (wall) => yardDoor(wall, 0.318), serviceBrick)
    face(1, 0, () => {}, serviceBrick)
    leanRoof(k, site, eaves, eaves + 0.218, serviceBrick, 'west')
    return true
  },
} satisfies BuildingDetail
