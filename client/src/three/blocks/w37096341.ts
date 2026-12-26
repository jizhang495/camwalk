import type { Kit } from '../kit'
import type { BuildingDetail } from './types'
import { bronze, downpipe, sheet, vent } from './newMuseumsSouth'

const buff = 'stone:#c5b498'
const coal = '#3d3833'
const lead = 'metal:#606d70'

// The 1920 analytical room photograph shows a narrow top light, a
// dark band behind the glass and heavy divisions between the lights.
function northLight(k: Kit, x: number, pane: string) {
  k.box(x, 2.36, 0.043, 2.06, 2.22, 0.117, coal)
  sheet(k, x, 2.36, 0.11, 1.88, 2.04, pane)
  sheet(k, x, 2.246, 0.119, 1.88, 0.367, 'glass:#3b403e')
  for (const dx of [-0.307, 0.307]) k.box(x + dx, 2.36, 0.137, 0.069, 2.08, 0.052, coal)
  for (const height of [2.057, 2.434, 2.97]) k.box(x, height, 0.14, 1.91, 0.07, 0.065, coal)
  k.box(x, 1.186, 0.111, 2.27, 0.137, 0.245, buff)
  k.box(x, 3.574, 0.086, 2.29, 0.205, 0.184, buff)
  for (const dx of [-1.075, 1.075]) k.box(x + dx, 2.36, 0.071, 0.125, 2.23, 0.166, 'brick:#a16853')
}

// The tall strip in the height samples follows the Old Metallurgy wall.
// Keep this to the west instead of pitching the entire workshop up to it.
function roof(k: Kit, h: number) {
  k.box(3.27, h + 1.79, -12.49, 2.13, 3.61, 21.28, 'brick:#a57560')
  k.box(3.27, h + 3.64, -12.49, 2.2, 0.107, 21.48, lead)
  k.at(3.27, h, -1.85, 0, () => {
    vent(k, 0, 2.5, 1.17, 0.73)
    k.box(0, 3.27, 0.079, 2.16, 0.125, 0.167, buff)
  })
  // Shallow north-facing roof lights over the single-storey laboratory.
  for (const z of [-1.15, -6.9, -12.65, -18.4]) {
    k.at(-1.08, h, z, 0, () => {
      k.box(0, 0.27, -0.51, 4.8, 0.57, 1.03, lead)
      k.box(0, 0.294, 0.02, 4.67, 0.44, 0.045, 'glass:#647481')
      for (const x of [-1.43, -0.48, 0.48, 1.43]) k.box(x, 0.292, 0.046, 0.053, 0.48, 0.043, lead)
      k.box(0, 0.319, -1.83, 4.94, 0.092, 3.87, lead, -0.152)
    })
  }
}

export default {
  id: 'w37096341',
  name: 'Goldsmiths Laboratory north lights',
  view: [161.957, 91.982, 165.113, 99.615, 2.74],
  wall: 'brick:#b17b65',
  roof: lead,
  roofRise: 0,
  facade(k, { x, z, w, h }) {
    if ((w > 23 && x < 170) || z > 122.5) return true
    // The yard rises by roughly half a metre towards Cockcroft.
    const plinth = z < 102 ? 1.042 : 0.602
    k.box(0, plinth / 2 - 0.025, 0.041, w, plinth - 0.022, 0.095, 'brick:#795746')
    k.box(0, plinth, 0.058, w, 0.086, 0.136, buff)
    k.box(0, h - 0.132, 0.048, w, 0.163, 0.128, 'brick:#804f40')
    k.box(0, h, 0.049, w, 0.101, 0.17, lead)
    if (z < 102) {
      northLight(k, -2.68, 'glass:#627077')
      northLight(k, 0, 'glass:#8b9695')
      northLight(k, 2.68, 'glass:#4c555c')
      for (const u of [-1.34, 1.34]) k.box(u, 2.38, 0.055, 0.283, 2.58, 0.135, 'brick:#be8b71')
      downpipe(k, -w / 2 + 0.116, h)
      downpipe(k, w / 2 - 0.116, h)
      for (const u of [-2.68, 2.68]) vent(k, u, 0.794, 0.49, 0.21)
    } else if (w > 25) {
      // The narrow lane behind the Shell Building has little room for
      // projections. Keep the high lights and vents close to the brick.
      for (const u of [-9.5, -5.45, -1.4, 2.65, 6.7, 10.75]) {
        k.box(u, 2.71, 0.033, 2.36, 1.2, 0.083, coal)
        sheet(k, u, 2.71, 0.08, 2.23, 1.06, 'glass:#495861')
        for (const dx of [-0.37, 0.37]) sheet(k, u + dx, 2.71, 0.089, 0.056, 1.12, coal)
        k.box(u, 2.04, 0.066, 2.47, 0.14, 0.154, buff)
      }
      for (const u of [-7.47, 0.62, 8.72]) vent(k, u, 0.95, 0.62, 0.44)
    } else if (w > 5) {
      vent(k, -1.31, 2.61, 1.16, 0.77)
      vent(k, 1.31, 2.61, 1.16, 0.77)
      k.box(0, 3.4, 0.033, w, 0.074, 0.099, bronze)
    }
    return true
  },
  extra(k, _, h) {
    k.at(165.09, 0, 99.56, Math.atan2(-3.34, -8.08), () => roof(k, h))
  },
} satisfies BuildingDetail
