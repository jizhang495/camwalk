import type { Kit } from '../kit'
import type { BuildingDetail } from './types'

// Small footprint between the boat shed and the hotel's terrace.
// The 2016 map labels an electricity substation here. Its finishes,
// vents and service leaves are an estimate. See the site record.
// https://www.greatercambridgeplanning.org/media/s2poqswe/granta-place.pdf#page=2
const steel = 'enamel:#3d524d',
  rim = 'metal:#464843',
  masonry = 'brick:#bb8666'

function vent(k: Kit, x: number, y: number, w: number) {
  k.box(x, y, 0.097, w + 0.094, 0.481, 0.088, rim)
  k.box(x, y, 0.14, w, 0.387, 0.034, '#232a2a')
  for (let i = -2; i <= 2; i++) k.box(x, y + i * 0.078, 0.169, w - 0.047, 0.049, 0.065, 'metal:#747871', -0.32)
}

export default {
  id: 'w203249907',
  name: 'Granta Place riverside substation',
  partOf: 'w761701363',
  view: [-88.314, 359.885, -90.618, 352.643, 1.57],
  wall: masonry,
  roof: 'metal:#726f64',
  eaves: 2.629,
  roofRise: 0,
  facade(k, { w, h, z, x }) {
    k.box(0, h - 0.086, 0.047, w + 0.055, 0.191, 0.236, 'stone:#b3a691')
    k.box(0, h + 0.03, 0.036, w + 0.08, 0.057, 0.286, rim)
    k.box(0, 0.009, 0.019, w, 0.448, 0.079, 'brick:#805948')
    if (z > 352) {
      k.box(0, 1.199, 0.059, 2.395, 2.216, 0.089, rim)
      k.box(0, 2.354, 0.055, 2.726, 0.134, 0.206, 'stone:#c1b49e')
      k.box(0, -0.025, 0.096, 2.49, 0.29, 0.245, 'stone:#91887b')
      for (const s of [-1, 1]) {
        const u = s * 0.566
        k.box(u, 1.184, 0.105, 1.103, 2.106, 0.047, steel)
        vent(k, u, 1.911, 0.811)
        for (const y of [0.394, 1.462]) k.box(0.913 * s, y, 0.142, 0.356, 0.069, 0.045, rim)
        k.box(0.126 * s, 1.076, 0.162, 0.063, 0.213, 0.091, 'metal:#908571')
      }
      k.box(0, 1.176, 0.139, 0.052, 2.105, 0.071, rim)
    } else if (z < 349.3) {
      for (const s of [-1, 1]) vent(k, 0.982 * s, 1.886, 1.01)
    } else if (x < -92) {
      k.cyl(1.497, 1.17, 0.093, 0.055, 0.055, 2.731, rim, 7)
      for (const y of [0.687, 1.952]) k.box(1.497, y, 0.065, 0.171, 0.051, 0.166, steel)
    } else vent(k, -0.77, 0.795, 1.159)
    return true
  },
} satisfies BuildingDetail
