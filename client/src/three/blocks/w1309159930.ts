import type { Kit } from '../kit'
import type { BuildingDetail } from './types'

// Single level beside the station car park. The August 2024 map gives
// the long, narrow plan only. The siding-side fittings are estimates.
// https://www.openstreetmap.org/way/1309159930/history/1
// https://www.sopra.org.uk/download/DEVONSHIRE_GARDENS_DESIGN_AND_ACCESS_STATEMENT.pdf#page=17
// Colour precedent only, Alstom at Meldreth Road.
// https://docs.planning.org.uk/20230809/179/RZ2EGNDXJTL00/g47c5woe8adbksfp.pdf#page=5
const casing = 'enamel:#69705d'
const rib = 'enamel:#545e50'
const cap = 'metal:#a4a9a3'
const trim = 'metal:#89938c'

function vent(k: Kit, x: number, y: number, w: number) {
  k.box(x, y, 0.038, w, 0.72, 0.085, rib)
  k.box(x, y, 0.086, w - 0.1, 0.6, 0.028, '#303838')
  for (let j = -2; j <= 2; j++) k.box(x, y + j * 0.106, 0.117, w - 0.13, 0.058, 0.074, trim, 0.33)
}

function accessDoor(k: Kit, x: number) {
  k.box(x, 1.295, 0.035, 1.31, 2.19, 0.098, '#363e38')
  k.box(x, 1.295, 0.094, 1.16, 2.07, 0.054, 'enamel:#77816c')
  k.box(x + 0.42, 1.22, 0.136, 0.1, 0.27, 0.042, rib)
  k.box(x + 0.36, 1.28, 0.176, 0.18, 0.035, 0.071, 'metal:#c6c6b8')
  for (const y of [0.48, 1.3, 2.13]) k.box(x - 0.576, y, 0.13, 0.093, 0.135, 0.054, trim)
  k.box(x, 0.125, 0.089, 1.41, 0.256, 0.273, 'stone:#bcbab1')
  k.box(x, 2.42, 0.085, 1.43, 0.066, 0.27, trim, 0.13)
}

export default {
  id: 'w1309159930',
  name: 'Railway structures south of Mill Road Bridge',
  view: [1521.6, 724.55, 1535.3, 709.4, 1.75],
  wall: casing,
  roof: cap,
  eaves: 2.91,
  roofRise: 0,
  facade(k, { a, w, h }) {
    k.box(0, 0.073, 0.023, w + 0.042, 0.316, 0.093, 'stone:#96938b')
    k.box(0, 0.29, 0.022, w, 0.116, 0.091, rib)
    k.box(0, h - 0.085, 0.034, w + 0.085, 0.14, 0.141, cap)
    k.box(-w / 2 + 0.047, 1.555, 0.03, 0.096, 2.43, 0.088, rib)
    if (w > 10) {
      // Face the long access side towards the service lane, away from the tracks.
      for (let j = 1; j < 8; j++) k.box(w * (j / 8 - 0.5), 1.55, 0.018, 0.049, 2.39, 0.043, rib)
      if (a[0] > 1537) {
        accessDoor(k, 4.49)
        accessDoor(k, -0.91)
        vent(k, -4.48, 1.82, 1.19)
        vent(k, 2.65, 0.96, 1.18)
      } else {
        vent(k, -2.71, 1.87, 1.22)
        vent(k, 4.5, 0.96, 1.19)
      }
    } else if (a[0] < 1534) {
      // The short south-west end is visible first from the car park.
      k.box(0, 1.53, 0.023, 2.42, 1.87, 0.084, rib)
      for (const side of [-1, 1]) {
        const x = side * 0.58
        k.box(x, 1.53, 0.077, 1.13, 1.75, 0.042, casing)
        k.box(side * 0.114, 1.32, 0.118, 0.039, 0.212, 0.054, trim)
        k.at(x, 0, 0.092, 0, () => vent(k, 0, 1.84, 0.93))
      }
    } else {
      k.box(0, 1.56, 0.02, 0.06, 2.4, 0.046, rib)
      vent(k, 0.72, 1.91, 1.04)
    }
    return true
  },
} satisfies BuildingDetail
