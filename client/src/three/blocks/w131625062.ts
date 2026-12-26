import { opening, panel } from './botolphMasonry'
import { drain, grille, leanRoof, serviceBrick, storeEaves, storeHeight, trim, yardDoor } from './downingHuts'
import { downingRange } from './downingLabs'
import type { BuildingDetail } from './types'

// The kink in the front wall and the skewed end follow the surveyed
// outline. The narrow light faces the lane and a grille turns the corner.
export default {
  id: 'w131625062',
  name: 'Botany service yard east store',
  view: [287.11, 186.356, 284.818, 180.509, 1.67],
  wall: serviceBrick,
  roof: trim,
  eaves: storeEaves,
  mass(k, site) {
    const eaves = storeHeight(k, site)
    const face = downingRange(k, site, 'stone:#b49f81', eaves)
    face(
      2,
      1,
      ({ holes, stone }) => {
        const x = -0.537
        holes.push(opening(x, 0.314, 1.03, 2.21, 0.125))
        panel(k, x, 1.62, -0.125, 0.314, 1.18, 'glass:#414546')
        k.box(x, 0.997, 0.014, 0.387, 0.074, 0.288, stone)
        panel(k, x, 2.258, 0.018, 0.48, 0.098, 'brick:#916f69')
      },
      serviceBrick
    )
    face(
      1,
      0,
      (wall) => {
        grille(wall, 0.181, 2.256, 0.614)
        drain(wall, -0.649, eaves)
      },
      serviceBrick
    )
    face(0, 3, (wall) => yardDoor(wall, -0.19), serviceBrick)
    face(3, 2, () => {}, serviceBrick)
    leanRoof(k, site, eaves, eaves + 0.218, serviceBrick, 'east')
    return true
  },
} satisfies BuildingDetail
