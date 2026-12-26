import type { Kit } from '../kit'
import { panel } from '../wallPanel'
import { coping, lead, pipe, shadow, steel, stone } from './blueBoarCourt'
import type { BuildingDetail } from './types'

function grille(k: Kit, x: number, y: number, w: number, h: number, blades: number) {
  k.box(x, y, 0.062, w, h, 0.128, steel)
  panel(k, x, y, 0.134, w - 0.108, h - 0.117, shadow)
  const step = (h - 0.13) / blades
  for (let i = 0; i < blades; i++)
    k.box(x, y + (i - (blades - 1) / 2) * step, 0.162, w - 0.117, 0.044, step * 0.81, lead, 0.381)
}

const eaves = 6.1

export default {
  id: 'w166139212',
  name: 'Blue Boar service yard outbuilding',
  view: [140.178, -345.124, 141.891, -339.082, 3.504],
  wall: 'stock:#dcb98a',
  roof: lead,
  roofRise: 0,
  eaves,
  facade(k, { x, w }) {
    k.box(0, 0.177, 0.017, w + 0.019, 1.568, 0.121, stone)
    k.box(0, 0.969, 0.041, w + 0.015, 0.082, 0.147, coping)
    k.box(0, eaves - 0.081, 0.049, w + 0.17, 0.179, 0.293, steel)
    if (x < 141) return true // narrow gap to the solid theatre flank
    if (x < 142) {
      // North face towards the break in the Whewell's Court buildings.
      k.box(0.164, 1.218, 0.097, 1.937, 2.899, 0.128, shadow)
      for (const s of [-1, 1]) {
        const u = 0.164 + 0.456 * s
        panel(k, u, 1.151, 0.169, 0.883, 2.743, 'metal:#534c40')
        panel(k, u, 0.36, 0.181, 0.872, 0.309, steel)
        for (const j of [-1, 0, 1]) panel(k, u + j * 0.239, 1.542, 0.182, 0.026, 1.975, '#373631')
        k.box(0.164 + 0.107 * s, 1.117, 0.198, 0.037, 0.267, 0.074, 'metal:#bbab84')
      }
      k.box(0.164, 2.751, 0.077, 2.187, 0.181, 0.267, stone)
      grille(k, 0.164, 4.467, 2.213, 1.112, 8)
      k.box(-1.148, 1.59, 0.076, 0.14, 0.276, 0.135, steel)
      pipe(k, -1.784, eaves)
    } else if (x < 144) {
      grille(k, -0.82, 4.41, 1.141, 1.017, 7)
      grille(k, 0.82, 4.41, 1.141, 1.017, 7)
      pipe(k, 1.673, eaves)
    } else {
      grille(k, 0, 2.02, 1.873, 0.708, 5)
      k.box(0, 4.081, 0.047, 0.972, 0.716, 0.115, lead)
      panel(k, 0, 4.081, 0.118, 0.881, 0.617, steel)
    }
    return true
  },
  extra(k) {
    // The theatre directions drawing shows two round cowls and roof
    // upstands in this yard. Their attachment to BB018 is an estimate.
    k.at(142.363, eaves, -337.445, 0.277, () => {
      k.box(0, 0.36, 0, 3.079, 0.819, 2.146, 'metal:#94938c')
      k.box(0, 0.778, 0, 3.244, 0.106, 2.297, lead)
      for (const s of [-1, 1]) {
        const x = s * 0.743
        k.cyl(x, 1.335, 0, 0.434, 0.434, 1.126, lead, 12)
        k.cyl(x, 1.978, 0, 0.476, 0.476, 0.254, steel, 12)
        k.cyl(x, 2.188, 0, 0.416, 0.612, 0.207, 'metal:#acaeaa', 12)
        k.cyl(x, 2.348, 0, 0.137, 0.417, 0.155, lead, 12)
      }
    })
  },
} satisfies BuildingDetail
