import type { Kit } from '../kit'
import { walls } from '../regional/placeParts'
import { shedRoof } from './sheepsGreen'
import type { BuildingDetail } from './types'

// East bank, inside the bend in the drain. The larger sheds across the
// Cam are on Robinson Crusoe Island. No operator confirmed here.
// https://www.openstreetmap.org/way/206540645
// https://environment.data.gov.uk/dataset/9ba4d5ac-d596-445a-9056-dae3ddec0178
// The south-west strip of the 1 m DSM peaks at about 11.3 m OD over
// 7.4 m ground. The higher returns continue along the tree line.
const brick = 'stock:#b5a384',
  cover = 'metal:#626662',
  iron = 'metal:#474b48'
const eaves = 3.25,
  rise = 0.69

function vent(k: Kit, x: number, w: number) {
  k.box(x, 2.531, 0.053, w + 0.2, 0.733, 0.121, 'stone:#ac9c80')
  k.box(x, 2.531, 0.11, w, 0.564, 0.054, '#2a302c')
  for (let j = 0; j < 5; j++)
    k.box(x, 2.313 + j * 0.109, 0.158, w - 0.058, 0.045, 0.091, 'metal:#5a665b', 0.637)
  k.box(x, 2.531, 0.186, 0.047, 0.563, 0.052, iron)
}

function serviceDoors(k: Kit, x: number) {
  k.at(x, 0.061, 0, 0, () => {
    k.box(0, 1.275, 0.029, 2.793, 2.63, 0.076, '#212523')
    k.box(0, 2.652, 0.062, 3.096, 0.149, 0.153, 'stone:#bcb297')
    k.box(0, 0.002, 0.069, 2.853, 0.084, 0.265, 'stone:#a69f90')
    for (const s of [-1, 1]) {
      k.box(0.651 * s, 1.28, 0.076, 1.277, 2.477, 0.057, 'enamel:#424f46')
      k.box(1.349 * s, 1.294, 0.114, 0.107, 2.597, 0.104, iron)
      for (let j = 1; j < 8; j++) k.box(s * 0.16 * j, 1.267, 0.115, 0.024, 2.43, 0.033, '#384038')
      for (const y of [0.322, 2.256]) k.box(s * 1.126, y, 0.132, 0.416, 0.066, 0.043, iron)
      k.box(0.084 * s, 1.221, 0.152, 0.038, 0.243, 0.102, 'metal:#969998')
    }
    k.box(0, 1.058, 0.164, 0.379, 0.059, 0.068, iron)
    k.box(0, 2.944, 0.112, 0.394, 0.137, 0.191, iron)
    k.box(0, 2.931, 0.188, 0.322, 0.117, 0.094, '#e2ddc5')
  })
}

export default {
  id: 'w206540645',
  name: 'Coe Fen riverside building by Crusoe Bridge',
  // Stand on the meadow side by the bridge approach. The door faces
  // the dead end of the service track, away from the footpath.
  view: [26.296, 639.705, 21.719, 632.048, 1.89],
  eaves,
  roofRise: rise,
  wall: brick,
  roof: cover,
  mass(k, site) {
    shedRoof(k, site.points, eaves, rise, cover, brick, iron)
    walls(k, site, eaves, ({ w, x, h }, base) => {
      k.box(0, (base + h) / 2, -0.095, w + 0.036, h - base, 0.19, brick)
      k.box(0, 0.039, 0.011, w + 0.065, 0.391, 0.045, 'paintedStock:#6c6252')
      if (w > 8) {
        k.box(0, h - 0.071, 0.046, w + 0.192, 0.137, 0.131, iron)
        k.rod(-w / 2 - 0.092, h, 0.135, w / 2 + 0.092, h, 0.135, 0.073, cover)
        const drain = w / 2 - 0.234
        k.cyl(drain, h / 2, 0.108, 0.062, 0.062, h + 0.043, iron, 7)
        for (const y of [0.458, 2.629]) k.box(drain, y, 0.083, 0.171, 0.052, 0.192, cover)
        if (x < 21) {
          serviceDoors(k, 1.07)
          vent(k, -2.271, 1.347)
        } else {
          for (const u of [-3.246, 0, 3.246]) vent(k, u, 1.024)
        }
      } else {
        k.box(0, h - 0.093, 0.025, w + 0.033, 0.151, 0.061, 'stock:#d1ba92')
        if (x > 21) vent(k, 0, 0.85)
      }
    })
    return true
  },
} satisfies BuildingDetail
