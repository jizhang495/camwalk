import type { Kit } from '../kit'
import type { BuildingDetail } from './types'
import { brickVent, casement, copper, courtDoor, courtLamp, courtRoof, red, roomBay } from './dolbyCourt'

// The west range is complete. The south face of the cloister frames the
// six middle bays and the brick steps to the two end rooms in view 10.
// https://www.haworthtompkins.com/work/pembroke-college-cambridge
// https://assets.haworthtompkins.com/uploads/_1200x630_crop_center-center_82_none/FH_HaworthTompkins_PembrokePhase2_FullRes-10_htweb.jpg?mtime=1774878531
// https://www.pem.cam.ac.uk/college/news/dolby-quarter-new-era-pembroke-college
function stairEnd(k: Kit, x: number, w: number) {
  for (const y of [1.586, 5.056, 8.397]) casement(k, x, y, w, 2.21, false, 2)
  casement(k, x, 11.759, 1.25, 1.706, false, 1)
}

export default {
  id: 'w1210815318',
  name: 'Dolby Court west range',
  view: [-18.434, 285.977, -39.798, 291.711, 6.49],
  wall: red,
  roof: copper,
  roofRise: 0,
  eaves: 13.55,
  facade(k, { x, z, w }) {
    k.box(0, 0.035, 0.021, w, 0.764, 0.073, 'brick:#c18d74')
    if (w > 25) {
      // Across the lawn from Milstein House.
      for (const [i, u] of [-10.91, -7.29, -3.668, -0.049, 3.572, 7.195].entries()) {
        roomBay(k, u, i % 2 ? -1 : 1, true)
      }
      stairEnd(k, 11.073, 2.18)
      for (const u of [-12.556, 9.122]) {
        k.box(u, 5.007, 0.051, 0.095, 10.757, 0.165, 'metal:#58413a')
        k.box(u, 10.39, 0.093, 0.196, 0.285, 0.234, copper)
      }
      for (const u of [-9.125, 1.67, 9.44]) courtLamp(k, u, 2.928)
    } else if (w > 20) {
      // The footprint retreats at ground level only. Above the covered
      // service space the six rooms span between the staircase wings.
      k.box(0, 8.436, 2.705, w + 0.19, 10.21, 5.615, red)
      k.box(0, 3.322, 2.681, w + 0.143, 0.114, 5.59, 'portland:#dccbb2')
      for (const [i, u] of [-8.552, -5.133, -1.709, 1.711, 5.134, 8.556].entries()) {
        k.at(0, 0, 5.513, 0, () => roomBay(k, u, i % 2 ? 1 : -1))
        k.box(u, 3.19, 2.695, 0.25, 0.199, 5.558, 'portland:#d0bca6')
        if (i !== 3) casement(k, u, 1.667, 1.773, 1.525, false)
        else courtDoor(k, u, 1.669)
      }
    } else if (w > 12) {
      // Both short ends have a shared stair. Glazing near the court
      // wraps the end room, with a much narrower light beside the stair.
      const s = z > 300 ? 1 : -1
      for (const y of [5.032, 8.391, 11.73]) {
        casement(k, s * 3.728, y, 1.563, 1.947, false, 1)
        casement(k, -s * 1.394, y, 0.77, 1.921, false, 1)
      }
      courtDoor(k, -s * 0.485, 1.877)
      courtLamp(k, -s * 1.723, 2.997)
      if (s > 0) casement(k, 3.703, 1.844, 1.577, 1.91, false)
    } else if (x > -38) {
      stairEnd(k, 0.035, 1.649)
    } else if (w > 5) {
      courtDoor(k, z > 300 ? 1.53 : -1.685, 1.581)
      courtLamp(k, 0, 2.916)
    } else if (w > 2.8) {
      for (const y of [5.084, 8.453, 11.735]) casement(k, 0, y, 1.236, 1.933, false, 1)
    }
    return true
  },
  extra(k) {
    k.at(-46.486, 0, 296.123, 1.85, () => {
      courtRoof(k, 30.278, true, true, true)
      brickVent(k, -14.204, 15.33, 0, 1.43, 3.743, red)
    })
  },
} satisfies BuildingDetail
